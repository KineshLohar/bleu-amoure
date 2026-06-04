import type {
    WishlistItem,
  } from './wishlist.types';
  
  export const WISHLIST_STORAGE_KEY =  'bleu-wishlist';
  
  function readWishlist(): WishlistItem[] {
  
    if (
      typeof window ===
      'undefined'
    ) {
      return [];
    }
  
    try {
  
      const raw =
        localStorage.getItem(
          WISHLIST_STORAGE_KEY,
        );
  
      if (!raw) {
        return [];
      }
  
      return JSON.parse(
        raw,
      );
  
    } catch {
      return [];
    }
  }
  
  function writeWishlist(
    items:
      WishlistItem[],
  ) {
  
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(
        items,
      ),
    );
  }
  
  export function getWishlist() {
    return readWishlist();
  }
  
  export function isInWishlist(
    item:
      WishlistItem,
  ) {
  
    return readWishlist().some(
      (
        existing,
      ) => {
  
        if (
          existing.type !==
          item.type
        ) {
          return false;
        }
  
        if (
          item.type ===
          'variant'
        ) {
  
          return (
            existing.variantId ===
            item.variantId
          );
        }
  
        return (
          existing.giftMetaobjectId ===
          item.giftMetaobjectId
        );
      },
    );
  }
  
  export function addToWishlist(
    item:
      WishlistItem,
  ) {
  
    const current =
      readWishlist();
  
    const exists =
      isInWishlist(
        item,
      );
  
    if (exists) {
      return current;
    }
  
    const updated = [
      ...current,
      item,
    ];
  
    writeWishlist(
      updated,
    );
  
    return updated;
  }
  
  export function removeFromWishlist(
    item:
      WishlistItem,
  ) {
  
    const updated =
      readWishlist().filter(
        (
          existing,
        ) => {
  
          if (
            existing.type !==
            item.type
          ) {
            return true;
          }
  
          if (
            item.type ===
            'variant'
          ) {
  
            return (
              existing.variantId !==
              item.variantId
            );
          }
  
          return (
            existing.giftMetaobjectId !==
            item.giftMetaobjectId
          );
        },
      );
  
    writeWishlist(
      updated,
    );
  
    return updated;
  }
  
  export function toggleWishlist(
    item:
      WishlistItem,
  ) {
  
    if (
      isInWishlist(
        item,
      )
    ) {
  
      return removeFromWishlist(
        item,
      );
    }
  
    return addToWishlist(
      item,
    );
  }