"use client";

import { Heart } from "lucide-react";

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
      onClick={() => toggle(variantId)}
      className={cn(
        "flex w-full items-center justify-center gap-3 rounded-full border py-4 transition-all duration-300",
        active
          ? "border-gold-500 bg-gold-500/5 text-gold-700"
          : "border-black/10 text-navy-900 hover:border-black/20",
        className,
      )}
    >
      <Heart
        size={16}
        strokeWidth={1.5}
        fill={
          active
            ? "currentColor"
            : "none"
        }
      />

      {label && (
        <span className="font-sans text-[0.82rem] uppercase tracking-[0.08em]">
          {active
            ? "Saved to Your Collection"
            : "Save to Your Collection"}
        </span>
      )}
    </button>
  );
}