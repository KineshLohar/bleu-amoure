

import {
  validateAddCuratedGiftPayload,
} from '../cart.validation';

import {
  CART_ATTRIBUTE_KEYS,
  GIFT_TYPES,
} from '../cart.constants';

import type {
  AddCuratedGiftPayload,
} from '../cart.types';
import type { AppLoadContext } from 'react-router';
import { CURATED_GIFT_QUERY } from '../queries/cart-curated-gift.query';

export async function addCuratedGiftToCart(
  context: AppLoadContext,
  payload: AddCuratedGiftPayload,
) {
  validateAddCuratedGiftPayload(
    payload,
  );

  const result =
    await context.storefront.query(
      CURATED_GIFT_QUERY,
      {
        variables: {
          id:
            payload.giftMetaobjectId,

          country:
            context.storefront
              .i18n.country,

          language:
            context.storefront
              .i18n.language,
        },
      },
    );

  const node =
    result.node;

  if (!node) {
    throw new Error(
      'Gift not found',
    );
  }

  const variantField =
    node.fields.find(
      (f: any) =>
        f.key ===
        'shopify_variant',
    );

  const variant =
    variantField?.reference;

  if (
    !variant?.id ||
    !variant.availableForSale
  ) {
    throw new Error(
      'Gift unavailable',
    );
  }

  return context.cart.addLines([
    {
      merchandiseId:
        variant.id,
      quantity: 1,

      attributes: [
        {
          key:
            CART_ATTRIBUTE_KEYS.GIFT_TYPE,
          value:
            GIFT_TYPES.CURATED,
        },
        {
          key:
            CART_ATTRIBUTE_KEYS.GIFT_METAOBJECT_ID,
          value:
            payload.giftMetaobjectId,
        },
      ],
    },
  ]);
}