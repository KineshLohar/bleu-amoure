import type {
    GiftPackagingQuery,
  } from 'storefrontapi.generated';
  
  import {
    executeShopifyQuery,
  } from '~/lib/infrastructure/shopify-client.server';
  
  import {
    GIFT_PACKAGING_QUERY,
  } from './packaging.query';
import type { RouteContext } from '~/lib/types/route-context';
  
  
  export async function fetchGiftPackaging(
    context: RouteContext,
  ) {
    return executeShopifyQuery<GiftPackagingQuery>(
      context,
      GIFT_PACKAGING_QUERY,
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
          'gift_packaging_fetch',
      },
    );
  }