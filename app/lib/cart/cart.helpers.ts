// app/lib/cart/cart.helpers.ts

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