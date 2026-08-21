"use client";

import {
  Loader2,
  Search,
  X,
} from "lucide-react";

import {
  useMemo,
  useState,
} from "react";

import {
  useGiftBuilder,
} from "./GiftBuilderProvider";

import {
  GiftProductCard,
} from "./GiftProductCard";

import { ProductPrice } from "@/components/ui/ProductPrice";

export function GiftBuilderStep2() {
  const {
    state,
    products,
    productLoading,
    productError,
    productSearch,
    setProductSearch,
    toggleVariant,
    isVariantSelected,
  } = useGiftBuilder();

  const [activeCategory, setActiveCategory] =
    useState("all");

  const categories = useMemo(() => {
    const values = products
      .map((product) =>
        product.productType?.trim(),
      )
      .filter(Boolean) as string[];

    return Array.from(
      new Set(values),
    );
  }, [products]);

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(
          (product) =>
            product.productType ===
            activeCategory,
        );

  const selectedVariants =
    useMemo(() => {
      return products.flatMap(
        (product) =>
          product.variants
            .filter((variant) =>
              state.selectedVariantIds.includes(
                variant.id,
              ),
            )
            .map((variant) => ({
              product,
              variant,
            })),
      );
    }, [
      products,
      state.selectedVariantIds,
    ]);

  const subtotal =
    selectedVariants.reduce(
      (sum, item) =>
        sum +
        Number(item.variant.price.amount),
      0,
    );

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-1 font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-light leading-[1.08] text-navy-900">
            Choose your pieces.
          </h1>

          <p className="font-sans text-[.84rem] font-light text-ink-soft">
            Select any pieces you'd like
            included in this gift.
          </p>
        </div>

        <div className="rounded-full border border-pearl px-4 py-2.5 font-sans text-[.68rem] text-ink-muted">
          {selectedVariants.length === 0
            ? "No pieces selected"
            : `${selectedVariants.length} selected`}
        </div>
      </div>

      <div className="mb-3">
        <div className="relative">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
          />

          <input
            type="search"
            value={productSearch}
            onChange={(event) =>
              setProductSearch(
                event.target.value,
              )
            }
            placeholder="Search jewelry..."
            className="h-11 w-full rounded-md border border-pearl bg-white pl-11 pr-4 font-sans text-[.82rem] text-navy-900 outline-none transition-colors placeholder:text-ink-muted/60 focus:border-gold-500"
          />
        </div>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {[
          "all",
          ...categories,
        ].map((category) => {
          const active =
            activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() =>
                setActiveCategory(category)
              }
              className={[
                "shrink-0 rounded-full px-4 py-2 font-sans text-[.68rem] uppercase tracking-[.08em] transition-all",
                active
                  ? "bg-navy-900 text-ivory"
                  : "border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900",
              ].join(" ")}
            >
              {category === "all"
                ? "All"
                : category}
            </button>
          );
        })}
      </div>

      {productLoading ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center">
          <Loader2
            size={26}
            className="mb-4 animate-spin text-gold-600"
          />

          <p className="font-sans text-[.85rem] text-ink-muted">
            Finding beautiful pieces...
          </p>
        </div>
      ) : productError ? (
        <div className="rounded-2xl border border-pearl bg-white p-10 text-center">
          <p className="font-sans text-[.85rem] text-ink-muted">
            {productError}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredProducts.flatMap(
              (product) =>
                product.variants
                  .filter(
                    (variant) =>
                      variant.availableForSale ||
                      isVariantSelected(
                        variant.id,
                      ),
                  )
                  .map((variant) => (
                    <GiftProductCard
                      key={variant.id}
                      product={product}
                      variant={variant}
                      selected={isVariantSelected(
                        variant.id,
                      )}
                      onToggle={() =>
                        toggleVariant(
                          variant.id,
                        )
                      }
                    />
                  )),
            )}
          </div>

          {filteredProducts.length ===
            0 && (
            <div className="py-20 text-center">
              <p className="font-serif text-[1.4rem] font-light text-navy-900">
                No pieces found
              </p>

              <p className="mt-2 font-sans text-[.8rem] text-ink-muted">
                Try a different search.
              </p>
            </div>
          )}
        </>
      )}

      {selectedVariants.length > 0 && (
        <div className="mt-8 border-t border-pearl pt-6">
          <p className="mb-4 font-sans text-[.68rem] font-medium uppercase tracking-[.16em] text-navy-900">
            Your Selection
          </p>

          <div className="mb-5 space-y-2.5">
            {selectedVariants.map(
              ({ product, variant }) => (
                <div
                  key={variant.id}
                  className="flex items-center justify-between gap-4 rounded-xl bg-ivory-dark px-4 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {(
                      variant.image?.url ??
                      product.featuredImage?.url
                    ) && (
                      <img
                        src={
                          variant.image?.url ??
                          product.featuredImage?.url
                        }
                        alt={product.title}
                        className="h-12 w-10 shrink-0 rounded-lg object-cover"
                      />
                    )}

                    <div className="min-w-0">
                      <p className="truncate font-sans text-[.8rem] font-medium text-navy-900">
                        {product.title}
                      </p>

                      {variant.title !==
                        "Default Title" && (
                        <p className="font-sans text-[.7rem] text-ink-muted">
                          {variant.title}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <ProductPrice
                      price={variant.price}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        toggleVariant(
                          variant.id,
                        )
                      }
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-navy-900/5 hover:text-navy-900"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>

          <div className="flex items-center justify-between px-1">
            <span className="font-sans text-[.85rem] text-ink-soft">
              Pieces subtotal
            </span>

            <span className="font-serif text-[1.25rem] font-light text-navy-900">
              {selectedVariants[0]
                ? `${selectedVariants[0].variant.price.currencyCode} ${subtotal.toFixed(2)}`
                : ""}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}