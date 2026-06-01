// app/lib/cart/cart.helpers.ts

import type { CartApiQueryFragment } from 'storefrontapi.generated';
import type { getGiftBoxById } from '../gift/gift.service.server';
import { CART_ATTRIBUTE_KEYS, GIFT_TYPES } from './cart.constants';
import type { CartLineNode, InternalCartLineInput } from './cart.types';

interface BuildCustomGiftLinesInput {
  bundleId: string;
  selectedVariantIds: string[];
  packagingVariantId: string;
  recipientName?: string;
  senderName?: string;
  message?: string;
  occasionId?: string | null;
  editingBundleId?: string | null;
}

export function getLineAttribute(
  line: CartLineNode,
  key: string,
): string | null {
  const attr =
    line.attributes?.find(
      (a) => a.key === key,
    );

  return attr?.value ?? null;
}

export function getGiftType(
  line: CartLineNode,
): string | null {
  return getLineAttribute(
    line,
    CART_ATTRIBUTE_KEYS.GIFT_TYPE,
  );
}

export function isCustomGiftLine(
  line: CartLineNode,
): boolean {
  return (
    getGiftType(line) ===
    GIFT_TYPES.CUSTOM
  );
}

export function isCuratedGiftLine(
  line: CartLineNode,
): boolean {
  return (
    getGiftType(line) ===
    GIFT_TYPES.CURATED
  );
}

export function generateGiftGroupId(): string {
  return `gift_${crypto.randomUUID()}`;
}

export function sanitizeGiftText(
  value: string,
): string {
  return value.trim();
}

export function findCuratedGiftInCart(
  cart:
    CartApiQueryFragment| null,
  giftMetaobjectId: string,
) {
  if (!cart) {
    return null;
  }

  const matchingLines =
    cart.lines.nodes.filter(
      (line) =>
        getLineAttribute(
          line,
          '_bundle_type',
        ) ===
          'curated_gift' &&
        getLineAttribute(
          line,
          '_bundle_metaobject_id',
        ) ===
          giftMetaobjectId,
    );

  if (
    matchingLines.length === 0
  ) {
    return null;
  }

  return {
    quantity:
      matchingLines[0]
        .quantity,
    lines:
      matchingLines,
  };
}

export function buildCuratedGiftLines(
  gift: NonNullable<
    Awaited<
      ReturnType<
        typeof getGiftBoxById
      >
    >
  >,
  bundleId: string,
  note?: string,
) {
  const sharedAttributes = [
    {
      key: '_bundle_type',
      value: 'curated_gift',
    },
    {
      key: '_bundle_id',
      value: bundleId,
    },
    {
      key: '_bundle_metaobject_id',
      value: gift.id,
    },
    {
      key: '_bundle_title',
      value: gift.title,
    },
    {
      key: '_bundle_handle',
      value: gift.handle,
    },
    {
      key: '_bundle_image',
      value:
        gift.heroImage?.url ??
        '',
    },
    ...(note
      ? [
          {
            key: '_bundle_note',
            value: note,
          },
        ]
      : []),
  ];

  const variantLines =
    gift.includedVariants.map(
      (variant) => ({
        merchandiseId:
          variant.id,
        quantity: 1,
        attributes:
          sharedAttributes,
      }),
    );

  const packagingLine =
    gift.packagingVariant
      ? [
          {
            merchandiseId:
              gift
                .packagingVariant
                .id,
            quantity: 1,
            attributes:
              sharedAttributes,
          },
        ]
      : [];

  return [
    ...variantLines,
    ...packagingLine,
  ];
}

export function buildCustomGiftLines({
  bundleId,
  selectedVariantIds,
  packagingVariantId,
  recipientName,
  senderName,
  message,
  occasionId,
}: BuildCustomGiftLinesInput): InternalCartLineInput[] {

  const commonAttributes = [
    {
      key:
        '_bundle_type',
      value:
        'custom_gift',
    },

    {
      key:
        '_bundle_id',
      value:
        bundleId,
    },

    {
      key:
        '_recipient_name',
      value:
        recipientName ??
        '',
    },

    {
      key:
        '_sender_name',
      value:
        senderName ??
        '',
    },

    {
      key:
        '_gift_message',
      value:
        message ??
        '',
    },

    {
      key:
        '_occasion_id',
      value:
        occasionId ??
        '',
    },
  ];

  const jewelryLines =
    selectedVariantIds.map(
      (
        variantId,
      ) => ({
        merchandiseId:
          variantId,

        quantity: 1,

        attributes: [
          ...commonAttributes,

          {
            key:
              '_bundle_role',
            value:
              'item',
          },
        ],
      }),
    );

  const packagingLine = {
    merchandiseId:
      packagingVariantId,

    quantity: 1,

    attributes: [
      ...commonAttributes,

      {
        key:
          '_bundle_role',
        value:
          'packaging',
      },
    ],
  };

  return [
    ...jewelryLines,
    packagingLine,
  ];
}

export function getBundleId(
  line: CartLineNode,
): string | null {
  return getLineAttribute(
    line,
    '_bundle_id',
  );
}

export function getBundleRole(
  line: CartLineNode,
): string | null {
  return getLineAttribute(
    line,
    '_bundle_role',
  );
}


export function getBundleType(
  line: CartLineNode,
) {
  return getLineAttribute(
    line,
    '_bundle_type',
  );
}
