// app/lib/cart/cart-merge.helpers.ts

import type { CartApiQueryFragment } from "storefrontapi.generated";
import type { RouteContext } from "../types/route-context";
import type { CartLineNode } from "./cart.types";
import { createCartMergePlan } from "./cart-merge.service.server";
import { attachCustomerToCart, executeMergePlan, saveCustomerCartByCustomerId } from "./cart-customer.service.server";

export function getAttribute(
  attributes:
    | Array<{
      key: string;
      value: string;
    }>
    | undefined,
  key: string,
) {
  return (
    attributes?.find(
      (attr) => attr.key === key,
    )?.value ?? null
  );
}

export function isStandardLine(
  line: CartLineNode,
) {
  return (
    !getAttribute(
      line.attributes,
      '_bundle_type',
    )
  );
}

export function isCuratedGiftLine(
  line: CartLineNode,
) {
  return (
    getAttribute(
      line.attributes,
      '_bundle_type',
    ) === 'curated_gift'
  );
}

export function isCustomGiftLine(
  line: CartLineNode,
) {
  return (
    getAttribute(
      line.attributes,
      '_bundle_type',
    ) === 'custom_gift'
  );
}

export function getBundleMetaobjectId(
  line: CartLineNode,
) {
  return getAttribute(
    line.attributes,
    '_bundle_metaobject_id',
  );
}

export function getVariantId(
  line: CartLineNode,
) {
  return line.merchandise.id;
}




export async function mergeAnonymousIntoCustomerCart(
  context: RouteContext,
  customerId: string,
  customerAccessToken: string,
  anonymousCart: CartApiQueryFragment,
  customerCart: CartApiQueryFragment,
) {
  const plan =
    createCartMergePlan(
      anonymousCart,
      customerCart,
    );

  console.log(
    'MERGE PLAN',
    JSON.stringify(plan, null, 2),
  );

  await executeMergePlan(
    context,
    customerCart.id,
    plan,
  );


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

  const mergedCart =
    await context.cartService.getCartById(
      customerCart.id,
    );

  // console.log(
  //   'MERGED CART',
  //   JSON.stringify(
  //     mergedCart?.lines?.nodes?.map(
  //       (line) => ({
  //         id: line.id,
  //         qty: line.quantity,
  //         variant:
  //           line.merchandise.id,
  //       }),
  //     ),
  //     null,
  //     2,
  //   ),
  // );

  return {
    cart: mergedCart,
    warnings:
      plan.warnings,
    headers:
      context.cart.setCartId(
        customerCart.id,
      ),
  };
}