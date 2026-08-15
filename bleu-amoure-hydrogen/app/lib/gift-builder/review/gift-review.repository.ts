import type {
    RouteContext,
  } from '../../types/route-context';
  
  import type {
    GiftReviewQuery,
  } from 'storefrontapi.generated';
  
  import {
    executeShopifyQuery,
  } from '~/lib/infrastructure/shopify-client.server';
  
  import {
    GIFT_REVIEW_QUERY,
  } from './gift-review.query';
  
  export async function fetchGiftReviewData(
    context: RouteContext,
    variantIds: string[],
    packagingVariantId: string,
  ) {
    return executeShopifyQuery<GiftReviewQuery>(
      context,
      GIFT_REVIEW_QUERY,
      {
        variantIds,
        packagingVariantId,
  
        country:
          context.storefront
            .i18n.country,
  
        language:
          context.storefront
            .i18n.language,
      },
      {
        operation:
          'gift_review_fetch',
      },
    );
  }