/**
 * STEP 2 — SELECT PIECES — Bleu Amoure
 *
 * Dynamic Shopify-powered product selection.
 * Unlimited selection.
 * Premium UI preserved.
 */

import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {X} from 'lucide-react';
import {useFetcher} from 'react-router';

import {cn, formatPrice} from '~/lib/utils';

import {useGiftBuilder} from './GiftBuilderContext';
import {BuilderProductCard} from './BuilderProductCard';

import type {
  GiftBuilderProduct,
  GiftBuilderProductsResult,
} from '~/lib/gift-builder/gift-builder.types';

export function BuilderStep2Products() {
  const {
    state,
    addVariant,
    removeVariant,
  } = useGiftBuilder();

  const fetcher =
    useFetcher<GiftBuilderProductsResult>();

  const [activeCategory, setActiveCategory] =
    useState('all');

  const [search, setSearch] =
    useState('');

  const [debouncedSearch, setDebouncedSearch] =
    useState('');

  // Search debounce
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

  // Fetch products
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

  // Dynamic categories from productType
  const categories =
    useMemo(() => {
      const map =
        new Map<
          string,
          number
        >();

      products.forEach(
        (
          product,
        ) => {
          const type =
            product.productType?.trim();

          if (!type) {
            return;
          }

          map.set(
            type,
            (map.get(
              type,
            ) ?? 0) + 1,
          );
        },
      );

      return [
        {
          id: 'all',
          label: 'All',
          count:
            products.length,
        },

        ...Array.from(
          map.entries(),
        ).map(
          ([
            type,
            count,
          ]) => ({
            id: type,
            label: type,
            count,
          }),
        ),
      ];
    }, [products]);

  const filtered =
    useMemo(() => {
      if (
        activeCategory ===
        'all'
      ) {
        return products;
      }

      return products.filter(
        (
          product,
        ) =>
          product.productType ===
          activeCategory,
      );
    }, [
      products,
      activeCategory,
    ]);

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

  // Build selected variants for tray
  const selectedVariants =
    useMemo(() => {
      const selected: Array<{
        variantId: string;
        product: GiftBuilderProduct;
        variant: GiftBuilderProduct['variants'][number];
      }> = [];

      products.forEach(
        (
          product,
        ) => {
          product.variants.forEach(
            (
              variant,
            ) => {
              if (
                selectedSet.has(
                  variant.id,
                )
              ) {
                selected.push(
                  {
                    variantId:
                      variant.id,
                    product,
                    variant,
                  },
                );
              }
            },
          );
        },
      );

      return selected;
    }, [
      products,
      selectedSet,
    ]);

  const subtotal =
    selectedVariants.reduce(
      (
        sum,
        item,
      ) =>
        sum +
        Number(
          item.variant
            .price.amount,
        ),
      0,
    );

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        {/* <p
          className="font-sans text-gold-600 mb-2"
          style={{
            fontSize:
              '0.625rem',
            letterSpacing:
              '0.25em',
            textTransform:
              'uppercase',
          }}
        >
          Step 2 of 5
        </p> */}

        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2
              className="font-serif text-navy-900 font-light tracking-tight mb-1"
              style={{
                fontSize:
                  'clamp(1rem, 3vw, 2rem)',
                lineHeight:
                  1.1,
              }}
            >
              Choose your pieces.
            </h2>

            <p
              className="font-sans text-ink-soft font-light"
              style={{
                fontSize:
                  '0.8375rem',
              }}
            >
              Select any pieces
              you'd like
              included in
              this gift.
            </p>
          </div>

          {/* Counter */}
          <div
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-full border',
              selectedVariants.length ===
                0
                ? 'border-pearl text-ink-muted'
                : 'border-navy-900/20 bg-navy-900/3 text-navy-900',
            )}
          >
            <span
              className="font-sans"
              style={{
                fontSize:
                  '0.7rem',
              }}
            >
              {selectedVariants.length ===
              0
                ? 'No pieces selected'
                : `${selectedVariants.length} selected`}
            </span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-3">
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
          className="w-full px-5 py-2 rounded-md border border-pearl bg-white focus:outline-none focus:border-gold-500"
        />
      </div>

      {/* Categories */}
      {!loading &&
        categories.length >
          0 && (
          <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map(
              (
                cat,
              ) => (
                <button
                  key={
                    cat.id
                  }
                  onClick={() =>
                    setActiveCategory(
                      cat.id,
                    )
                  }
                  className={cn(
                    'flex-shrink-0 px-4 py-2 rounded-full font-sans transition-all duration-200',
                    activeCategory ===
                      cat.id
                      ? 'bg-navy-900 text-ivory'
                      : 'border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
                  )}
                  style={{
                    fontSize:
                      '0.8rem',
                    letterSpacing:
                      '0.04em',
                  }}
                >
                  {cat.label}

                  {cat.id !==
                    'all' && (
                    <span className="ml-1.5 opacity-50">
                      {
                        cat.count
                      }
                    </span>
                  )}
                </button>
              ),
            )}
          </div>
        )}

      {/* Loading */}
      {loading && (
        <div className="py-20 text-center">
          <p
            className="font-sans text-ink-muted"
            style={{
              fontSize:
                '0.9rem',
            }}
          >
            Loading pieces...
          </p>
        </div>
      )}

      {/* Empty */}
      {!loading &&
        filtered.length ===
          0 && (
          <div className="py-20 text-center">
            <p
              className="font-sans text-ink-muted"
              style={{
                fontSize:
                  '0.9rem',
              }}
            >
              No pieces found.
            </p>
          </div>
        )}

      {/* Product Grid */}
      {!loading &&
        filtered.length >
          0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
            {filtered.map(
              (
                product,
                i,
              ) => (
                <BuilderProductCard
                  key={
                    product.id
                  }
                  product={
                    product
                  }
                  index={
                    i
                  }
                  selectedSet={
                    selectedSet
                  }
                  onToggleVariant={
                    toggleVariant
                  }
                />
              ),
            )}
          </div>
        )}

      {/* Selected Tray */}
      {selectedVariants.length >
        0 && (
        <div className="border-t border-pearl pt-6">
          <p
            className="font-sans text-navy-900 font-medium mb-4"
            style={{
              fontSize:
                '0.7rem',
              letterSpacing:
                '0.16em',
              textTransform:
                'uppercase',
            }}
          >
            Your Selection
          </p>

          <div className="space-y-2.5 mb-5">
            {selectedVariants.map(
              (
                item,
              ) => (
                <div
                  key={
                    item.variantId
                  }
                  className="flex items-center justify-between gap-4 py-2.5 px-4 rounded-xl bg-ivory-dark"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.product
                      .featuredImage
                      ?.url && (
                      <img
                        src={
                          item
                            .product
                            .featuredImage
                            .url
                        }
                        alt={
                          item
                            .product
                            .title
                        }
                        className="w-10 h-12 object-cover rounded-lg flex-shrink-0"
                      />
                    )}

                    <div className="min-w-0">
                      <p
                        className="font-sans text-navy-900 font-medium truncate"
                        style={{
                          fontSize:
                            '0.8125rem',
                        }}
                      >
                        {
                          item
                            .product
                            .title
                        }
                      </p>

                      <p
                        className="font-sans text-ink-muted"
                        style={{
                          fontSize:
                            '0.75rem',
                        }}
                      >
                        {
                          item
                            .variant
                            .title
                        }
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span
                      className="font-sans font-medium text-navy-900"
                      style={{
                        fontSize:
                          '0.875rem',
                      }}
                    >
                      {formatPrice(
                        item
                          .variant
                          .price
                          .amount,
                      )}
                    </span>

                    <button
                      onClick={() =>
                        removeVariant(
                          item.variantId,
                        )
                      }
                      aria-label={`Remove ${item.product.title}`}
                      className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-navy-900/8 text-ink-muted hover:text-navy-900 transition-colors"
                    >
                      <X
                        size={
                          14
                        }
                      />
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>

          {/* Subtotal */}
          <div className="flex items-center justify-between px-1">
            <span
              className="font-sans text-ink-soft"
              style={{
                fontSize:
                  '0.875rem',
              }}
            >
              Pieces subtotal
            </span>

            <span
              className="font-serif text-navy-900 font-light"
              style={{
                fontSize:
                  '1.25rem',
              }}
            >
              {formatPrice(
                String(
                  subtotal,
                ),
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// /**
//  * STEP 2 — SELECT PIECES — Bleu Amoure
//  *
//  * Category filter pills at top.
//  * BuilderProductCard grid below.
//  * Selected tray at bottom showing chosen items + running total.
//  * Max 5 items. Counter shows remaining.
//  */

// import {useState, useMemo} from 'react';
// import {cn} from '~/lib/utils';
// import {
//   BUILDER_PRODUCTS,
//   BUILDER_CATEGORIES,
//   formatPrice,
//   BUILDER_MAX_ITEMS,
// } from '~/data/gift-data';
// import {useGiftBuilder} from './GiftBuilderContext';
// import {BuilderProductCard} from './BuilderProductCard';
// import {X} from 'lucide-react';

// export function BuilderStep2Products() {
//   const {state, toggleProduct} = useGiftBuilder();
//   const [activeCategory, setActiveCategory] = useState('all');

//   // Filter products by category
//   const filtered = useMemo(
//     () =>
//       activeCategory === 'all'
//         ? BUILDER_PRODUCTS
//         : BUILDER_PRODUCTS.filter((p) => p.productType === activeCategory),
//     [activeCategory],
//   );

//   const remaining = BUILDER_MAX_ITEMS - state.products.length;
//   const subtotal = state.products.reduce(
//     (sum, p) => sum + parseFloat(p.price),
//     0,
//   );

//   return (
//     <div>
//       {/* Step headline */}
//       <div className="mb-8">
//         <p
//           className="font-sans text-gold-600 mb-3"
//           style={{
//             fontSize: '0.625rem',
//             letterSpacing: '0.25em',
//             textTransform: 'uppercase',
//           }}
//         >
//           Step 2 of 5
//         </p>
//         <div className="flex items-end justify-between gap-4 flex-wrap">
//           <div>
//             <h2
//               className="font-serif text-navy-900 font-light tracking-tight mb-2"
//               style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
//             >
//               Choose your pieces.
//             </h2>
//             <p
//               className="font-sans text-ink-soft font-light"
//               style={{fontSize: '0.9375rem'}}
//             >
//               Select up to{' '}
//               <span className="text-navy-900 font-medium">{BUILDER_MAX_ITEMS}</span>{' '}
//               pieces for this gift.
//             </p>
//           </div>

//           {/* Counter */}
//           <div
//             className={cn(
//               'flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all',
//               state.products.length === 0
//                 ? 'border-pearl text-ink-muted'
//                 : state.products.length >= BUILDER_MAX_ITEMS
//                 ? 'border-gold-500/50 bg-gold-500/8 text-gold-700'
//                 : 'border-navy-900/20 bg-navy-900/3 text-navy-900',
//             )}
//           >
//             <span className="font-sans" style={{fontSize: '0.8rem'}}>
//               {state.products.length === 0
//                 ? 'No pieces selected'
//                 : state.products.length >= BUILDER_MAX_ITEMS
//                 ? 'Maximum reached'
//                 : `${state.products.length} selected — ${remaining} remaining`}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Category filter pills */}
//       <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
//         {BUILDER_CATEGORIES.map((cat) => (
//           <button
//             key={cat.id}
//             onClick={() => setActiveCategory(cat.id)}
//             className={cn(
//               'flex-shrink-0 px-4 py-2 rounded-full font-sans transition-all duration-200',
//               activeCategory === cat.id
//                 ? 'bg-navy-900 text-ivory'
//                 : 'border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
//             )}
//             style={{fontSize: '0.8rem', letterSpacing: '0.04em'}}
//           >
//             {cat.label}
//             {cat.id !== 'all' && (
//               <span className="ml-1.5 text-inherit opacity-50">
//                 {BUILDER_PRODUCTS.filter((p) => p.productType === cat.id).length}
//               </span>
//             )}
//           </button>
//         ))}
//       </div>

//       {/* Product grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mb-8">
//         {filtered.map((product, i) => (
//           <BuilderProductCard key={product.id} product={product} index={i} />
//         ))}
//       </div>

//       {/* Selected tray — only when items selected */}
//       {state.products.length > 0 && (
//         <div className="border-t border-pearl pt-6">
//           <p
//             className="font-sans text-navy-900 font-medium mb-4"
//             style={{
//               fontSize: '0.7rem',
//               letterSpacing: '0.16em',
//               textTransform: 'uppercase',
//             }}
//           >
//             Your Selection
//           </p>

//           <div className="space-y-2.5 mb-5">
//             {state.products.map((product) => (
//               <div
//                 key={product.id}
//                 className="flex items-center justify-between gap-4 py-2.5 px-4 rounded-xl bg-ivory-dark"
//               >
//                 <div className="flex items-center gap-3 min-w-0">
//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     className="w-10 h-12 object-cover rounded-lg flex-shrink-0"
//                   />
//                   <div className="min-w-0">
//                     <p
//                       className="font-sans text-navy-900 font-medium truncate"
//                       style={{fontSize: '0.8125rem'}}
//                     >
//                       {product.title}
//                     </p>
//                     <p
//                       className="font-sans text-ink-muted capitalize"
//                       style={{fontSize: '0.75rem'}}
//                     >
//                       {product.productType}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4 flex-shrink-0">
//                   <span
//                     className="font-sans font-medium text-navy-900"
//                     style={{fontSize: '0.875rem'}}
//                   >
//                     {formatPrice(product.price)}
//                   </span>
//                   <button
//                     onClick={() => toggleProduct(product)}
//                     aria-label={`Remove ${product.title}`}
//                     className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-navy-900/8 text-ink-muted hover:text-navy-900 transition-colors"
//                   >
//                     <X size={14} />
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Subtotal */}
//           <div className="flex items-center justify-between px-1">
//             <span
//               className="font-sans text-ink-soft"
//               style={{fontSize: '0.875rem'}}
//             >
//               Pieces subtotal
//             </span>
//             <span
//               className="font-serif text-navy-900 font-light"
//               style={{fontSize: '1.25rem'}}
//             >
//               {formatPrice(String(subtotal))}
//             </span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }