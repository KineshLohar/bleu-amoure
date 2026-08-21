"use client";

import { Check } from "lucide-react";

import type { GiftBuilderProduct, GiftBuilderVariant } from "./builder.types";
import { ProductPrice } from "@/components/ui/ProductPrice";

export function GiftProductCard({
  product,
  variant,
  selected,
  onToggle,
}: {
  product: GiftBuilderProduct;
  variant: GiftBuilderVariant;
  selected: boolean;
  onToggle: () => void;
}) {
  const unavailable =
    !variant.availableForSale ||
    variant.currentlyNotInStock ||
    (variant.quantityAvailable !== null && variant.quantityAvailable <= 0);

  return (
    <button
      type="button"
      disabled={unavailable}
      onClick={onToggle}
      className={[
        "group relative overflow-hidden border bg-white text-left transition-all duration-300",
        selected
          ? "border-gold-500 shadow-[0_10px_35px_rgba(10,22,40,.08)]"
          : "border-pearl hover:border-gold-400/50",
        unavailable ? "cursor-not-allowed opacity-45" : "cursor-pointer",
      ].join(" ")}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
        {variant.image?.url || product.featuredImage?.url ? (
          <img
            src={variant.image?.url ?? product.featuredImage?.url}
            alt={
              variant.image?.altText ??
              product.featuredImage?.altText ??
              product.title
            }
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-serif text-ink-muted">
            {product.title}
          </div>
        )}

        {selected && (
          <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-gold-300">
            <Check size={15} />
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-1 font-sans text-[.58rem] uppercase tracking-[.2em] text-gold-600">
          {product.productType || product.vendor}
        </div>

        <h3 className="font-serif text-[1.05rem] font-light text-navy-900">
          {product.title}
        </h3>

        {variant.title && variant.title !== "Default Title" && (
          <p className="mt-1 font-sans text-[.72rem] text-ink-muted">
            {variant.title}
          </p>
        )}

        <div className="flex items-center justify-between">
          <ProductPrice price={variant.price} />

          {unavailable && (
            <span className="font-sans text-[.58rem] uppercase tracking-[.15em] text-ink-muted">
              Unavailable
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
