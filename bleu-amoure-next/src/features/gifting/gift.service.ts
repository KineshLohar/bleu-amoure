import "server-only";

import {
  storefrontQuery,
} from "@/lib/shopify/storefront.server";

import {
  addCartLines,
} from "@/features/cart/cart.service";

import {
  GIFT_BOX_BY_ID_QUERY,
  GIFT_BOXES_QUERY,
} from "./gift.query";

import {
  mapGiftBox,
  mapGiftBoxes,
} from "./gift.mapper";

import type {
  GiftBox,
} from "./gift.types";

export async function getGiftBoxes(): Promise<
  GiftBox[]
> {
  const result =
    await storefrontQuery<any>(
      GIFT_BOXES_QUERY,
    );

  return mapGiftBoxes(result);
}

export async function getGiftBoxById(
  id: string,
): Promise<GiftBox | null> {
  const result =
    await storefrontQuery<any>(
      GIFT_BOX_BY_ID_QUERY,
      {id},
    );

  if (!result.metaobject) {
    return null;
  }

  return mapGiftBox(
    result.metaobject,
  );
}

function validateGift(
  gift: GiftBox,
) {
  if (
    !gift.includedVariants.length
  ) {
    throw new Error(
      "Gift configuration is invalid.",
    );
  }

  const unavailable =
    gift.includedVariants.find(
      (variant) =>
        !variant.availableForSale ||
        variant.currentlyNotInStock ||
        variant.quantityAvailable <= 0,
    );

  if (unavailable) {
    throw new Error(
      `${unavailable.product.title} is unavailable.`,
    );
  }

  if (
    gift.packagingVariant &&
    (!gift.packagingVariant
      .availableForSale ||
      gift.packagingVariant
        .currentlyNotInStock ||
      gift.packagingVariant
        .quantityAvailable <= 0)
  ) {
    throw new Error(
      "Gift packaging is unavailable.",
    );
  }

  if (!gift.availableForSale) {
    throw new Error(
      "Gift unavailable.",
    );
  }
}

export async function addCuratedGiftToCart(
  giftMetaobjectId: string,
  note = "",
) {
  const gift =
    await getGiftBoxById(
      giftMetaobjectId,
    );

  if (!gift) {
    throw new Error(
      "Gift not found.",
    );
  }

  validateGift(gift);

  const bundleId =
    `gift_${crypto.randomUUID()}`;

  const attributes = [
    {
      key: "_bundle_type",
      value: "curated_gift",
    },
    {
      key: "_bundle_id",
      value: bundleId,
    },
    {
      key: "_bundle_metaobject_id",
      value: gift.id,
    },
    {
      key: "_bundle_title",
      value: gift.title,
    },
    {
      key: "_bundle_handle",
      value: gift.handle,
    },
    {
      key: "_bundle_image",
      value:
        gift.heroImage?.url ?? "",
    },
    ...(note.trim()
      ? [
          {
            key: "_bundle_note",
            value: note
              .trim()
              .slice(0, 280),
          },
        ]
      : []),
  ];

  const lines = [
    ...gift.includedVariants.map(
      (variant) => ({
        merchandiseId:
          variant.id,
        quantity: 1,
        attributes,
      }),
    ),
    ...(gift.packagingVariant
      ? [
          {
            merchandiseId:
              gift.packagingVariant.id,
            quantity: 1,
            attributes,
          },
        ]
      : []),
  ];

  return addCartLines(
    lines,
  );
}