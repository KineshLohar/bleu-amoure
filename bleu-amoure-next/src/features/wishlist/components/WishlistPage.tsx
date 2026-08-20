"use client";

import Link from "next/link";
import {
  Heart,
  Loader2,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useWishlist } from "./WishlistProvider";

import type {
  WishlistProduct,
} from "../wishlist.types";

export function WishlistPage() {
  const {
    items,
    isHydrated,
    remove,
  } = useWishlist();

  const [
    products,
    setProducts,
  ] = useState<WishlistProduct[]>(
    [],
  );

  const [
    isLoading,
    setIsLoading,
  ] = useState(false);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
  
    if (!items.length) {
      setProducts([]);
      setIsLoading(false);
      return;
    }
  
    let cancelled = false;
  
    async function loadProducts() {
      setIsLoading(true);
  
      try {
        const variantIds = items.map(
          (item) => item.variantId,
        );
  
        const response = await fetch(
          "/api/wishlist/products",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              variantIds,
            }),
            cache: "no-store",
          },
        );
  
        const data = await response.json();
  
        if (!response.ok || !data.success) {
          throw new Error(
            data.error ??
              "Failed to load wishlist.",
          );
        }
  
        if (!cancelled) {
          setProducts(data.products ?? []);
        }
      } catch (error) {
        console.error(
          "[WishlistPage] Failed to load products:",
          error,
        );
  
        if (!cancelled) {
          setProducts([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }
  
    void loadProducts();
  
    return () => {
      cancelled = true;
    };
  }, [items, isHydrated]);

  useEffect(() => {
    if (!isHydrated || !products.length) {
      return;
    }

    const availableIds =
      new Set(
        products.map(
          (product) =>
            product.variantId,
        ),
      );

    for (const item of items) {
      if (
        !availableIds.has(
          item.variantId,
        )
      ) {
        remove(item.variantId);
      }
    }
  }, [
    items,
    products,
    isHydrated,
    remove,
  ]);

  if (!isHydrated) {
    return (
      <main className="min-h-[70vh] bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="h-8 w-48 animate-pulse rounded bg-pearl" />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({
              length: 4,
            }).map((_, index) => (
              <div
                key={index}
                className="aspect-[3/4] animate-pulse rounded-2xl bg-pearl"
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-ivory">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-gold-600">
              Your collection
            </p>

            <h1 className="mt-2 font-serif text-4xl font-light text-navy-900">
              Wishlist
            </h1>

            <p className="mt-3 font-sans text-sm text-ink-muted">
              {items.length === 0
                ? "Your wishlist is currently empty."
                : `${items.length} ${items.length === 1 ? "item" : "items"}`}
            </p>
          </div>
        </div>

        {isLoading && (
          <div className="mt-8 flex items-center gap-2 font-sans text-sm text-ink-muted">
            <Loader2
              size={16}
              className="animate-spin"
            />
            Loading your wishlist
          </div>
        )}

        {!isLoading &&
          items.length === 0 && (
            <div className="mt-12 rounded-2xl border border-pearl bg-white px-6 py-16 text-center">
              <Heart
                size={32}
                strokeWidth={1}
                className="mx-auto text-gold-600"
              />

              <h2 className="mt-5 font-serif text-2xl font-light text-navy-900">
                Nothing saved yet
              </h2>

              <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-ink-muted">
                Save pieces you love and
                come back to them whenever
                you are ready.
              </p>

              <Link
                href="/"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-navy-800"
              >
                <ShoppingBag
                  size={15}
                />
                Continue Shopping
              </Link>
            </div>
          )}

        {!isLoading &&
          products.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {products.map(
                (product) => (
                  <article
                    key={
                      product.variantId
                    }
                    className="group"
                  >
                    <div className="relative overflow-hidden rounded-2xl bg-white">
                      <Link
                        href={`/products/${product.handle}`}
                        className="block"
                      >
                        <div className="aspect-[3/4]">
                          {product.image ? (
                            <img
                              src={
                                product
                                  .image
                                  .url
                              }
                              alt={
                                product
                                  .image
                                  .altText ??
                                product.title
                              }
                              width={
                                product
                                  .image
                                  .width
                              }
                              height={
                                product
                                  .image
                                  .height
                              }
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-ink-muted">
                              No image
                            </div>
                          )}
                        </div>
                      </Link>

                      <button
                        type="button"
                        aria-label={`Remove ${product.title} from wishlist`}
                        onClick={() =>
                          remove(
                            product.variantId,
                          )
                        }
                        className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-navy-900 shadow-sm backdrop-blur transition-colors hover:bg-white"
                      >
                        <X
                          size={16}
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>

                    <div className="mt-4">
                      <Link
                        href={`/products/${product.handle}`}
                      >
                        <h2 className="font-serif text-lg font-light text-navy-900">
                          {product.title}
                        </h2>
                      </Link>

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <p className="font-sans text-sm text-ink-soft">
                          {product.price.currencyCode}{" "}
                          {Number(
                            product.price.amount,
                          ).toLocaleString(
                            undefined,
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            },
                          )}
                        </p>

                        {!product.availableForSale && (
                          <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                            Sold out
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>
          )}
      </div>
    </main>
  );
}