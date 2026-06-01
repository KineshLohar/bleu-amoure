// cart.tsx
import {
  data,
  useLoaderData,
  type HeadersFunction
} from 'react-router';

import type {
  Route,
} from './+types/cart';

import {
  CartForm
} from '@shopify/hydrogen';

import { CartMain } from '~/components/cart/CartMain';
import {
  CartBusinessError,
} from '~/lib/cart/cart.errors';
import { getGiftBoxById } from '~/lib/gift/gift.service.server';
import { buildCuratedGiftLines, buildCustomGiftLines } from '~/lib/cart/cart.helpers';
import { validateCheckout } from '~/lib/checkout/checkout.service.server';

export const meta:
  Route.MetaFunction =
  () => {
    return [
      {
        title:
          'Cart',
      },
    ];
  };
// export function shouldRevalidate() {
//   return true;
// }

export const headers:
  HeadersFunction =
  ({
    actionHeaders,
  }) => actionHeaders;

export async function loader({
  context,
}: Route.LoaderArgs) {

  const cart =
    await context
      .cartService
      .getCart();

  const validation =
    cart
      ? await validateCheckout(
        context,
        cart,
      )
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

    const parsed =
      CartForm.getFormInput(
        formData,
      );

    const action =
      parsed.action as string;

    const inputs =
      parsed.inputs as any;

    if (!action) {
      throw new Error(
        'No cart action provided.',
      );
    }

    if (
      action ===
      'VALIDATE_CHECKOUT'
    ) {

      const cart =
        await context
          .cartService
          .getCart();

      if (!cart) {
        return data(
          {
            success: false,
            error:
              'Cart is empty',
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

      if (
        !validation.valid
      ) {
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

    if (
      action ===
      'ADD_CURATED_GIFT'
    ) {
      const gift =
        await getGiftBoxById(
          context,
          inputs.giftMetaobjectId,
        );

      if (!gift) {
        return data(
          {
            error:
              'Gift not found',
          },
          {
            status: 404,
          },
        );
      }

      if (
        !gift.availableForSale
      ) {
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

      const result =
        await context
          .cartService
          .addLines(lines);

      const headers =
        result?.cart?.id
          ? context.cart.setCartId(
            result.cart.id,
          )
          : new Headers();

      return data(
        {
          cart:
            result.cart,
          errors:
            result.userErrors ??
            [],
          warnings:
            result.warnings ??
            [],
        },
        {
          headers,
        },
      );
    }

    if (
      action ===
      'ADD_CUSTOM_GIFT'
    ) {

      if (
        !Array.isArray(
          inputs.selectedVariantIds,
        ) ||
        !inputs
          .selectedVariantIds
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
        !inputs
          .packagingVariantId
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

      const cart = await context.cartService.getCart();

      if (
        inputs
          .editingBundleId
      ) {

        const existingLines =
          cart?.lines?.nodes.filter(
            (
              line,
            ) =>
              line.attributes?.some(
                (
                  attr,
                ) =>
                  attr.key ===
                  '_bundle_id' &&
                  attr.value ===
                  inputs
                    .editingBundleId,
              ),
          ) ?? [];

        if (
          existingLines.length
        ) {

          await context
            .cartService
            .removeLines({
              lineIds:
                existingLines.map(
                  (
                    line,
                  ) =>
                    line.id,
                ),
            });
        }
      }

      const bundleId =
        inputs
          .editingBundleId ??
        crypto.randomUUID();

      const lines =
        buildCustomGiftLines({
          bundleId,

          selectedVariantIds:
            inputs
              .selectedVariantIds,

          packagingVariantId:
            inputs
              .packagingVariantId,

          recipientName:
            inputs
              .recipientName,

          senderName:
            inputs
              .senderName,

          message:
            inputs.message,

          occasionId:
            inputs
              .occasionId,
        });

      const result =
        await context
          .cartService
          .addLines(lines);

      const headers =
        result?.cart?.id
          ? context.cart
            .setCartId(
              result.cart.id,
            )
          : new Headers();

      return data(
        {
          cart:
            result.cart,

          errors:
            result.userErrors ??
            [],

          warnings:
            result.warnings ??
            [],
        },
        {
          headers,
        },
      );
    }

    let result;

    switch (
    action
    ) {
      case CartForm.ACTIONS.LinesAdd:
        result =
          await context
            .cartService
            .addLines(
              inputs.lines.map(
                (line) => ({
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

      case CartForm.ACTIONS
        .LinesUpdate:
        result =
          await context
            .cartService
            .updateLines(
              inputs.lines.map(
                (line) => ({
                  lineId:
                    line.id,
                  quantity:
                    line.quantity ?? 1,
                }),
              ),
            );

        console.log("LINE update", JSON.stringify(result));

        break;

      case CartForm.ACTIONS
        .LinesRemove:
        result =
          await context
            .cartService
            .removeLines({
              lineIds:
                inputs.lineIds,
            });
        break;

      case CartForm.ACTIONS
        .DiscountCodesUpdate:
        result =
          await context
            .cartService
            .applyDiscount({
              discountCodes: [
                ...(
                  Array.isArray(
                    inputs.discountCodes,
                  )
                    ? inputs.discountCodes.filter(
                      (
                        code,
                      ): code is string =>
                        typeof code ===
                        'string',
                    )
                    : []
                ),

                ...(
                  typeof inputs.discountCode ===
                    'string'
                    ? [
                      inputs.discountCode,
                    ]
                    : []
                ),
              ],
            });
        break;

      case CartForm.ACTIONS
        .BuyerIdentityUpdate:
        const buyer =
          inputs.buyerIdentity;

        result =
          await context
            .cartService
            .updateBuyerIdentity({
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
            });
        break;

      default:
        throw new Error(
          `Unsupported cart action: ${action}`,
        );
    }

    const headers =
      result?.cart?.id
        ? context.cart.setCartId(
          result.cart.id,
        )
        : new Headers();

    const redirectTo =
      formData.get(
        'redirectTo',
      );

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
          cart:
            result.cart,
          errors:
            result.userErrors ??
            [],
          warnings:
            result.warnings ??
            [],
        },
        {
          status: 303,
          headers,
        },
      );
    }

    return data(
      {
        cart:
          result.cart,
        errors:
          result.userErrors ??
          [],
        warnings:
          result.warnings ??
          [],
      },
      {
        headers,
      },
    );
  } catch (
  error
  ) {
    if (
      error instanceof
      CartBusinessError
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
          warnings:
            [],
        },
        {
          status: 400,
        },
      );
    }

    console.error(
      error,
    );

    return data(
      {
        cart: null,
        errors: [
          {
            message:
              'Something went wrong.',
          },
        ],
        warnings:
          [],
      },
      {
        status: 500,
      },
    );
  }
}

export default function Cart() {
  const data = useLoaderData<
    typeof loader
  >();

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