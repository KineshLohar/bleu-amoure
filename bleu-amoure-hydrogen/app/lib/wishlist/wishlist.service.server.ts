import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  import {
    fetchWishlistProducts,
  } from './wishlist.repository';
  
  import {
    mapWishlistProducts,
  } from './wishlist.mapper';
import type { WishlistItem } from './wishlist.types';
import { getWishlistMetafield, saveWishlistMetafield } from './wishlist.admin.server';
import { mergeWishlists } from './wishlist.merge';
  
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

  export async function getCustomerWishlist(
    context: RouteContext,
    customerId: string,
  ): Promise<WishlistItem[]> {
  
    const result =
      await getWishlistMetafield(
        context,
        customerId,
      );
  
    const raw =
      result?.customer
        ?.metafield
        ?.value;
  
    if (!raw) {
      return [];
    }
  
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  export async function saveCustomerWishlist(
    context: RouteContext,
    customerId: string,
    items: WishlistItem[],
  ) {
    return saveWishlistMetafield(
      context,
      customerId,
      JSON.stringify(items),
    );
  }

  export async function mergeCustomerWishlist(
    context: RouteContext,
    customerId: string,
    localWishlist: WishlistItem[],
  ) {
    const customerWishlist =
      await getCustomerWishlist(
        context,
        customerId,
      );
  
    const merged =
      mergeWishlists(
        localWishlist,
        customerWishlist,
      );
  
    await saveCustomerWishlist(
      context,
      customerId,
      merged,
    );
  
    return merged;
  }