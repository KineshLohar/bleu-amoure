import type { WishlistItem } from "./wishlist.types";

const STORAGE_KEY = "bleu-wishlist";

function isWishlistItem(
  value: unknown,
): value is WishlistItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Partial<WishlistItem>;

  return (
    item.type === "variant" &&
    typeof item.variantId === "string" &&
    item.variantId.length > 0
  );
}

export function getStoredWishlist(): WishlistItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw =
      window.localStorage.getItem(
        STORAGE_KEY,
      );

    if (!raw) {
      return [];
    }

    const parsed: unknown =
      JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    const seen = new Set<string>();
    const items: WishlistItem[] = [];

    for (const value of parsed) {
      if (!isWishlistItem(value)) {
        continue;
      }

      if (seen.has(value.variantId)) {
        continue;
      }

      seen.add(value.variantId);

      items.push({
        type: "variant",
        variantId: value.variantId,
      });
    }

    return items;
  } catch {
    return [];
  }
}

export function setStoredWishlist(
  items: WishlistItem[],
) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items),
    );
  } catch {
    // Ignore localStorage failures.
  }
}

export function clearStoredWishlist() {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(
      STORAGE_KEY,
    );
  } catch {
    // Ignore localStorage failures.
  }
}