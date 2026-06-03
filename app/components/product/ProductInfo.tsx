/**
 * PRODUCT INFO — Bleu Amoure
 */

import { Heart, Trash2 } from 'lucide-react';
import { useEffect } from 'react';
import {
  Link,
  useFetcher,
  useLocation,
  useNavigate
} from 'react-router';


import type {
  ProductDetailModel,
  ProductOptionModel,
} from '~/lib/product/detail/product.detail.types';
import { formatPrice } from '~/lib/utils';
import { useCart } from '../cart/CartContext';
import { CartForm } from '@shopify/hydrogen';
import { useWishlist } from '../wishlist/WishlistContext';

interface ProductInfoProps {
  product: ProductDetailModel;
}

function buildVariantUrl(
  pathname: string,
  currentSearch: string,
  optionName: string,
  optionValue: string,
) {
  const params =
    new URLSearchParams(
      currentSearch,
    );

  params.set(
    optionName,
    optionValue,
  );

  return `${pathname}?${params.toString()}`;
}

function isOptionCombinationValid(
  product: ProductDetailModel,
  optionName: string,
  optionValue: string,
) {
  const selectedVariant =
    product.selectedVariant;

  return product.variants.some(
    (variant) => {
      const variantOption =
        variant.selectedOptions.find(
          (option) =>
            option.name ===
            optionName,
        );

      if (
        !variantOption ||
        variantOption.value !==
        optionValue
      ) {
        return false;
      }

      if (
        !selectedVariant
      ) {
        return true;
      }

      return selectedVariant.selectedOptions.every(
        (
          selected,
        ) => {
          if (
            selected.name ===
            optionName
          ) {
            return true;
          }

          return variant.selectedOptions.some(
            (option) =>
              option.name ===
              selected.name &&
              option.value ===
              selected.value,
          );
        },
      );
    },
  );
}

function isOptionCombinationAvailable(
  product: ProductDetailModel,
  optionName: string,
  optionValue: string,
) {
  const selectedVariant =
    product.selectedVariant;

  return product.variants.some(
    (variant) => {
      if (
        !variant.availableForSale
      ) {
        return false;
      }

      const variantOption =
        variant.selectedOptions.find(
          (option) =>
            option.name ===
            optionName,
        );

      if (
        !variantOption ||
        variantOption.value !==
        optionValue
      ) {
        return false;
      }

      if (
        !selectedVariant
      ) {
        return true;
      }

      return selectedVariant.selectedOptions.every(
        (
          selected,
        ) => {
          if (
            selected.name ===
            optionName
          ) {
            return true;
          }

          return variant.selectedOptions.some(
            (option) =>
              option.name ===
              selected.name &&
              option.value ===
              selected.value,
          );
        },
      );
    },
  );
}

function OptionSelector({
  option,
  product,
}: {
  option: ProductOptionModel;
  product: ProductDetailModel;
}) {
  const location =
    useLocation();

  const selectedVariant =
    product.selectedVariant;

  const selectedValue =
    selectedVariant
      ?.selectedOptions.find(
        (selected) =>
          selected.name ===
          option.name,
      )?.value;

  return (
    <div>
      <div
        className="font-sans text-ink-soft mb-3"
        style={{
          fontSize:
            '0.72rem',
          letterSpacing:
            '0.1em',
          textTransform:
            'uppercase',
        }}
      >
        {option.name}
      </div>

      <div className="flex flex-wrap gap-2">
        {option.values.map(
          (value) => {
            const active =
              selectedValue ===
              value;

            const valid =
              isOptionCombinationValid(
                product,
                option.name,
                value,
              );

            const available =
              isOptionCombinationAvailable(
                product,
                option.name,
                value,
              );

            if (!valid) {
              return (
                <span
                  key={value}
                  className="px-4 py-2 rounded-full border border-black/5 opacity-25 cursor-not-allowed"
                  style={{
                    fontSize:
                      '0.8rem',
                  }}
                >
                  {value}
                </span>
              );
            }

            return (
              <Link
                key={value}
                to={buildVariantUrl(
                  location.pathname,
                  location.search,
                  option.name,
                  value,
                )}
                preventScrollReset
                prefetch="intent"
                className={[
                  'px-4 py-2 rounded-full border transition-all duration-200',
                  active
                    ? 'border-navy-900 bg-navy-900 text-ivory'
                    : available
                      ? 'border-black/20 hover:border-black/55 text-navy-900'
                      : 'border-black/40 text-ink opacity-70',
                ].join(
                  ' ',
                )}
                style={{
                  fontSize:
                    '0.8rem',
                }}
              >
                {value}
              </Link>
            );
          },
        )}
      </div>
    </div>
  );
}

function StockStatus({
  quantity,
  available,
}: {
  quantity:
  number | null;
  available: boolean;
}) {
  if (!available) {
    return (
      <span className="text-red-600">
        Out of Stock
      </span>
    );
  }

  if (
    quantity !==
    null &&
    quantity <= 3
  ) {
    return (
      <span className="text-gold-700">
        Only {quantity} left
      </span>
    );
  }

  return (
    <span className="text-green-700">
      In Stock
    </span>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value:
  string | null;
}) {
  if (!value) {
    return null;
  }

  return (
    <div className="flex justify-between gap-6 py-3 border-b border-black/5">
      <span
        className="font-sans text-ink-muted"
        style={{
          fontSize:
            '0.8rem',
        }}
      >
        {label}
      </span>

      <span
        className="font-sans text-navy-900 text-right"
        style={{
          fontSize:
            '0.8rem',
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function ProductInfo({
  product,
}: ProductInfoProps) {

  const location = useLocation();
  const navigate = useNavigate();
  const fetcher = useFetcher();

  const { cart, setCart } = useCart();
  const {
    toggle,
    contains,
  } = useWishlist();

  const selectedVariant =
    product.selectedVariant;

  const wishlistItem =
    selectedVariant
      ? {
        type:
          'variant' as const,

        variantId:
          selectedVariant.id,
      }
      : null;

  const wishlisted =
    wishlistItem
      ? contains(
        wishlistItem,
      )
      : false;

  const variant =
    product.selectedVariant;

  const existingLine =
    cart?.lines.nodes.find(
      (line) =>
        line.merchandise.id ===
        selectedVariant?.id,
    ) ?? null;

  const existingQty =
    existingLine?.quantity ?? 0;

  useEffect(() => {
    if (!variant) {
      return;
    }

    const params =
      new URLSearchParams(
        location.search,
      );

    let missing = false;

    for (const option of variant.selectedOptions) {
      if (
        !params.has(
          option.name,
        )
      ) {
        params.set(
          option.name,
          option.value,
        );

        missing = true;
      }
    }

    if (missing) {
      navigate(
        `${location.pathname}?${params.toString()}`,
        {
          replace: true,
          preventScrollReset: true,
        },
      );
    }
  }, [
    variant,
    location.pathname,
    location.search,
    navigate,
  ]);

  useEffect(() => {
    if (fetcher.data?.cart) {
      setCart(fetcher.data.cart);
      // console.log("FETCHER CART", fetcher.data);

    }
  }, [fetcher.data, setCart]);

  function handleWishlist() {

    if (
      !wishlistItem
    ) {
      return;
    }

    toggle(
      wishlistItem,
    );
  }

  function submitCartAction(
    action: string,
    inputs: unknown,
  ) {
    const formData =
      new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action,
        inputs,
      }),
    );

    fetcher.submit(formData, {
      method: 'post',
      action: '/cart',
    });
  }

  function addToCart() {
    if (!selectedVariant?.id) {
      return;
    }

    submitCartAction(
      CartForm.ACTIONS.LinesAdd,
      {
        lines: [
          {
            merchandiseId:
              selectedVariant.id,
            quantity: 1,
          },
        ],
      },
    );
  }

  function increaseQty() {
    if (!existingLine) {
      return;
    }

    submitCartAction(
      CartForm.ACTIONS.LinesUpdate,
      {
        lines: [
          {
            id: existingLine.id,
            quantity:
              existingQty + 1,
          },
        ],
      },
    );
  }

  function decreaseQty() {
    if (!existingLine) {
      return;
    }

    if (existingQty <= 1) {
      removeLine();
      return;
    }

    submitCartAction(
      CartForm.ACTIONS.LinesUpdate,
      {
        lines: [
          {
            id: existingLine.id,
            quantity:
              existingQty - 1,
          },
        ],
      },
    );
  }

  function removeLine() {
    if (!existingLine) {
      return;
    }

    submitCartAction(
      CartForm.ACTIONS.LinesRemove,
      {
        lineIds: [
          existingLine.id,
        ],
      },
    );
  }

  const price =
    variant?.price ??
    null;

  const compareAt =
    variant
      ?.compareAtPrice ??
    null;

  const onSale =
    !!(
      compareAt &&
      Number(
        compareAt.amount,
      ) >
      Number(
        price?.amount ??
        0,
      )
    );

  const hasVariants =
    product.options.length >
    0;



  return (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <p
          className="font-sans text-gold-700 mb-4"
          style={{
            fontSize:
              '0.7rem',
            letterSpacing:
              '0.14em',
            textTransform:
              'uppercase',
          }}
        >
          {product.productType}
        </p>

        <h1
          className="font-serif text-navy-900 font-light leading-tight"
          style={{
            fontSize:
              'clamp(2rem, 4vw, 3.5rem)',
          }}
        >
          {product.title}
        </h1>

        {product.vendor ? (
          <p
            className="mt-2 font-sans text-ink-muted"
            style={{
              fontSize:
                '0.82rem',
            }}
          >
            by{' '}
            {
              product.vendor
            }
          </p>
        ) : null}
      </div>

      {/* Price */}
      <div>
        <div className="flex items-end gap-3 flex-wrap">
          <span
            className="font-serif text-navy-900"
            style={{
              fontSize:
                '2rem',
            }}
          >
            {price
              ? formatPrice(
                price.amount,
                price.currencyCode,
              )
              : '—'}
          </span>

          {onSale && (
            <span
              className="font-sans text-ink-muted line-through"
              style={{
                fontSize:
                  '1rem',
              }}
            >
              {formatPrice(
                compareAt!.amount,
                compareAt!.currencyCode,
              )}
            </span>
          )}
        </div>

        {variant ? (
          <div
            className="mt-3 font-sans"
            style={{
              fontSize:
                '0.82rem',
            }}
          >
            <StockStatus
              quantity={
                variant.quantityAvailable
              }
              available={
                variant.availableForSale
              }
            />
          </div>
        ) : null}
      </div>

      {/* Variant selectors */}
      {hasVariants && (
        <div className="space-y-6">
          {product.options.map(
            (option) => (
              <OptionSelector
                key={
                  option.name
                }
                option={
                  option
                }
                product={
                  product
                }
              />
            ),
          )}
        </div>
      )}

      <div className="space-y-4">
        {!existingLine ? (
          <button
            type="button"
            onClick={addToCart}
            disabled={
              !variant?.availableForSale ||
              fetcher.state !== 'idle'
            }
            className="w-full py-4 rounded-full bg-navy-900 text-ivory disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            style={{
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {fetcher.state !== 'idle'
              ? 'Adding...'
              : 'Add to Bag'}
          </button>
        ) : (
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={decreaseQty}
              disabled={
                fetcher.state !== 'idle'
              }
              className="w-12 h-12 rounded-full border border-black/10 hover:border-black/20 transition-all disabled:opacity-40"
            >
              −
            </button>

            <span
              className="min-w-[40px] text-center font-sans text-navy-900"
              style={{
                fontSize: '1rem',
              }}
            >
              {existingQty}
            </span>

            <button
              type="button"
              onClick={increaseQty}
              disabled={
                fetcher.state !== 'idle'
              }
              className="w-12 h-12 rounded-full border border-black/10 hover:border-black/20 transition-all disabled:opacity-40"
            >
              +
            </button>

            <button
              type="button"
              onClick={removeLine}
              disabled={
                fetcher.state !== 'idle'
              }
              className="w-12 h-12 rounded-full border border-red-200 text-red-500 hover:bg-red-50 transition-all disabled:opacity-40"
            >
              <Trash2
                size={18}
                className="mx-auto"
              />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={
            handleWishlist
          }
          disabled={
            !wishlistItem
          }
          className={[
            'w-full py-4 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center gap-3',

            wishlisted
              ? 'border-gold-500 bg-gold-500/5 text-gold-700'
              : 'border-black/10 hover:border-black/20 text-navy-900',
          ].join(
            ' ',
          )}
          style={{
            fontSize:
              '0.82rem',

            letterSpacing:
              '0.08em',

            textTransform:
              'uppercase',
          }}
        >
          <Heart
            size={16}
            fill={
              wishlisted
                ? 'currentColor'
                : 'none'
            }
          />

          {wishlisted
            ? 'Saved to Your Collection'
            : 'Save to Your Collection'}
        </button>
      </div>

      <div>
        <h3
          className="font-serif text-navy-900 mb-4"
          style={{
            fontSize:
              '1.2rem',
          }}
        >
          Description
        </h3>

        <div
          className="prose prose-sm max-w-none text-ink-muted"
          dangerouslySetInnerHTML={{
            __html:
              product.descriptionHtml,
          }}
        />
      </div>

      {/* Details */}
      <div>
        <h3
          className="font-serif text-navy-900 mb-4"
          style={{
            fontSize:
              '1.2rem',
          }}
        >
          Details
        </h3>

        <div>
          <DetailRow
            label="Materials"
            value={
              product
                .metafields
                .materials
            }
          />

          <DetailRow
            label="Occasion"
            value={
              product
                .metafields
                .occasion
            }
          />

          <DetailRow
            label="Dimensions"
            value={
              product
                .metafields
                .dimensions
            }
          />

          <DetailRow
            label="Weight"
            value={
              product
                .metafields
                .weight
            }
          />

          <DetailRow
            label="Care"
            value={
              product
                .metafields
                .careInstructions
            }
          />
        </div>
      </div>

      {/* Story */}
      {product.metafields
        .story ? (
        <div>
          <h3
            className="font-serif text-navy-900 mb-4"
            style={{
              fontSize:
                '1.2rem',
            }}
          >
            Craft Story
          </h3>

          <p className="text-ink-muted leading-relaxed">
            {
              product
                .metafields
                .story
            }
          </p>
        </div>
      ) : null}
    </div>
  );
}


// /**
//  * PRODUCT INFO — Bleu Amoure
//  * Right-side panel: price, variants, add to cart, details accordion
//  * Philosophy: the product speaks. We don't push.
//  */

// import {useState} from 'react';
// import {Link} from 'react-router';
// import {Heart, Share2, ChevronDown, Package, RefreshCcw, Gem} from 'lucide-react';
// import {cn, formatPrice} from '~/lib/utils';
// import type {ProductDetail} from '~/data/mock-product-detail';

// interface ProductInfoProps {
//   product: ProductDetail;
// }

// // ── Accordion section ─────────────────────────────────────────────────────────

// function AccordionItem({
//   title,
//   defaultOpen = false,
//   children,
// }: {
//   title: string;
//   defaultOpen?: boolean;
//   children: React.ReactNode;
// }) {
//   const [open, setOpen] = useState(defaultOpen);

//   return (
//     <div className="border-b border-pearl">
//       <button
//         onClick={() => setOpen((v) => !v)}
//         className="w-full flex items-center justify-between py-4 group text-left"
//       >
//         <span
//           className="font-sans font-medium text-navy-900 group-hover:text-gold-700 transition-colors"
//           style={{fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
//         >
//           {title}
//         </span>
//         <ChevronDown
//           size={15}
//           className={cn('text-ink-muted transition-transform duration-300 flex-shrink-0', open && 'rotate-180')}
//         />
//       </button>

//       <div
//         className={cn('overflow-hidden transition-all', open ? 'max-h-96 pb-5' : 'max-h-0')}
//         style={{transitionDuration: '350ms', transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
//       >
//         {children}
//       </div>
//     </div>
//   );
// }

// // ── Main component ────────────────────────────────────────────────────────────

// export function ProductInfo({product}: ProductInfoProps) {
//   const [selectedVariantId, setSelectedVariantId] = useState(
//     product.variants.nodes[0]?.id ?? '',
//   );
//   const [wishlisted, setWishlisted] = useState(false);
//   const [adding, setAdding] = useState(false);
//   const [added, setAdded] = useState(false);

//   const selectedVariant = product.variants.nodes.find(
//     (v) => v.id === selectedVariantId,
//   ) ?? product.variants.nodes[0];

//   const price = selectedVariant?.price;
//   const compareAt = selectedVariant?.compareAtPrice;
//   const onSale = compareAt && parseFloat(compareAt.amount) > parseFloat(price?.amount ?? '0');
//   const inStock = selectedVariant?.availableForSale ?? false;
//   const lowStock = (selectedVariant?.quantityAvailable ?? 0) <= 3 && inStock;

//   const handleAddToCart = async () => {
//     if (!inStock || adding) return;
//     setAdding(true);
//     // TODO: Replace with actual Shopify cart mutation
//     await new Promise((r) => setTimeout(r, 800));
//     setAdding(false);
//     setAdded(true);
//     setTimeout(() => setAdded(false), 2500);
//   };

//   const handleShare = async () => {
//     if (navigator.share) {
//       await navigator.share({title: product.title, url: window.location.href});
//     } else {
//       await navigator.clipboard.writeText(window.location.href);
//     }
//   };

//   return (
//     <div className="flex flex-col gap-0">

//       {/* ── Breadcrumb collection tags ───────────────────────────── */}
//       <div className="flex items-center gap-2 mb-5 flex-wrap">
//         {product.collections.nodes.map((col) => (
//           <Link
//             key={col.id}
//             to={`/collections/${col.handle}`}
//             className="font-sans text-gold-700 hover:text-gold-600 transition-colors"
//             style={{fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
//           >
//             {col.title}
//           </Link>
//         ))}
//       </div>

//       {/* ── Title ───────────────────────────────────────────────── */}
//       <h1
//         className="font-serif text-navy-900 font-light tracking-tight mb-6"
//         style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
//       >
//         {product.title}
//       </h1>

//       {/* ── Price ───────────────────────────────────────────────── */}
//       <div className="flex items-baseline gap-3 mb-8">
//         <span
//           className="font-sans font-semibold text-navy-900"
//           style={{fontSize: '1.5rem'}}
//         >
//           {price ? formatPrice(price.amount, price.currencyCode) : '—'}
//         </span>
//         {onSale && compareAt && (
//           <span
//             className="font-sans text-ink-muted line-through"
//             style={{fontSize: '1rem'}}
//           >
//             {formatPrice(compareAt.amount, compareAt.currencyCode)}
//           </span>
//         )}
//         {onSale && (
//           <span
//             className="font-sans text-gold-700 bg-gold-500/10 rounded-full px-2.5 py-1"
//             style={{fontSize: '0.7rem', fontWeight: 500}}
//           >
//             On Sale
//           </span>
//         )}
//       </div>

//       {/* ── Variant selector ────────────────────────────────────── */}
//       {product.options.map((option) => (
//         <div key={option.id} className="mb-7">
//           <div className="flex items-center justify-between mb-3">
//             <span
//               className="font-sans font-medium text-navy-900"
//               style={{fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
//             >
//               {option.name}
//             </span>
//             {/* Variant label */}
//             <span className="font-sans text-ink-muted" style={{fontSize: '0.8rem'}}>
//               {selectedVariant?.selectedOptions.find((o) => o.name === option.name)?.value}
//             </span>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {option.values.map((value) => {
//               const variant = product.variants.nodes.find(
//                 (v) => v.selectedOptions.some((o) => o.name === option.name && o.value === value),
//               );
//               const available = variant?.availableForSale ?? false;
//               const isSelected = selectedVariant?.selectedOptions.some(
//                 (o) => o.name === option.name && o.value === value,
//               );

//               return (
//                 <button
//                   key={value}
//                   onClick={() => variant && setSelectedVariantId(variant.id)}
//                   disabled={!available}
//                   className={cn(
//                     'px-4 py-2.5 rounded-xl border font-sans transition-all duration-200 relative',
//                     isSelected
//                       ? 'border-navy-900 bg-navy-900 text-ivory'
//                       : available
//                       ? 'border-pearl hover:border-navy-900/40 text-ink-soft hover:text-navy-900'
//                       : 'border-pearl text-ink-muted/40 cursor-not-allowed',
//                   )}
//                   style={{fontSize: '0.8rem'}}
//                 >
//                   {value}
//                   {/* Sold out strike */}
//                   {!available && (
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <div className="w-full h-px bg-ink-muted/30 rotate-[-8deg]" />
//                     </div>
//                   )}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Low stock warning */}
//           {lowStock && (
//             <p
//               className="mt-2 font-sans text-gold-700"
//               style={{fontSize: '0.75rem'}}
//             >
//               Only {selectedVariant?.quantityAvailable} left
//             </p>
//           )}
//         </div>
//       ))}

//       {/* ── Add to cart + Wishlist ───────────────────────────────── */}
//       <div className="flex gap-3 mb-8">
//         {/* Add to cart */}
//         <button
//           onClick={handleAddToCart}
//           disabled={!inStock || adding}
//           className={cn(
//             'flex-1 py-4 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300',
//             inStock
//               ? added
//                 ? 'bg-green-700 text-ivory'
//                 : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
//               : 'bg-pearl text-ink-muted cursor-not-allowed',
//           )}
//           style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
//         >
//           {adding ? (
//             <div className="flex items-center justify-center gap-2">
//               <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
//               Adding
//             </div>
//           ) : added ? (
//             'Added to Cart ✓'
//           ) : !inStock ? (
//             'Sold Out'
//           ) : (
//             'Add to Cart'
//           )}
//         </button>

//         {/* Wishlist */}
//         <button
//           onClick={() => setWishlisted((v) => !v)}
//           aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
//           className={cn(
//             'w-14 h-14 flex items-center justify-center rounded-xl border transition-all duration-300',
//             wishlisted
//               ? 'bg-gold-500 border-gold-500 text-navy-900'
//               : 'border-pearl hover:border-navy-900/30 text-ink-soft hover:text-navy-900',
//           )}
//         >
//           <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
//         </button>

//         {/* Share */}
//         <button
//           onClick={handleShare}
//           aria-label="Share product"
//           className="w-14 h-14 flex items-center justify-center rounded-xl border border-pearl hover:border-navy-900/30 text-ink-soft hover:text-navy-900 transition-all"
//         >
//           <Share2 size={18} strokeWidth={1.5} />
//         </button>
//       </div>

//       {/* ── Quick trust signals (no TrustBar — just quiet facts) ── */}
//       <div className="flex flex-col gap-3 mb-8 py-5 border-y border-pearl">
//         {[
//           {icon: Package,    text: 'Complimentary gift packaging on every order'},
//           {icon: RefreshCcw, text: '30-day returns. No questions.'},
//           {icon: Gem,        text: `Handcrafted in ${product.metafields.origin ?? 'India'}`},
//         ].map(({icon: Icon, text}) => (
//           <div key={text} className="flex items-center gap-3">
//             <Icon size={15} className="text-gold-600 flex-shrink-0" />
//             <span className="font-sans text-ink-soft" style={{fontSize: '0.8125rem'}}>
//               {text}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* ── Accordions ──────────────────────────────────────────── */}
//       <div>
//         <AccordionItem title="About This Piece" defaultOpen>
//           <p
//             className="font-sans text-ink-soft leading-relaxed"
//             style={{fontSize: '0.875rem', lineHeight: 1.75}}
//           >
//             {product.description}
//           </p>
//         </AccordionItem>

//         <AccordionItem title="Materials">
//           <div className="space-y-3 font-sans" style={{fontSize: '0.875rem'}}>
//             {product.metafields.material && (
//               <div className="flex gap-4">
//                 <span className="text-ink-muted w-24 flex-shrink-0">Material</span>
//                 <span className="text-navy-900">{product.metafields.material}</span>
//               </div>
//             )}
//             {product.metafields.weight && (
//               <div className="flex gap-4">
//                 <span className="text-ink-muted w-24 flex-shrink-0">Weight</span>
//                 <span className="text-navy-900">{product.metafields.weight}</span>
//               </div>
//             )}
//             {product.metafields.origin && (
//               <div className="flex gap-4">
//                 <span className="text-ink-muted w-24 flex-shrink-0">Origin</span>
//                 <span className="text-navy-900">{product.metafields.origin}</span>
//               </div>
//             )}
//             {product.metafields.craftTime && (
//               <div className="flex gap-4">
//                 <span className="text-ink-muted w-24 flex-shrink-0">Craft time</span>
//                 <span className="text-navy-900">{product.metafields.craftTime}</span>
//               </div>
//             )}
//           </div>
//         </AccordionItem>

//         <AccordionItem title="Care">
//           <p
//             className="font-sans text-ink-soft leading-relaxed"
//             style={{fontSize: '0.875rem', lineHeight: 1.75}}
//           >
//             {product.metafields.care ?? 'Store in the pouch provided. Keep away from moisture and chemicals.'}
//           </p>
//         </AccordionItem>

//         <AccordionItem title="Shipping & Returns">
//           <div className="space-y-2.5 font-sans text-ink-soft" style={{fontSize: '0.875rem', lineHeight: 1.7}}>
//             <p>Free shipping on orders above ₹999. Standard delivery 5–7 business days.</p>
//             <p>Expedited delivery available at checkout.</p>
//             <p>Returns accepted within 30 days of delivery — unused, in original packaging.</p>
//           </div>
//         </AccordionItem>
//       </div>
//     </div>
//   );
// }