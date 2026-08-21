"use client";

import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Search,
} from "lucide-react";

import { useMemo, useState } from "react";

import { useGiftBuilder } from "./GiftBuilderProvider";
import { GiftProductCard } from "./GiftProductCard";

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
    nextStep,
    previousStep,
  } = useGiftBuilder();

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("all");

  const categories =
    useMemo(() => {
      const values =
        products
          .map(
            (product) =>
              product.productType
                ?.trim(),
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

  const selectedCount =
    state.selectedVariantIds.length;

  return (
    <section>
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 font-sans text-[.62rem] uppercase tracking-[.3em] text-gold-600">
            Step Two
          </p>

          <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.08] text-navy-900">
            Choose the pieces
          </h1>

          <p className="mt-4 max-w-xl font-sans text-[.88rem] leading-[1.8] text-ink-muted">
            Select the jewelry you want
            to place inside the box.
          </p>
        </div>

        <div className="font-sans text-[.7rem] uppercase tracking-[.18em] text-ink-muted">
          {selectedCount}{" "}
          {selectedCount === 1
            ? "piece"
            : "pieces"}{" "}
          selected
        </div>
      </div>

      <div className="mb-7 flex flex-col gap-4 lg:flex-row">
        <div className="relative flex-1">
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
            className="h-12 w-full border border-pearl bg-white pl-11 pr-4 font-sans text-[.82rem] text-navy-900 outline-none transition-colors placeholder:text-ink-muted focus:border-gold-500"
          />
        </div>
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto scrollbar-hide">
        <button
          type="button"
          onClick={() =>
            setActiveCategory("all")
          }
          className={[
            "shrink-0 rounded-full px-5 py-2.5 font-sans text-[.68rem] uppercase tracking-[.12em] transition-all",
            activeCategory ===
            "all"
              ? "bg-navy-900 text-white"
              : "bg-white text-ink-muted hover:text-navy-900",
          ].join(" ")}
        >
          All
        </button>

        {categories.map(
          (category) => (
            <button
              key={category}
              type="button"
              onClick={() =>
                setActiveCategory(
                  category,
                )
              }
              className={[
                "shrink-0 rounded-full px-5 py-2.5 font-sans text-[.68rem] uppercase tracking-[.12em] transition-all",
                activeCategory ===
                category
                  ? "bg-navy-900 text-white"
                  : "bg-white text-ink-muted hover:text-navy-900",
              ].join(" ")}
            >
              {category}
            </button>
          ),
        )}
      </div>

      {productLoading ? (
        <div className="flex min-h-[360px] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2
              size={25}
              className="animate-spin text-gold-600"
            />

            <p className="font-sans text-[.8rem] text-ink-muted">
              Finding beautiful pieces...
            </p>
          </div>
        </div>
      ) : productError ? (
        <div className="border border-pearl bg-white p-8 text-center">
          <p className="font-sans text-[.85rem] text-ink-muted">
            {productError}
          </p>

          <button
            type="button"
            onClick={() =>
              setProductSearch(
                productSearch,
              )
            }
            className="mt-5 font-sans text-[.65rem] uppercase tracking-[.18em] text-gold-600"
          >
            Try again
          </button>
        </div>
      ) : filteredProducts.length ===
        0 ? (
        <div className="border border-pearl bg-white p-12 text-center">
          <p className="font-serif text-[1.4rem] font-light text-navy-900">
            No pieces found
          </p>

          <p className="mt-2 font-sans text-[.8rem] text-ink-muted">
            Try a different search.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map(
            (product) => {
              const variants =
                product.variants.filter(
                  (variant) =>
                    variant.availableForSale ||
                    isVariantSelected(
                      variant.id,
                    ),
                );

              return variants.map(
                (variant) => (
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
                ),
              );
            },
          )}
        </div>
      )}

      <div className="mt-10 flex items-center justify-between border-t border-pearl pt-7">
        <button
          type="button"
          onClick={previousStep}
          className="flex items-center gap-3 font-sans text-[.68rem] uppercase tracking-[.18em] text-ink-muted transition-colors hover:text-navy-900"
        >
          <ArrowLeft size={14} />
          Back
        </button>

        <button
          type="button"
          disabled={
            !state.selectedVariantIds
              .length
          }
          onClick={nextStep}
          className="group flex items-center gap-4 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span className="font-sans text-[.68rem] uppercase tracking-[.18em] text-navy-900">
            Choose packaging
          </span>

          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-gold-300 transition-transform group-hover:translate-x-1">
            <ArrowRight size={15} />
          </span>
        </button>
      </div>
    </section>
  );
}