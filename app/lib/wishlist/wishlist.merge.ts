import type {
    WishlistItem,
  } from './wishlist.types';
  
  function getWishlistKey(
    item: WishlistItem,
  ) {
    if (
      item.type ===
      'variant'
    ) {
      return `variant:${item.variantId}`;
    }
  
    return `gift:${item.giftMetaobjectId}`;
  }
  
  export function mergeWishlists(
    localWishlist: WishlistItem[],
    customerWishlist: WishlistItem[],
  ) {
    const merged =
      new Map<
        string,
        WishlistItem
      >();
  
    for (const item of customerWishlist) {
      merged.set(
        getWishlistKey(item),
        item,
      );
    }
  
    for (const item of localWishlist) {
      merged.set(
        getWishlistKey(item),
        item,
      );
    }
  
    return Array.from(
      merged.values(),
    );
  }