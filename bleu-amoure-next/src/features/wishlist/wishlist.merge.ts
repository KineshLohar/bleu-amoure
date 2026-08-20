import type { WishlistItem } from "./wishlist.types";

export function mergeWishlists(
  ...wishlists: WishlistItem[][]
): WishlistItem[] {
  const seen = new Set<string>();
  const merged: WishlistItem[] = [];

  for (const wishlist of wishlists) {
    for (const item of wishlist) {
      if (
        !item ||
        item.type !== "variant" ||
        !item.variantId
      ) {
        continue;
      }

      if (seen.has(item.variantId)) {
        continue;
      }

      seen.add(item.variantId);

      merged.push({
        type: "variant",
        variantId: item.variantId,
      });
    }
  }

  return merged;
}