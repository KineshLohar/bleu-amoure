import {
  requireCustomerAccessToken,
} from '~/lib/auth/customer-session.server';

import {
  fetchCustomerProfile,
} from '~/lib/customer/customer.repository.server';


import type {
  RouteContext,
} from '~/lib/types/route-context';
import { mergeAnonymousIntoCustomerCart } from '../cart/cart-merge.helpers';
import type { CartMergePlan } from '../cart/cart-merge.types';
import { clearCustomerCartReference, getCustomerCartReference, saveCustomerCartReference } from '../customer-cart/customer-cart.repository.server';

async function getCurrentCustomer(
  context: RouteContext,
) {
  const token =
    requireCustomerAccessToken(
      context,
    );

  return fetchCustomerProfile(
    context,
    token,
  );
}

export async function getActiveCustomerCart(
  context: RouteContext,
) {
  const customer =
    await getCurrentCustomer(
      context,
    );

  return getCustomerCartReference(
    context,
    customer.id,
  );
}

export async function saveActiveCustomerCart(
  context: RouteContext,
  cartId: string,
) {
  const customer =
    await getCurrentCustomer(
      context,
    );

  return saveCustomerCartReference(
    context,
    customer.id,
    cartId,
  );
}

export async function clearActiveCustomerCart(
  context: RouteContext,
) {
  const customer =
    await getCurrentCustomer(
      context,
    );

  return clearCustomerCartReference(
    context,
    customer.id,
  );
}

export async function saveCustomerCartByCustomerId(
  context: RouteContext,
  customerId: string,
  cartId: string,
) {
  return saveCustomerCartReference(
    context,
    customerId,
    cartId,
  );
}

export async function restoreOrMergeCustomerCart(
  context: RouteContext,
  customerId: string,
  customerAccessToken: string,
) {
  const anonymousCart =
    await context.cartService.getCart();

  const customerCartRef =
    await getCustomerCartReference(
      context,
      customerId,
    );

  const customerCart =
    customerCartRef.cartId
      ? await context.cartService.getCartById(
        customerCartRef.cartId,
      )
      : null;

  // console.log(
  //   'RESTORE CART STATE',
  //   {
  //     anonymous:
  //       anonymousCart?.id,
  //     customer:
  //       customerCart?.id,
  //   },
  // );

  /*
   * CASE A
   * no carts
   */

  if (
    !anonymousCart &&
    !customerCart
  ) {
    // console.log("Case A");
    return null;
  }

  /*
   * CASE B
   * customer cart exists
   * guest cart missing
   */

  if (
    !anonymousCart &&
    customerCart
  ) {
    // console.log("case B");

    return restoreCustomerCart(
      context,
      customerId,
      customerAccessToken,
      customerCart.id,
    );
  }

  if (
    anonymousCart &&
    !customerCart
  ) {
    // console.log("case C");

    await attachCustomerToCart(
      context,
      anonymousCart.id,
      customerAccessToken,
    );

    await saveCustomerCartByCustomerId(
      context,
      customerId,
      anonymousCart.id,
    );

    return {
      cart:
        anonymousCart,
      headers:
        context.cart.setCartId(
          anonymousCart.id,
        ),
    };
  }

  if (
    anonymousCart &&
    customerCart
  ) {
    // console.log("case D");

    return mergeAnonymousIntoCustomerCart(
      context,
      customerId,
      customerAccessToken,
      anonymousCart,
      customerCart,
    );
  }

  return null;
}

export async function attachCustomerToCart(
  context: RouteContext,
  cartId: string,
  customerAccessToken: string,
) {
  return context.cartService.updateBuyerIdentityForCart(
    cartId,
    {
      customerAccessToken,
      countryCode:
        context.market.country,
    },
  );
}

export async function restoreCustomerCart(
  context: RouteContext,
  customerId: string,
  customerAccessToken: string,
  customerCartId: string,
) {
  const customerCart =
    await context.cartService.getCartById(
      customerCartId,
    );

  if (!customerCart) {
    return null;
  }

  await attachCustomerToCart(
    context,
    customerCart.id,
    customerAccessToken,
  );

  await saveCustomerCartByCustomerId(
    context,
    customerId,
    customerCart.id,
  );

  return {
    cart: customerCart,
    headers:
      context.cart.setCartId(
        customerCart.id,
      ),
  };
}

export async function executeMergePlan(
  context: RouteContext,
  customerCartId: string,
  plan: CartMergePlan,
) {

  if (plan.additions.length) {
    const addResult =
      await context.cartService.addLinesToCart(
        customerCartId,
        plan.additions,
      );

    
  }

  if (plan.updates.length) {
    const updateResult =
      await context.cartService.updateLinesForCart(
        customerCartId,
        plan.updates,
      );

  }
}
