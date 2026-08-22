"use server";

import {
  addCartItem,
  clearCartCookie,
  removeCartLines,
  restoreCart,
  updateCartLine,
} from "./cart.service";

import type {
  AddCartItemInput,
  UpdateCartLineInput,
} from "./cart.types";

export async function restoreCartAction() {
  return restoreCart();
}

export async function addCartItemAction(
  input: AddCartItemInput,
) {
  return addCartItem(input);
}

export async function updateCartLineAction(
  input: UpdateCartLineInput,
) {
  return updateCartLine(input);
}

export async function removeCartLineAction(
  lineIds: string | string[],
) {
  return removeCartLines(
    Array.isArray(lineIds)
      ? lineIds
      : [lineIds],
  );
}

export async function clearCartAction() {
  await clearCartCookie();

  return null;
}