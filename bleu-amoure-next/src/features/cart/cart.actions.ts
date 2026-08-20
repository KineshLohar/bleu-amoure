"use server";

import {
  addCartItem,
  clearCartCookie,
  removeCartLine,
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
  lineId: string,
) {
  return removeCartLine(lineId);
}

export async function clearCartAction() {
  await clearCartCookie();

  return null;
}