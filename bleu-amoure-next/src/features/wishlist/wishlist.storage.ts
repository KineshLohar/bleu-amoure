import type { WishlistItem } from "./wishlist.types";
import { wishlistItemKey } from "./wishlist.merge";

const STORAGE_KEY = "bleu-wishlist";

export function getStoredWishlist(): WishlistItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);

    if (!value) {
      return [];
    }

    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is WishlistItem =>
        item &&
        item.type === "variant" &&
        typeof item.variantId === "string" &&
        item.variantId.length > 0,
    );
  } catch {
    return [];
  }
}

export function setStoredWishlist(items: WishlistItem[]) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items),
    );
  } catch {}
}

export function isWishlistItemStored(
  item: WishlistItem,
) {
  return getStoredWishlist().some(
    (storedItem) =>
      wishlistItemKey(storedItem) ===
      wishlistItemKey(item),
  );
}

export function addStoredWishlistItem(
  item: WishlistItem,
) {
  const items = getStoredWishlist();

  if (
    items.some(
      (storedItem) =>
        wishlistItemKey(storedItem) ===
        wishlistItemKey(item),
    )
  ) {
    return items;
  }

  const next = [...items, item];

  setStoredWishlist(next);

  return next;
}

export function removeStoredWishlistItem(
  item: WishlistItem,
) {
  const next = getStoredWishlist().filter(
    (storedItem) =>
      wishlistItemKey(storedItem) !==
      wishlistItemKey(item),
  );

  setStoredWishlist(next);

  return next;
}