"use client";

import { Check } from "lucide-react";

import type {
  GiftBuilderProduct,
  GiftBuilderVariant,
} from "./builder.types";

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
    (variant.quantityAvailable !== null &&
      variant.quantityAvailable <= 0);

  return (
    <button
      type="button"
      disabled={unavailable}
      onClick={onToggle}
      className={[
        "group relative overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300",
        selected
          ? "border-navy-900 shadow-[0_12px_35px_rgba(10,22,40,.1)]"
          : "border-pearl hover:-translate-y-0.5 hover:border-navy-900/30 hover:shadow-[0_12px_35px_rgba(10,22,40,.08)]",
        unavailable
          ? "cursor-not-allowed opacity-45"
          : "cursor-pointer",
      ].join(" ")}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-dark">
        {variant.image?.url ||
        product.featuredImage?.url ? (
          <img
            src={
              variant.image?.url ??
              product.featuredImage?.url
            }
            alt={
              variant.image?.altText ??
              product.featuredImage?.altText ??
              product.title
            }
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-serif text-ink-muted">
            {product.title}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {selected && (
          <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-500">
            <Check
              size={14}
              className="text-navy-900"
            />
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="mb-1 font-sans text-[.58rem] uppercase tracking-[.18em] text-gold-600">
          {product.productType ||
            product.vendor}
        </p>

        <h3 className="font-serif text-[1.05rem] font-light leading-tight text-navy-900">
          {product.title}
        </h3>

        {variant.title &&
          variant.title !== "Default Title" && (
            <p className="mt-1 font-sans text-[.72rem] text-ink-muted">
              {variant.title}
            </p>
          )}

        <div className="mt-3 flex items-center justify-between gap-3">
          <ProductPrice
            price={variant.price}
          />

          {unavailable && (
            <span className="font-sans text-[.55rem] uppercase tracking-[.12em] text-ink-muted">
              Unavailable
            </span>
          )}
        </div>
      </div>
    </button>
  );
}