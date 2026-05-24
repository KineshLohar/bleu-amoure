// app/lib/cart/cart.validation.ts

import {CART_LIMITS} from './cart.constants';
import type {
  AddCustomGiftPayload,
  AddCuratedGiftPayload,
  AddProductPayload,
} from './cart.types';

export function validateAddProductPayload(
  payload: AddProductPayload,
) {
  if (!payload.variantId) {
    throw new Error(
      'Variant ID is required',
    );
  }

  if (
    payload.quantity < 1 ||
    payload.quantity >
      CART_LIMITS.MAX_STANDARD_QTY
  ) {
    throw new Error(
      'Invalid quantity',
    );
  }
}

export function validateAddCuratedGiftPayload(
  payload: AddCuratedGiftPayload,
) {
  if (!payload.giftMetaobjectId) {
    throw new Error(
      'Gift metaobject ID is required',
    );
  }
}

export function validateAddCustomGiftPayload(
  payload: AddCustomGiftPayload,
) {
  if (
    !payload.selectedVariantIds ||
    payload.selectedVariantIds
      .length === 0
  ) {
    throw new Error(
      'At least one product must be selected',
    );
  }

  if (
    payload.selectedVariantIds
      .length >
    CART_LIMITS.MAX_CUSTOM_GIFT_PRODUCTS
  ) {
    throw new Error(
      'Too many products selected',
    );
  }

  if (!payload.packagingId) {
    throw new Error(
      'Packaging is required',
    );
  }

  if (
    payload.message.length >
    CART_LIMITS.MAX_MESSAGE_LENGTH
  ) {
    throw new Error(
      'Message too long',
    );
  }

  if (
    payload.recipientName.length >
      CART_LIMITS.MAX_NAME_LENGTH ||
    payload.senderName.length >
      CART_LIMITS.MAX_NAME_LENGTH
  ) {
    throw new Error(
      'Name too long',
    );
  }
}