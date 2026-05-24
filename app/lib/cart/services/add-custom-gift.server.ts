
import {
  CART_VARIANTS_QUERY,
} from '../queries/cart-product.query';

import {
  PACKAGING_QUERY,
} from '../queries/cart-packaging.query';

import {
  validateAddCustomGiftPayload,
} from '../cart.validation';

import {
  CART_ATTRIBUTE_KEYS,
  GIFT_TYPES,
} from '../cart.constants';

import {
  generateGiftGroupId,
  sanitizeGiftText,
} from '../cart.helpers';

import type {
  AddCustomGiftPayload,
} from '../cart.types';
import type { AppLoadContext } from 'react-router';

export async function addCustomGiftToCart(
  context: AppLoadContext,
  payload: AddCustomGiftPayload,
) {
  validateAddCustomGiftPayload(
    payload,
  );

  const giftGroupId =
    generateGiftGroupId();

  const variants =
    await context.storefront.query(
      CART_VARIANTS_QUERY,
      {
        variables: {
          ids:
            payload.selectedVariantIds,

          country:
            context.storefront
              .i18n.country,

          language:
            context.storefront
              .i18n.language,
        },
      },
    );

  const packaging =
    await context.storefront.query(
      PACKAGING_QUERY,
      {
        variables: {
          id:
            payload.packagingId,

          country:
            context.storefront
              .i18n.country,

          language:
            context.storefront
              .i18n.language,
        },
      },
    );

  const packagingVariant =
    packaging.node?.fields?.find(
      (f: any) =>
        f.key ===
        'shopify_variant',
    )?.reference;

  if (
    !packagingVariant?.id
  ) {
    throw new Error(
      'Packaging unavailable',
    );
  }

  const attributes = [
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_TYPE,
      value:
        GIFT_TYPES.CUSTOM,
    },
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_GROUP_ID,
      value:
        giftGroupId,
    },
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_OCCASION,
      value:
        payload.occasionId,
    },
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_RECIPIENT,
      value:
        sanitizeGiftText(
          payload.recipientName,
        ),
    },
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_SENDER,
      value:
        sanitizeGiftText(
          payload.senderName,
        ),
    },
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_MESSAGE,
      value:
        sanitizeGiftText(
          payload.message,
        ),
    },
    {
      key:
        CART_ATTRIBUTE_KEYS.GIFT_PACKAGING_ID,
      value:
        payload.packagingId,
    },
  ];

  const lines =
    variants.nodes
      .filter(
        (v: any) =>
          v?.id &&
          v.availableForSale,
      )
      .map((v: any) => ({
        merchandiseId:
          v.id,
        quantity: 1,
        attributes,
      }));

  lines.push({
    merchandiseId:
      packagingVariant.id,
    quantity: 1,
    attributes,
  });

  return context.cart.addLines(
    lines,
  );
}