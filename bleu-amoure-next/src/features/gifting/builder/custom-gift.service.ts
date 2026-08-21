import "server-only";

import {
  addCartLines,
} from "@/features/cart/cart.service";
import { GiftReview } from "./builder.types";


export type AddCustomGiftInput = {
  selectedVariantIds: string[];
  packagingVariantId: string;
  occasionId: string | null;
  recipientName: string;
  senderName: string;
  message: string;
  review: GiftReview;
};

function clean(
  value: string,
  max: number,
) {
  return value
    .trim()
    .slice(0, max);
}

export async function addCustomGiftToCart(
  input: AddCustomGiftInput,
) {
  if (
    !input.selectedVariantIds.length
  ) {
    throw new Error(
      "Please select at least one piece.",
    );
  }

  if (!input.packagingVariantId) {
    throw new Error(
      "Gift packaging is required.",
    );
  }

  if (
    input.review.items.length !==
    input.selectedVariantIds.length
  ) {
    throw new Error(
      "Gift review is out of date. Please review your gift again.",
    );
  }

  const bundleId =
    `custom-gift-${crypto.randomUUID()}`;

  const attributes = [
    {
      key: "_bundle_type",
      value: "custom_gift",
    },
    {
      key: "_bundle_id",
      value: bundleId,
    },
    {
      key: "_bundle_occasion",
      value:
        input.occasionId ?? "",
    },
    {
      key: "_bundle_recipient",
      value: clean(
        input.recipientName,
        80,
      ),
    },
    {
      key: "_bundle_sender",
      value: clean(
        input.senderName,
        80,
      ),
    },
    {
      key: "_bundle_message",
      value: clean(
        input.message,
        500,
      ),
    },
  ];

  const lines = [
    ...input.review.items.map(
      ({ variant }) => ({
        merchandiseId:
          variant.id,
        quantity: 1,
        attributes,
      }),
    ),

    {
      merchandiseId:
        input.packagingVariantId,
      quantity: 1,
      attributes,
    },
  ];

  return addCartLines(lines);
}