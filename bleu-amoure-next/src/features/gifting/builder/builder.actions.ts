"use server";

import {
  getGiftBuilderPackaging,
  getGiftBuilderProducts,
  getGiftReview,
} from "./builder.service";

import type {
  GetGiftReviewInput,
} from "./builder.service";

export async function searchGiftBuilderProducts(
  search = "",
) {
  return getGiftBuilderProducts(
    search,
  );
}

export async function getGiftBuilderPackagingAction() {
  return getGiftBuilderPackaging();
}

export async function getGiftReviewAction(
  input: GetGiftReviewInput,
) {
  return getGiftReview(input);
}