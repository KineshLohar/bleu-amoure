"use server";

import {
  addCuratedGiftToCart,
} from "./gift.service";

export async function addCuratedGiftAction(
  giftMetaobjectId: string,
  note?: string,
) {
  if (!giftMetaobjectId) {
    throw new Error(
      "Gift is required.",
    );
  }

  return addCuratedGiftToCart(
    giftMetaobjectId,
    note ?? "",
  );
}