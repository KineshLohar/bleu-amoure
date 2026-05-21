import type {
    GiftBuilderProductsQuery,
  } from 'storefrontapi.generated';
  
  import {
    executeShopifyQuery,
  } from '~/lib/infrastructure/shopify-client.server';
  
  
  import type {
    RouteContext,
  } from '../types/route-context';
import { GIFT_BUILDER_PRODUCTS_QUERY } from './gift-builder.query';
  
  interface FetchGiftBuilderProductsArgs {
    first: number;
    after?: string | null;
    query?: string;
  }
  
  export async function fetchGiftBuilderProducts(
    context: RouteContext,
    args: FetchGiftBuilderProductsArgs,
  ) {
    return executeShopifyQuery<GiftBuilderProductsQuery>(
      context,
      GIFT_BUILDER_PRODUCTS_QUERY,
      {
        country:
          context.storefront
            .i18n.country,
  
        language:
          context.storefront
            .i18n.language,
  
        first:
          args.first,
  
        after:
          args.after ??
          null,
  
        query:
          args.query ??
          'status:active',
      },
      {
        operation:
          'gift_builder_products_fetch',
      },
    );
  }