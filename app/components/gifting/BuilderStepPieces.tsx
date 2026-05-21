import {useEffect, useMemo, useState} from 'react';
import {useFetcher} from 'react-router';

import {useGiftBuilder} from './GiftBuilderContext';

import type {
  GiftBuilderProductsResult,
  GiftBuilderProduct,
} from '~/lib/gift-builder/gift-builder.types';
import { formatPrice } from '~/lib/utils';

export function BuilderStepPieces() {
  const {
    state,
    addVariant,
    removeVariant,
    nextStep,
    prevStep,
  } = useGiftBuilder();

  const fetcher =
    useFetcher<GiftBuilderProductsResult>();

  const [search, setSearch] =
    useState('');

  const [debouncedSearch, setDebouncedSearch] =
    useState('');

  useEffect(() => {
    const timer =
      setTimeout(() => {
        setDebouncedSearch(
          search.trim(),
        );
      }, 350);

    return () =>
      clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const url =
      debouncedSearch
        ? `/api/gift-builder/products?search=${encodeURIComponent(
            debouncedSearch,
          )}`
        : '/api/gift-builder/products';

    fetcher.load(url);
  }, [debouncedSearch]);

  const products =
    fetcher.data?.products ??
    [];

  const loading =
    fetcher.state !==
    'idle';

  const selectedSet =
    useMemo(
      () =>
        new Set(
          state.selectedVariantIds,
        ),
      [
        state.selectedVariantIds,
      ],
    );

  function toggleVariant(
    variantId: string,
  ) {
    if (
      selectedSet.has(
        variantId,
      )
    ) {
      removeVariant(
        variantId,
      );
      return;
    }

    addVariant(
      variantId,
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h2
          className="font-serif text-navy-900 font-light mb-3"
          style={{
            fontSize:
              'clamp(1.8rem, 3vw, 3rem)',
          }}
        >
          Choose the pieces
        </h2>

        <p
          className="font-sans text-ink-soft"
          style={{
            fontSize:
              '0.95rem',
          }}
        >
          Select any pieces you’d like included in the gift.
        </p>
      </div>

      {/* Search */}
      <div>
        <input
          type="text"
          value={search}
          onChange={(
            e,
          ) =>
            setSearch(
              e.target.value,
            )
          }
          placeholder="Search jewelry..."
          className="w-full px-5 py-4 rounded-2xl border border-pearl bg-white focus:outline-none focus:border-gold-500"
        />
      </div>

      {/* Loading */}
      {loading && (
        <div className="py-16 text-center">
          <p className="text-ink-muted">
            Loading pieces...
          </p>
        </div>
      )}

      {/* Empty */}
      {!loading &&
        products.length ===
          0 && (
          <div className="py-16 text-center">
            <p className="text-ink-muted">
              No pieces found.
            </p>
          </div>
        )}

      {/* Products */}
      {!loading &&
        products.length >
          0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(
              (
                product,
              ) => (
                <ProductCard
                  key={
                    product.id
                  }
                  product={
                    product
                  }
                  selectedSet={
                    selectedSet
                  }
                  onToggle={
                    toggleVariant
                  }
                />
              ),
            )}
          </div>
        )}

      {/* Footer */}
      <div className="flex justify-between pt-10 border-t border-pearl">
        <button
          onClick={
            prevStep
          }
          className="px-6 py-3 rounded-xl border border-pearl"
        >
          Back
        </button>

        <button
          onClick={
            nextStep
          }
          disabled={
            state
              .selectedVariantIds
              .length ===
            0
          }
          className="px-8 py-3 rounded-xl bg-navy-900 text-white disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  selectedSet,
  onToggle,
}: {
  product: GiftBuilderProduct;
  selectedSet: Set<string>;
  onToggle: (
    variantId: string,
  ) => void;
}) {
  const singleVariant =
    product.variants
      .length === 1;

  return (
    <div className="border border-pearl rounded-2xl overflow-hidden bg-white">
      {product
        .featuredImage
        ?.url && (
        <img
          src={
            product
              .featuredImage
              .url
          }
          alt={
            product.title
          }
          className="w-full aspect-[4/5] object-cover"
        />
      )}

      <div className="p-5">
        <h3 className="font-serif text-navy-900 text-lg">
          {product.title}
        </h3>

        <p className="text-sm text-ink-muted mt-1">
          {formatPrice(
            Number(
              product
                .minPrice
                .amount,
            ),
          )}
        </p>

        <div className="mt-5 space-y-2">
          {product.variants.map(
            (
              variant,
            ) => {
              const selected =
                selectedSet.has(
                  variant.id,
                );

              return (
                <button
                  key={
                    variant.id
                  }
                  disabled={
                    !variant.availableForSale
                  }
                  onClick={() =>
                    onToggle(
                      variant.id,
                    )
                  }
                  className={`w-full px-4 py-3 rounded-xl border text-left transition ${
                    selected
                      ? 'border-gold-500 bg-gold-50'
                      : 'border-pearl'
                  }`}
                >
                  <div className="flex justify-between">
                    <span>
                      {
                        variant.title
                      }
                    </span>

                    {!variant.availableForSale && (
                      <span className="text-xs text-red-500">
                        Sold out
                      </span>
                    )}
                  </div>
                </button>
              );
            },
          )}
        </div>
      </div>
    </div>
  );
}