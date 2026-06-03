import type {
    CartApiQueryFragment,
} from 'storefrontapi.generated';

import type {
    HydrogenCart,
    Storefront,
} from '@shopify/hydrogen';

import type {
    AddProductPayload,
    BuyerIdentityInput,
    CartOperationResult,
    DiscountPayload,
    InternalCartLineInput,
    RemoveLinePayload,
    UpdateLinePayload,
    VariantStockInfo,
} from './cart.types';

import type {
    MarketContext,
} from './market.server';

import {
    GET_CART_QUERY,
    GET_VARIANT_QUERY,
} from './cart.queries';

import {
    CART_CREATE_MUTATION,
    CART_LINES_ADD_MUTATION,
    CART_LINES_REMOVE_MUTATION,
    CART_LINES_UPDATE_MUTATION,
    CART_DISCOUNT_CODES_UPDATE_MUTATION,
    CART_BUYER_IDENTITY_UPDATE_MUTATION,
} from './cart.mutations';

import {
    CartBusinessError,
    throwIfCartErrors,
    throwIfCartWarnings,
} from './cart.errors';

type HydrogenCartType =
    HydrogenCart;

interface CartServiceDeps {
    storefront: Storefront;
    cart: HydrogenCartType;
    market: MarketContext;
}

/* =========================================================
   HELPERS
========================================================= */

function getMutationPayload(
    result: any,
): CartOperationResult {
    return (
        result?.cartCreate ||
        result?.cartLinesAdd ||
        result?.cartLinesUpdate ||
        result?.cartLinesRemove ||
        result?.cartDiscountCodesUpdate ||
        result?.cartBuyerIdentityUpdate
    );
}

async function validateVariantStock(
    storefront: Storefront,
    market: MarketContext,
    variantId: string,
    quantity: number,
): Promise<VariantStockInfo> {
    const result =
        await storefront.query(
            GET_VARIANT_QUERY,
            {
                variables: {
                    variantId,
                    country:
                        market.country,
                    language:
                        market.language,
                },
            },
        );

    const variant =
        result?.node as
        | VariantStockInfo
        | null;

    if (!variant) {
        throw new CartBusinessError(
            'VARIANT_NOT_FOUND',
            'Product variant not found.',
        );
    }

    if (
        !variant.availableForSale
    ) {
        throw new CartBusinessError(
            'OUT_OF_STOCK',
            'This product is currently unavailable.',
        );
    }

    if (
        variant.quantityAvailable !== null &&
        variant.quantityAvailable !== undefined &&
        variant.quantityAvailable === 0
      ) {
        throw new CartBusinessError('OUT_OF_STOCK', 'This product is currently out of stock.');
      }

    if (
        variant.quantityAvailable !==
        null &&
        quantity >
        variant.quantityAvailable
    ) {
        throw new CartBusinessError(
            'INSUFFICIENT_STOCK',
            `Only ${variant.quantityAvailable} units available.`,
        );
    }

    if (
        variant.currentlyNotInStock
    ) {
        throw new CartBusinessError(
            'CURRENTLY_NOT_IN_STOCK',
            'This product is temporarily unavailable.',
        );
    }

    return variant;
}

/* =========================================================
   CART SERVICE
========================================================= */

export function createCartService({
    storefront,
    cart,
    market,
}: CartServiceDeps) {
    console.log("CART MARKET", market);
    async function getCart():
        Promise<CartApiQueryFragment | null> {
        const cartId =
            await cart.getCartId();

        if (!cartId) {
            return null;
        }
        

        const result =
            await storefront.query(
                GET_CART_QUERY,
                {
                    variables: {
                        cartId,
                        country:
                            market.country,
                        language:
                            market.language,
                    },
                    cache: storefront.CacheNone()
                },
            );

        return result?.cart ?? null;
    }

    async function getCartById(
        cartId: string,
      ): Promise<CartApiQueryFragment | null> {
        const result =
          await storefront.query(
            GET_CART_QUERY,
            {
              variables: {
                cartId,
                country: market.country,
                language: market.language,
              },
              cache: storefront.CacheNone(),
            },
          );
      
        return result?.cart ?? null;
      }

    async function createCart(
        lines: InternalCartLineInput[],
        buyerIdentity?: BuyerIdentityInput,
    ) {
        // console.log('========== createCart ==========');

        // console.log(
        //     'CREATE LINES:',
        //     JSON.stringify(lines, null, 2),
        // );

        // console.log(
        //     'CREATE BUYER:',
        //     JSON.stringify(buyerIdentity, null, 2),
        // );

        // console.log(
        //     'CREATE MARKET:',
        //     market,
        // );

        // console.log('RUNNING CART_CREATE_MUTATION');

        const result =
        await storefront.mutate(
          CART_CREATE_MUTATION,
          {
            variables: {
              lines,
              buyerIdentity,
              country: market.country,
              language: market.language,
            },
          },
        );
      
      const payload =
        getMutationPayload(result);
       
        // console.log(
        //     'CREATE MUTATION RESULT:',
        //     JSON.stringify(payload, null, 2),
        // );

        throwIfCartErrors(
            payload,
        );

        throwIfCartWarnings(
            payload,
        );

        if (
            payload?.cart?.id
        ) {
            await cart.setCartId(
                payload.cart.id,
            );
        }

        return payload;
    }

    async function addProduct({
        variantId,
        quantity,
    }: AddProductPayload) {
        // console.log('========== addProduct START ==========');
        // console.log('PAYLOAD:', variantId, quantity);
        // console.log('MARKET:', market);
        await validateVariantStock(
            storefront,
            market,
            variantId,
            quantity,
        );

        // console.log('STOCK VALIDATION PASSED');

        const existingCart =
            await getCart();

        // console.log(
        //     'EXISTING CART:',
        //     JSON.stringify(existingCart, null, 2),
        // );

        if (!existingCart) {
            console.log('NO CART FOUND -> CREATING NEW');
            return createCart(
                [
                    {
                        merchandiseId:
                            variantId,
                        quantity,
                    },
                ],
                {
                    countryCode:
                        market.country,
                },
            );
        }
        // console.log('EXISTING CART FOUND -> ADDING LINES');

        return addLines(
            [
                {
                    merchandiseId:
                        variantId,
                    quantity,
                },
            ],
        );
    }

    async function addLines(
        lines: InternalCartLineInput[],
    ) {
        // console.log('========== addLines ==========');
        // console.log(
        //     'LINES:',
        //     JSON.stringify(lines, null, 2),
        // );

        const existingCart =
            await getCart();

        // console.log(
        //     'CART BEFORE ADD:',
        //     JSON.stringify(existingCart, null, 2),
        // );

        if (!existingCart) {
            // console.log('NO CART FOUND, CREATING CART');
            return createCart(
                lines,
                {
                    countryCode:
                        market.country,
                },
            );
        }

        for (const line of lines) {
            await validateVariantStock(
                storefront,
                market,
                line.merchandiseId,
                line.quantity,
            );
        }

        // console.log('ADDING TO CART ID:', existingCart.id);
        // console.log('MARKET:', market);

        const result =
            await storefront.mutate(
                CART_LINES_ADD_MUTATION,
                {
                    variables: {
                        cartId:
                            existingCart.id,
                        lines,
                        country:
                            market.country,
                        language:
                            market.language,
                    },
                },
            );
        // console.log(
        //     'ADD RESULT:',
        //     JSON.stringify(result, null, 2),
        // );
        const payload =
            getMutationPayload(
                result,
            );

        throwIfCartErrors(
            payload,
        );

        throwIfCartWarnings(
            payload,
        );

        return payload;
    }

    async function updateLines(
        lines: UpdateLinePayload[],
    ) {
        const existingCart =
            await getCart();

        if (!existingCart) {
            throw new CartBusinessError(
                'CART_NOT_FOUND',
                'Cart not found.',
            );
        }

        const result =
            await storefront.mutate(
                CART_LINES_UPDATE_MUTATION,
                {
                    variables: {
                        cartId:
                            existingCart.id,
                        lines: lines.map(
                            (line) => ({
                                id: line.lineId,
                                quantity:
                                    line.quantity,
                            }),
                        ),
                        country:
                            market.country,
                        language:
                            market.language,
                    },
                },
            );

        const payload =
            getMutationPayload(
                result,
            );

        throwIfCartErrors(
            payload,
        );

        throwIfCartWarnings(
            payload,
        );

        return payload;
    }

    async function removeLines({
        lineIds,
    }: RemoveLinePayload) {
        const existingCart =
            await getCart();

        if (!existingCart) {
            throw new CartBusinessError(
                'CART_NOT_FOUND',
                'Cart not found.',
            );
        }

        const result =
            await storefront.mutate(
                CART_LINES_REMOVE_MUTATION,
                {
                    variables: {
                        cartId:
                            existingCart.id,
                        lineIds,
                        country:
                            market.country,
                        language:
                            market.language,
                    },
                },
            );

        const payload =
            getMutationPayload(
                result,
            );

        throwIfCartErrors(
            payload,
        );

        throwIfCartWarnings(
            payload,
        );

        return payload;
    }

    async function applyDiscount({
        discountCodes,
    }: DiscountPayload) {
        const existingCart =
            await getCart();

        if (!existingCart) {
            throw new CartBusinessError(
                'CART_NOT_FOUND',
                'Cart not found.',
            );
        }

        const result =
            await storefront.mutate(
                CART_DISCOUNT_CODES_UPDATE_MUTATION,
                {
                    variables: {
                        cartId:
                            existingCart.id,
                        discountCodes,
                        country:
                            market.country,
                        language:
                            market.language,
                    },
                },
            );

        const payload =
            getMutationPayload(
                result,
            );

        throwIfCartErrors(
            payload,
        );

        throwIfCartWarnings(
            payload,
        );

        return payload;
    }

    async function updateBuyerIdentity(
        buyerIdentity:
            BuyerIdentityInput,
    ) {
        const existingCart =
            await getCart();

        if (!existingCart) {
            throw new CartBusinessError(
                'CART_NOT_FOUND',
                'Cart not found.',
            );
        }

        const result =
            await storefront.mutate(
                CART_BUYER_IDENTITY_UPDATE_MUTATION,
                {
                    variables: {
                        cartId:
                            existingCart.id,
                        buyerIdentity,
                        country:
                            market.country,
                        language:
                            market.language,
                    },
                },
            );

        const payload =
            getMutationPayload(
                result,
            );

        throwIfCartErrors(
            payload,
        );

        throwIfCartWarnings(
            payload,
        );

        return payload;
    }

    async function updateBuyerIdentityForCart(
        cartId: string,
        buyerIdentity: BuyerIdentityInput,
      ) {
        const result =
          await storefront.mutate(
            CART_BUYER_IDENTITY_UPDATE_MUTATION,
            {
              variables: {
                cartId,
                buyerIdentity,
                country: market.country,
                language: market.language,
              },
            },
          );
      
        const payload =
          getMutationPayload(
            result,
          );
      
        throwIfCartErrors(
          payload,
        );
      
        throwIfCartWarnings(
          payload,
        );
      
        return payload;
      }

    async function clearCart() {
        const existingCart =
            await getCart();

        if (!existingCart) {
            return null;
        }

        const lineIds =
            existingCart.lines.nodes.map(
                (line) => line.id,
            );

        if (
            lineIds.length === 0
        ) {
            return existingCart;
        }

        return removeLines({
            lineIds,
        });
    }

    async function addLinesToCart(
        cartId: string,
        lines: InternalCartLineInput[],
      ) {
        const result =
          await storefront.mutate(
            CART_LINES_ADD_MUTATION,
            {
              variables: {
                cartId,
                lines,
                country:
                  market.country,
                language:
                  market.language,
              },
            },
          );
      
        const payload =
          getMutationPayload(
            result,
          );
      
        throwIfCartErrors(
          payload,
        );
      
        throwIfCartWarnings(
          payload,
        );
      
        return payload;
      }

      async function updateLinesForCart(
        cartId: string,
        lines: UpdateLinePayload[],
      ) {
        const result =
          await storefront.mutate(
            CART_LINES_UPDATE_MUTATION,
            {
              variables: {
                cartId,
                lines: lines.map(
                  (line) => ({
                    id: line.lineId,
                    quantity:
                      line.quantity,
                  }),
                ),
                country:
                  market.country,
                language:
                  market.language,
              },
            },
          );
      
        const payload =
          getMutationPayload(
            result,
          );
      
        throwIfCartErrors(
          payload,
        );
      
        throwIfCartWarnings(
          payload,
        );
      
        return payload;
      }

    return {
        getCart,
        createCart,
        addProduct,
        addLines,
        updateLines,
        removeLines,
        applyDiscount,
        updateBuyerIdentity,
        clearCart,
        getCartById,
        updateBuyerIdentityForCart,
        addLinesToCart,
        updateLinesForCart
    };
}