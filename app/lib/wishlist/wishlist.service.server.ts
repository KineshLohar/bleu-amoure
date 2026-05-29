import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  import {
    fetchWishlistProducts,
  } from './wishlist.repository';
  
  import {
    mapWishlistProducts,
  } from './wishlist.mapper';
  
  export async function getWishlistProducts(
    context: RouteContext,
    ids: string[],
  ) {
  
    if (
      !ids.length
    ) {
      return [];
    }
  
    const data =
      await fetchWishlistProducts(
        context,
        ids,
      );
  
    return mapWishlistProducts(
      data,
    );
  }