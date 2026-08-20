import type { WishlistItem } from "./wishlist.types";

export function wishlistItemKey(item: WishlistItem) {
  return `${item.type}:${item.variantId}`;
}

export function mergeWishlists(
  first: WishlistItem[],
  second: WishlistItem[],
): WishlistItem[] {
  const merged = new Map<string, WishlistItem>();

  for (const item of [...first, ...second]) {
    if (!item.variantId) {
      continue;
    }

    merged.set(wishlistItemKey(item), {
      type: "variant",
      variantId: item.variantId,
    });
  }

  return Array.from(merged.values());
}