"use client";

import {useMemo, useState} from "react";
import {Check} from "lucide-react";

import type {
  GiftBuilderProduct,
} from "./builder.types";

import {ProductPrice} from "@/components/ui/ProductPrice";

export function GiftProductCard({
  product,
  selectedVariantIds,
  onToggleVariant,
}: {
  product: GiftBuilderProduct;
  selectedVariantIds: string[];
  onToggleVariant: (variantId: string) => void;
}) {
  const [activeVariantId, setActiveVariantId] =
    useState(product.variants[0]?.id ?? "");

  const activeVariant = useMemo(
    () =>
      product.variants.find(
        (variant) =>
          variant.id === activeVariantId,
      ) ?? product.variants[0],
    [product.variants, activeVariantId],
  );

  if (!activeVariant) {
    return null;
  }

  const selected = selectedVariantIds.includes(
    activeVariant.id,
  );

  const unavailable =
    !activeVariant.availableForSale ||
    activeVariant.currentlyNotInStock ||
    (activeVariant.quantityAvailable !== null &&
      activeVariant.quantityAvailable <= 0);

  const image =
    activeVariant.image ??
    product.featuredImage;

  function handleSelect() {
    if (unavailable) {
      return;
    }

    onToggleVariant(activeVariant.id);
  }

  return (
    <article
      className={[
        "group relative",
        unavailable
          ? "opacity-55"
          : "",
      ].join(" ")}
    >
      <button
        type="button"
        disabled={unavailable}
        onClick={handleSelect}
        className="w-full text-left"
      >
        <div
          className={[
            "relative aspect-[3/4] overflow-hidden rounded-2xl transition-all duration-300",
            selected
              ? "ring-2 ring-navy-900 ring-offset-2 shadow-[0_12px_35px_rgba(10,22,40,.1)]"
              : "ring-2 ring-transparent ring-offset-2 group-hover:shadow-[0_12px_35px_rgba(10,22,40,.08)]",
          ].join(" ")}
        >
          {image?.url ? (
            <img
              src={image.url}
              alt={
                image.altText ??
                product.title
              }
              loading="lazy"
              className={[
                "h-full w-full object-cover transition-transform duration-700",
                !unavailable
                  ? "group-hover:scale-[1.04]"
                  : "",
              ].join(" ")}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-ivory-dark px-6 text-center">
              <span className="font-serif text-[1rem] font-light text-ink-muted">
                {product.title}
              </span>
            </div>
          )}

          <div
            className={[
              "absolute inset-0 transition-opacity duration-300",
              selected
                ? "bg-navy-900/20"
                : "bg-navy-900/0 group-hover:bg-navy-900/8",
            ].join(" ")}
          />

          {selected && (
            <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-500">
              <Check
                size={14}
                className="text-navy-900"
              />
            </div>
          )}

          {unavailable && (
            <div className="absolute inset-0 flex items-center justify-center bg-ivory/55">
              <span className="rounded-full border border-pearl bg-white/90 px-3 py-1.5 font-sans text-[.6rem] uppercase tracking-[.12em] text-ink-muted">
                Sold Out
              </span>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
            <div
              className={[
                "h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500",
                selected
                  ? "translate-x-0"
                  : "translate-x-[-100%] group-hover:translate-x-0",
              ].join(" ")}
            />
          </div>
        </div>

        <div className="px-0.5 pt-3">
          <p className="mb-1 font-sans text-[.58rem] uppercase tracking-[.18em] text-gold-600">
            {product.productType ||
              product.vendor}
          </p>

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-[1.05rem] font-light leading-tight text-navy-900">
              {product.title}
            </h3>

            <ProductPrice
              price={activeVariant.price}
            />
          </div>

          {activeVariant.title &&
            activeVariant.title !==
              "Default Title" && (
              <p className="mt-1 font-sans text-[.72rem] text-ink-muted">
                {activeVariant.title}
              </p>
            )}
        </div>
      </button>

      {product.variants.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.variants.map(
            (variant) => {
              const active =
                variant.id ===
                activeVariant.id;

              const variantUnavailable =
                !variant.availableForSale ||
                variant.currentlyNotInStock ||
                (variant.quantityAvailable !==
                  null &&
                  variant.quantityAvailable <=
                    0);

              return (
                <button
                  key={variant.id}
                  type="button"
                  disabled={
                    variantUnavailable
                  }
                  onClick={() =>
                    setActiveVariantId(
                      variant.id,
                    )
                  }
                  className={[
                    "rounded-full border px-3 py-1.5 font-sans text-[.6rem] transition-all duration-200",
                    active
                      ? "border-navy-900 bg-navy-900 text-ivory"
                      : "border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900",
                    variantUnavailable
                      ? "cursor-not-allowed opacity-35"
                      : "",
                  ].join(" ")}
                >
                  {variant.title}
                </button>
              );
            },
          )}
        </div>
      )}
    </article>
  );
}