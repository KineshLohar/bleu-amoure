
  
  import type {
    GiftBoxesQuery,
  } from 'storefrontapi.generated';
  
  import {
    executeShopifyQuery,
  } from '~/lib/infrastructure/shopify-client.server';
  
  import {
    GIFT_BOXES_QUERY,
  } from './gift.query';
import type { RouteContext } from '../types/route-context';
  
  export async function fetchGiftBoxes(
    context: RouteContext,
  ) {
    return executeShopifyQuery<GiftBoxesQuery>(
      context,
      GIFT_BOXES_QUERY,
      {
        country:
          context.storefront
            .i18n.country,
  
        language:
          context.storefront
            .i18n.language,
      },
      {
        operation:
          'gift_boxes_fetch',
      },
    );
  }