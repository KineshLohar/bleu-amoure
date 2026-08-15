import {
  data,
  useLoaderData,
  type HeadersFunction,
} from 'react-router';

import type {Route} from './+types/cart';

import {CartMain} from '~/components/cart/CartMain';
import {CartBusinessError} from '~/lib/cart/cart.errors';
import {getGiftBoxById} from '~/lib/gift/gift.service.server';
import {
  buildCuratedGiftLines,
  buildCustomGiftLines,
} from '~/lib/cart/cart.helpers';
import {validateCheckout} from '~/lib/checkout/checkout.service.server';
import { CART_ACTIONS } from '../lib/cart/cart.actions';

export const meta: Route.MetaFunction = () => {
  return [
    {
      title: 'Cart',
    },
  ];
};

export const headers: HeadersFunction = ({
  actionHeaders,
}) => actionHeaders;

export async function loader({
  context,
}: Route.LoaderArgs) {
  const cart =
    await context.cartService.getCart();

  const validation = cart
    ? await validateCheckout(context, cart)
    : null;

  return {
    cart,
    validation,
  };
}

export async function action({
  request,
  context,
}: Route.ActionArgs) {
  try {
    const formData =
      await request.formData();

    /*
     * Our cart protocol:
     *
     * action = "ADD_LINES"
     * inputs = JSON string
     *
     * Example:
     *
     * action=ADD_LINES
     * inputs={"lines":[...]}
     */

    const actionValue =
      formData.get('action');

    const rawInputs =
      formData.get('inputs');

    if (
      typeof actionValue !== 'string' ||
      !actionValue
    ) {
      throw new Error(
        'No cart action provided.',
      );
    }

    const action =
      actionValue;

    let inputs: any = {};

    if (
      typeof rawInputs === 'string' &&
      rawInputs
    ) {
      try {
        inputs =
          JSON.parse(rawInputs);
      } catch {
        throw new Error(
          'Invalid cart inputs.',
        );
      }
    }

    /*
     * Some actions return directly because
     * they have their own response behavior.
     *
     * Normal cart mutations assign their
     * result to `result` and use the shared
     * response handling below.
     */

    let result: any;

    switch (action) {
      /*
       * ----------------------------------------------------------
       * VALIDATE CHECKOUT
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.VALIDATE_CHECKOUT: {
        const cart =
          await context.cartService.getCart();

        if (!cart) {
          return data(
            {
              success: false,
              error: 'Cart is empty',
            },
            {
              status: 400,
            },
          );
        }

        const validation =
          await validateCheckout(
            context,
            cart,
          );

        if (!validation.valid) {
          return data(
            {
              success: false,
              validation,
            },
            {
              status: 400,
            },
          );
        }

        return data({
          success: true,
          checkoutUrl:
            cart.checkoutUrl,
        });
      }

      /*
       * ----------------------------------------------------------
       * ADD CURATED GIFT
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.ADD_CURATED_GIFT: {
        const gift =
          await getGiftBoxById(
            context,
            inputs.giftMetaobjectId,
          );

        if (!gift) {
          return data(
            {
              error: 'Gift not found',
            },
            {
              status: 404,
            },
          );
        }

        if (!gift.availableForSale) {
          return data(
            {
              error:
                'Gift unavailable',
            },
            {
              status: 400,
            },
          );
        }

        const bundleId =
          crypto.randomUUID();

        const lines =
          buildCuratedGiftLines(
            gift,
            bundleId,
            inputs.note,
          );

        result =
          await context.cartService.addLines(
            lines,
          );

        const headers =
          result?.cart?.id
            ? context.cart.setCartId(
                result.cart.id,
              )
            : new Headers();

        return data(
          {
            cart: result.cart,
            errors:
              result.userErrors ?? [],
            warnings:
              result.warnings ?? [],
          },
          {
            headers,
          },
        );
      }

      /*
       * ----------------------------------------------------------
       * ADD CUSTOM GIFT
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.ADD_CUSTOM_GIFT: {
        if (
          !Array.isArray(
            inputs.selectedVariantIds,
          ) ||
          !inputs.selectedVariantIds
            .length
        ) {
          return data(
            {
              error:
                'No products selected',
            },
            {
              status: 400,
            },
          );
        }

        if (
          !inputs.packagingVariantId
        ) {
          return data(
            {
              error:
                'Packaging missing',
            },
            {
              status: 400,
            },
          );
        }

        const cart =
          await context.cartService.getCart();

        /*
         * If this is an edit operation,
         * remove the existing gift bundle
         * before adding the replacement.
         */

        if (
          inputs.editingBundleId
        ) {
          const existingLines =
            cart?.lines?.nodes.filter(
              (line) =>
                line.attributes?.some(
                  (attr) =>
                    attr.key ===
                      '_bundle_id' &&
                    attr.value ===
                      inputs.editingBundleId,
                ),
            ) ?? [];

          if (existingLines.length) {
            await context.cartService.removeLines(
              {
                lineIds:
                  existingLines.map(
                    (line) =>
                      line.id,
                  ),
              },
            );
          }
        }

        const bundleId =
          inputs.editingBundleId ??
          crypto.randomUUID();

        const lines =
          buildCustomGiftLines({
            bundleId,

            selectedVariantIds:
              inputs.selectedVariantIds,

            packagingVariantId:
              inputs.packagingVariantId,

            recipientName:
              inputs.recipientName,

            senderName:
              inputs.senderName,

            message:
              inputs.message,

            occasionId:
              inputs.occasionId,
          });

        result =
          await context.cartService.addLines(
            lines,
          );

        const headers =
          result?.cart?.id
            ? context.cart.setCartId(
                result.cart.id,
              )
            : new Headers();

        return data(
          {
            cart: result.cart,
            errors:
              result.userErrors ?? [],
            warnings:
              result.warnings ?? [],
          },
          {
            headers,
          },
        );
      }

      /*
       * ----------------------------------------------------------
       * ADD NORMAL LINES
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.ADD_LINES: {
        if (
          !Array.isArray(inputs.lines)
        ) {
          throw new Error(
            'Invalid lines input.',
          );
        }

        result =
          await context.cartService.addLines(
            inputs.lines.map(
              (line: any) => ({
                merchandiseId:
                  line.merchandiseId,

                quantity:
                  line.quantity ?? 1,

                attributes:
                  line.attributes ?? [],
              }),
            ),
          );

        break;
      }

      /*
       * ----------------------------------------------------------
       * UPDATE LINES
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.UPDATE_LINES: {
        if (
          !Array.isArray(inputs.lines)
        ) {
          throw new Error(
            'Invalid lines input.',
          );
        }

        result =
          await context.cartService.updateLines(
            inputs.lines.map(
              (line: any) => ({
                lineId: line.id,

                quantity:
                  line.quantity ?? 1,
              }),
            ),
          );

        console.log(
          'LINE update',
          JSON.stringify(result),
        );

        break;
      }

      /*
       * ----------------------------------------------------------
       * REMOVE LINES
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.REMOVE_LINES: {
        if (
          !Array.isArray(
            inputs.lineIds,
          )
        ) {
          throw new Error(
            'Invalid lineIds input.',
          );
        }

        result =
          await context.cartService.removeLines(
            {
              lineIds:
                inputs.lineIds,
            },
          );

        break;
      }

      /*
       * ----------------------------------------------------------
       * UPDATE DISCOUNTS
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.UPDATE_DISCOUNTS: {
        const discountCodes =
          [
            ...(Array.isArray(
              inputs.discountCodes,
            )
              ? inputs.discountCodes.filter(
                  (
                    code: unknown,
                  ): code is string =>
                    typeof code ===
                    'string',
                )
              : []),

            ...(typeof
            inputs.discountCode ===
            'string'
              ? [
                  inputs.discountCode,
                ]
              : []),
          ];

        result =
          await context.cartService.applyDiscount(
            {
              discountCodes,
            },
          );

        break;
      }

      /*
       * ----------------------------------------------------------
       * UPDATE BUYER IDENTITY
       * ----------------------------------------------------------
       */

      case CART_ACTIONS.UPDATE_BUYER_IDENTITY: {
        const buyer =
          inputs.buyerIdentity;

        result =
          await context.cartService.updateBuyerIdentity(
            {
              countryCode:
                context.market.country,

              email:
                buyer?.email ??
                undefined,

              phone:
                buyer?.phone ??
                undefined,

              customerAccessToken:
                buyer?.customerAccessToken ??
                undefined,
            },
          );

        break;
      }

      /*
       * ----------------------------------------------------------
       * UNKNOWN ACTION
       * ----------------------------------------------------------
       */

      default:
        throw new Error(
          `Unsupported cart action: ${action}`,
        );
    }

    /*
     * ------------------------------------------------------------
     * SHARED CART RESPONSE
     * ------------------------------------------------------------
     *
     * This is intentionally kept outside the
     * switch so every normal cart mutation
     * behaves exactly like before.
     */

    const headers =
      result?.cart?.id
        ? context.cart.setCartId(
            result.cart.id,
          )
        : new Headers();

    const redirectTo =
      formData.get('redirectTo');

    if (
      typeof redirectTo ===
      'string'
    ) {
      headers.set(
        'Location',
        redirectTo,
      );

      return data(
        {
          cart: result.cart,
          errors:
            result.userErrors ?? [],
          warnings:
            result.warnings ?? [],
        },
        {
          status: 303,
          headers,
        },
      );
    }

    return data(
      {
        cart: result.cart,
        errors:
          result.userErrors ?? [],
        warnings:
          result.warnings ?? [],
      },
      {
        headers,
      },
    );
  } catch (error) {
    if (
      error instanceof CartBusinessError
    ) {
      return data(
        {
          cart: null,
          errors: [
            {
              message:
                error.message,
            },
          ],
          warnings: [],
        },
        {
          status: 400,
        },
      );
    }

    console.error(error);

    return data(
      {
        cart: null,
        errors: [
          {
            message:
              'Something went wrong.',
          },
        ],
        warnings: [],
      },
      {
        status: 500,
      },
    );
  }
}

export default function Cart() {
  const data =
    useLoaderData<typeof loader>();

  return (
    <>
      <CartMain
        layout="page"
        validation={
          data.validation
        }
      />
    </>
  );
}