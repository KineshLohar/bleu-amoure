import type {
    WishlistProductsQuery,
  } from 'storefrontapi.generated';
  
  import {
    executeShopifyQuery,
  } from '~/lib/infrastructure/shopify-client.server';
  
  import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  import {
    WISHLIST_PRODUCTS_QUERY,
  } from './wishlist.query';
  
  export async function fetchWishlistProducts(
    context: RouteContext,
    ids: string[],
  ) {
  
    return executeShopifyQuery<WishlistProductsQuery>(
      context,
      WISHLIST_PRODUCTS_QUERY,
      {
        country:
          context.storefront.i18n.country,
  
        language:
          context.storefront.i18n.language,
  
        ids,
      },
      {
        operation:
          'wishlist_products',
      },
    );
  }