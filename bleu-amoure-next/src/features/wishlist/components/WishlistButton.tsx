"use client";

import {
  Heart,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { useWishlist } from "./WishlistProvider";

type WishlistButtonProps = {
  variantId: string;
  className?: string;
  label?: boolean;
};

export function WishlistButton({
  variantId,
  className,
  label = false,
}: WishlistButtonProps) {
  const {
    contains,
    toggle,
    isHydrated,
  } = useWishlist();

  const active =
    isHydrated &&
    contains(variantId);

  return (
    <button
      type="button"
      aria-label={
        active
          ? "Remove from wishlist"
          : "Add to wishlist"
      }
      aria-pressed={active}
      onClick={() =>
        toggle(variantId)
      }
      className={cn(
        "inline-flex items-center gap-2 transition-colors",
        active
          ? "text-navy-900"
          : "text-ink-muted hover:text-navy-900",
        className,
      )}
    >
      <Heart
        size={18}
        strokeWidth={1.5}
        fill={
          active
            ? "currentColor"
            : "none"
        }
      />

      {label && (
        <span className="font-sans text-xs uppercase tracking-[0.15em]">
          {active
            ? "Wishlisted"
            : "Wishlist"}
        </span>
      )}
    </button>
  );
}