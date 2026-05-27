// app/lib/cart/cart.helpers.ts

import type { CartApiQueryFragment } from 'storefrontapi.generated';
import {CART_ATTRIBUTE_KEYS, GIFT_TYPES} from './cart.constants';
import type {CartLineNode} from './cart.types';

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