import {
  data,
  type HeadersFunction,
  useLoaderData
} from 'react-router';

import type {
  Route,
} from './+types/cart';

import {
  CartForm,
} from '@shopify/hydrogen';

import {
  CartMain,
} from '~/components/CartMain';

import {
  CartBusinessError,
} from '~/lib/cart/cart.errors';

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
  return await context
    .cartService
    .getCart();
}

export async function action({
  request,
  context,
}: Route.ActionArgs) {
  try {
    const formData =
      await request.formData();

    const {
      action,
      inputs,
    } =
      CartForm.getFormInput(
        formData,
      );

    if (!action) {
      throw new Error(
        'No cart action provided.',
      );
    }

    console.log('================ CART ACTION START ================');
    console.log('ACTION:', action);
    console.log('INPUTS:', JSON.stringify(inputs, null, 2));
    console.log('COOKIE:', request.headers.get('cookie'));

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
        console.log(
          'ACTION RESULT:',
          JSON.stringify(result, null, 2),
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

            console.log("LINE update", result);
            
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
  const cart =
    useLoaderData<
      typeof loader
    >();

  return (
    <div className="cart">
      <h1>
        Cart
      </h1>

      <CartMain
        layout="page"
        cart={cart}
      />
    </div>
  );
}