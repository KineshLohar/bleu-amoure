"use server";

import {
  addCustomGiftToCart,
} from "./custom-gift.service";

import type {
  AddCustomGiftInput,
} from "./custom-gift.service";

export async function addCustomGiftAction(
  input: AddCustomGiftInput,
) {
  if (
    !input ||
    !input.selectedVariantIds?.length
  ) {
    throw new Error(
      "Your gift selection is incomplete.",
    );
  }

  if (
    !input.packagingVariantId
  ) {
    throw new Error(
      "Please select gift packaging.",
    );
  }

  return addCustomGiftToCart(
    input,
  );
}