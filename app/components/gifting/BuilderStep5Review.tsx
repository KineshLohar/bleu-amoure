import {
  useEffect,
  useMemo,
} from 'react';

import {
  Link,
  useFetcher,
} from 'react-router';

import {
  ArrowRight,
  Loader2,
} from 'lucide-react';

import {
  cn,
  formatPrice,
} from '~/lib/utils';

import {
  useGiftBuilder,
} from './GiftBuilderContext';

import type {
  GiftReviewResponse,
} from '~/lib/gift-builder/review/gift-review.types';
import { CartForm } from '@shopify/hydrogen';
import { useCart } from '../cart/CartContext';
import { findMatchingCustomGift } from '~/lib/cart/cart.custom-gift.matcher';
import { classifyCartLines } from '~/lib/cart/cart.classifier';
import { CuratedGiftActions } from '../cart/CuratedGiftActions';

type ReviewApiResponse = {
  success: boolean;
  review?: GiftReviewResponse;
  error?: string;
};

export function BuilderStep5Review() {
  const { state, resetBuilder } = useGiftBuilder();
  const { cart, setCart } = useCart();

  // ── Review fetcher ─────────────────────────────────────────────────────────

  const reviewFetcher =
    useFetcher<ReviewApiResponse>();

  // ── Cart fetcher ───────────────────────────────────────────────────────────

  const cartFetcher =
    useFetcher();


  const reviewPayload =
    useMemo(
      () => ({
        selectedVariantIds:
          state.selectedVariantIds,

        packagingVariantId:
          state
            .selectedPackaging
            ?.variant.id ?? null,

        occasionId:
          state.occasionId,

        recipientName:
          state.recipientName,

        senderName:
          state.senderName,

        message:
          state.message,
      }),
      [state],
    );


  useEffect(() => {
    if (
      !state.selectedVariantIds.length ||
      !state.selectedPackaging
    ) {
      return;
    }

    reviewFetcher.submit(
      reviewPayload,
      {
        method: 'post',
        action:
          '/api/gift-builder/review',
        encType:
          'application/json',
      },
    );
  }, [
    reviewPayload
  ]);

  useEffect(() => {
    if (
      cartFetcher.data?.cart &&
      !cartFetcher.data?.errors
        ?.length
    ) {
      setCart(cartFetcher?.data?.cart)
      resetBuilder();
    }
  }, [
    cartFetcher.data,
    resetBuilder,
  ]);

  const loading =
    reviewFetcher.state !==
    'idle' &&
    !reviewFetcher.data;

  const isAdding =
    cartFetcher.state !==
    'idle';

  const review =
    reviewFetcher.data
      ?.review;

  const classified =
    classifyCartLines(
      cart?.lines?.nodes ??
      [],
    );

  const customBundles =
    classified.filter(
      (
        item,
      ) =>
        item.type ===
        'custom',
    );

  const existingBundle =
    state.selectedPackaging
      ? findMatchingCustomGift({
        bundles:
          customBundles,

        selectedVariantIds:
          state.selectedVariantIds,

        packagingVariantId:
          state
            .selectedPackaging
            .variant.id,

        recipientName:
          state.recipientName,

        senderName:
          state.senderName,

        message:
          state.message,
      })
      : null;

  const error =
    reviewFetcher.data
      ?.error;

  function handleAddGiftToCart() {
    if (
      !state.selectedPackaging
    ) {
      return;
    }

    const formData =
      new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action:
          'ADD_CUSTOM_GIFT',

        inputs: {
          selectedVariantIds:
            state.selectedVariantIds,

          packagingVariantId:
            state
              .selectedPackaging
              .variant.id,

          recipientName:
            state.recipientName,

          senderName:
            state.senderName,

          message:
            state.message,

          occasionId:
            state.occasionId ??
            '',
          editingBundleId:
            state
              .editingBundleId,
        },
      }),
    );

    cartFetcher.submit(
      formData,
      {
        method: 'post',
        action: '/cart',
      },
    );
  }

  if (
    loading &&
    !review
  ) {
    return (
      <div className="py-24 flex flex-col items-center justify-center">
        <Loader2
          className="animate-spin text-gold-600 mb-5"
          size={30}
        />

        <p
          className="font-sans text-ink-soft"
          style={{
            fontSize:
              '0.9rem',
          }}
        >
          Preparing your gift...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <h3
          className="font-serif text-navy-900 font-light mb-4"
          style={{
            fontSize:
              '1.5rem',
          }}
        >
          Something went wrong
        </h3>

        <p
          className="font-sans text-ink-muted"
          style={{
            fontSize:
              '0.9rem',
          }}
        >
          {error}
        </p>
      </div>
    );
  }

  if (!review) {
    return null;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-5">
        <h2
          className="font-serif text-navy-900 font-light tracking-tight mb-3"
          style={{
            fontSize:
              'clamp(1rem, 3vw, 2rem)',
            lineHeight:
              1.1,
          }}
        >
          Review your gift.
        </h2>

        <p
          className="font-sans text-ink-soft"
          style={{
            fontSize:
              '0.85rem',
            lineHeight:
              1.7,
          }}
        >
          A final look before adding this curated moment to cart.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-10">
        {/* LEFT */}
        <div className="space-y-6">
          {/* Products */}
          <section>
            <p
              className="font-sans text-ink-muted mb-5"
              style={{
                fontSize:
                  '0.7rem',
                letterSpacing:
                  '0.14em',
                textTransform:
                  'uppercase',
              }}
            >
              Selected Pieces
            </p>

            <div className="space-y-4">
              {review.variants.map(
                (
                  item,
                ) => (
                  <div
                    key={
                      item.variantId
                    }
                    className="flex gap-4 p-4 rounded-2xl border border-pearl bg-white"
                  >
                    <div className="w-24 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-ivory-dark">
                      {item.image && (
                        <img
                          src={
                            item
                              .image
                              .url
                          }
                          alt={
                            item
                              .productTitle
                          }
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className="font-serif text-navy-900 font-light mb-1"
                        style={{
                          fontSize:
                            '1.1rem',
                        }}
                      >
                        {
                          item.productTitle
                        }
                      </p>

                      <p
                        className="font-sans text-ink-muted mb-3"
                        style={{
                          fontSize:
                            '0.8rem',
                          textTransform:
                            'capitalize',
                        }}
                      >
                        {
                          item.productType
                        }
                      </p>

                      <div className="flex items-center justify-between">
                        <span
                          className="font-sans text-ink-soft"
                          style={{
                            fontSize:
                              '0.85rem',
                          }}
                        >
                          {
                            item.variantTitle
                          }
                        </span>

                        <span
                          className="font-sans font-medium text-navy-900"
                          style={{
                            fontSize:
                              '0.95rem',
                          }}
                        >
                          {formatPrice(
                            item
                              .price
                              .amount,
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </section>

          {/* Packaging */}
          {review.packaging && (
            <section>
              <p
                className="font-sans text-ink-muted mb-5"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.14em',
                  textTransform:
                    'uppercase',
                }}
              >
                Packaging
              </p>

              <div className="rounded-2xl border border-pearl bg-white p-5 flex gap-5">
                {review
                  .packaging
                  .image && (
                    <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={
                          review
                            .packaging
                            .image
                            .url
                        }
                        alt={
                          review
                            .packaging
                            .title
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                <div>
                  <h3
                    className="font-serif text-navy-900 font-light mb-2"
                    style={{
                      fontSize:
                        '1.2rem',
                    }}
                  >
                    {
                      review
                        .packaging
                        .title
                    }
                  </h3>
                  <span
                    className="font-sans font-medium text-gold-700"
                    style={{
                      fontSize:
                        '0.9rem',
                    }}
                  >
                    {formatPrice(
                      review
                        .packaging
                        .price.amount,
                    )}
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* Message */}
          {(review.message ||
            review.senderName ||
            review.recipientName) && (
              <section>
                <p
                  className="font-sans text-ink-muted mb-5"
                  style={{
                    fontSize:
                      '0.7rem',
                    letterSpacing:
                      '0.14em',
                    textTransform:
                      'uppercase',
                  }}
                >
                  Gift Note
                </p>

                <div className="bg-white rounded-2xl border border-pearl p-8">
                  {review.recipientName && (
                    <p
                      className="font-sans text-navy-900 mb-5"
                      style={{
                        fontSize:
                          '0.85rem',
                      }}
                    >
                      To:{' '}
                      <strong>
                        {
                          review
                            .recipientName
                        }
                      </strong>
                    </p>
                  )}

                  {review.message && (
                    <p
                      className="font-serif text-navy-900/70 italic font-light leading-relaxed"
                      style={{
                        fontSize:
                          '1.05rem',
                        lineHeight:
                          1.9,
                      }}
                    >
                      &ldquo;
                      {
                        review.message
                      }
                      &rdquo;
                    </p>
                  )}

                  {review.senderName && (
                    <div className="mt-8 pt-5 border-t border-pearl">
                      <p
                        className="font-sans text-ink-muted"
                        style={{
                          fontSize:
                            '0.8rem',
                        }}
                      >
                        From{' '}
                        {
                          review.senderName
                        }
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}
        </div>

        {/* RIGHT */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-3xl bg-navy-950 text-ivory p-8">
            <h3
              className="font-serif font-light mb-8"
              style={{
                fontSize:
                  '1.75rem',
              }}
            >
              Summary
            </h3>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-ivory/55 font-sans">
                  Pieces
                </span>

                <span className="font-sans">
                  {formatPrice(
                    review
                      .totals
                      .productsSubtotal,
                  )}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-ivory/55 font-sans">
                  Packaging
                </span>

                <span className="font-sans">
                  {formatPrice(
                    review
                      .totals
                      .packagingPrice,
                  )}
                </span>
              </div>

              <div className="pt-5 border-t border-white/10 flex justify-between">
                <span className="font-sans font-medium">
                  Total
                </span>

                <span
                  className="font-serif font-light text-gold-300"
                  style={{
                    fontSize:
                      '1.4rem',
                  }}
                >
                  {formatPrice(
                    review
                      .totals
                      .grandTotal,
                  )}
                </span>
              </div>
            </div>

            {existingBundle ? (

              <CuratedGiftActions
                item={{
                  type:
                    'curated',

                  bundleId:
                    existingBundle
                      .groupId,

                  title:
                    'Custom Gift',

                  image:
                    existingBundle
                      .productLines[0]
                      ?.merchandise
                      .image?.url ??
                    null,

                  note:
                    existingBundle
                      .message,

                  quantity:
                    existingBundle
                      .productLines[0]
                      ?.quantity ?? 1,

                  lines: [
                    ...existingBundle
                      .productLines,

                    ...(existingBundle
                      .packagingLine
                      ? [
                        existingBundle
                          .packagingLine,
                      ]
                      : []),
                  ],
                }}
              />

            ) : (

              <button
                onClick={
                  handleAddGiftToCart
                }
                disabled={
                  isAdding
                }
                className={cn(
                  'w-full py-4 rounded-2xl bg-gold-500 hover:bg-gold-400 text-navy-900 font-sans font-semibold transition-all duration-300 hover:-translate-y-0.5',
                )}
                style={{
                  fontSize:
                    '0.75rem',
                  letterSpacing:
                    '0.14em',
                  textTransform:
                    'uppercase',
                }}
              >
                {isAdding
                  ? 'Adding Gift...'
                  : 'Add Gift To Cart'}
              </button>

            )}

            <Link
              to="/collections/all"
              className="mt-5 flex items-center justify-center gap-2 text-ivory/50 hover:text-gold-300 transition-colors"
            >
              <span
                className="font-sans"
                style={{
                  fontSize:
                    '0.75rem',
                  letterSpacing:
                    '0.1em',
                  textTransform:
                    'uppercase',
                }}
              >
                Continue Browsing
              </span>

              <ArrowRight
                size={14}
              />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

// /**
//  * STEP 5 — REVIEW — Bleu Amoure
//  *
//  * Full summary before adding to cart.
//  * Shows: selected pieces, box style, message preview, price breakdown.
//  * Add to Cart. Edit any step by clicking back.
//  */

// import {Check, Edit2, ShoppingBag} from 'lucide-react';
// import {Link} from 'react-router';
// import {cn} from '~/lib/utils';
// import {formatPrice, getBoxStyle, BOX_STYLES} from '~/data/gift-data';
// import {useGiftBuilder} from './GiftBuilderContext';

// export function BuilderStep5Review() {
//   const {state, totalPrice, addToCart, goToStep} = useGiftBuilder();

//   const boxStyle = getBoxStyle(state.boxStyleId) ?? BOX_STYLES[0];
//   const boxUpgrade = parseFloat(boxStyle.price);

//   return (
//     <div>
//       {/* Step headline */}
//       <div className="mb-10">
//         <p
//           className="font-sans text-gold-600 mb-3"
//           style={{
//             fontSize: '0.625rem',
//             letterSpacing: '0.25em',
//             textTransform: 'uppercase',
//           }}
//         >
//           Step 5 of 5
//         </p>
//         <h2
//           className="font-serif text-navy-900 font-light tracking-tight mb-3"
//           style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
//         >
//           {state.added ? 'Added to your cart.' : 'Review your gift.'}
//         </h2>
//         <p
//           className="font-sans text-ink-soft font-light"
//           style={{fontSize: '0.9375rem', lineHeight: 1.7}}
//         >
//           {state.added
//             ? 'The gift has been added to your cart. Take a moment before checkout.'
//             : 'Everything looks right? Add it to cart and proceed when ready.'}
//         </p>
//       </div>

//       {state.added ? (
//         /* ── Success state ──────────────────────────────────────── */
//         <div className="text-center py-16">
//           <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-6">
//             <Check size={28} className="text-gold-500" strokeWidth={1.5} />
//           </div>
//           <h3
//             className="font-serif text-navy-900 font-light mb-3"
//             style={{fontSize: '2rem'}}
//           >
//             It&rsquo;s in your cart.
//           </h3>
//           <p
//             className="font-sans text-ink-soft mb-10"
//             style={{fontSize: '0.9375rem', lineHeight: 1.7}}
//           >
//             {state.products.length}{' '}
//             {state.products.length === 1 ? 'piece' : 'pieces'} +{' '}
//             {boxStyle.name} box.
//             {state.message && ' Your handwritten message is saved.'}
//           </p>
//           <div className="flex flex-col sm:flex-row gap-3 justify-center">
//             <Link
//               to="/cart"
//               className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-navy-900 hover:bg-navy-800 text-ivory rounded-xl font-sans font-semibold tracking-wider uppercase transition-all hover:-translate-y-0.5"
//               style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
//             >
//               <ShoppingBag size={16} strokeWidth={1.5} />
//               Go to Cart
//             </Link>
//             <Link
//               to="/gifting"
//               className="inline-flex items-center justify-center px-8 py-4 border border-pearl hover:border-navy-900/30 text-ink-soft hover:text-navy-900 rounded-xl font-sans transition-all"
//               style={{fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}
//             >
//               Continue Gifting
//             </Link>
//           </div>
//         </div>
//       ) : (
//         /* ── Review content ─────────────────────────────────────── */
//         <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

//           {/* Left 2 cols — details */}
//           <div className="lg:col-span-2 space-y-8">

//             {/* Selected pieces */}
//             <div>
//               <div className="flex items-center justify-between mb-4">
//                 <p
//                   className="font-sans font-semibold text-navy-900"
//                   style={{
//                     fontSize: '0.7rem',
//                     letterSpacing: '0.16em',
//                     textTransform: 'uppercase',
//                   }}
//                 >
//                   Your Pieces ({state.products.length})
//                 </p>
//                 <button
//                   onClick={() => goToStep(2)}
//                   className="flex items-center gap-1.5 font-sans text-gold-700 hover:text-gold-600 transition-colors"
//                   style={{fontSize: '0.75rem'}}
//                 >
//                   <Edit2 size={12} />
//                   Edit
//                 </button>
//               </div>

//               <div className="space-y-3">
//                 {state.products.map((product) => (
//                   <div
//                     key={product.id}
//                     className="flex items-center gap-4 p-4 rounded-xl bg-ivory-dark border border-pearl"
//                   >
//                     <img
//                       src={product.image}
//                       alt={product.title}
//                       className="w-14 h-16 object-cover rounded-lg flex-shrink-0"
//                     />
//                     <div className="flex-1 min-w-0">
//                       <p
//                         className="font-sans font-medium text-navy-900 truncate"
//                         style={{fontSize: '0.875rem'}}
//                       >
//                         {product.title}
//                       </p>
//                       <p
//                         className="font-sans text-ink-muted capitalize mt-0.5"
//                         style={{fontSize: '0.775rem'}}
//                       >
//                         {product.productType}
//                       </p>
//                     </div>
//                     <span
//                       className="font-sans font-medium text-navy-900 flex-shrink-0"
//                       style={{fontSize: '0.875rem'}}
//                     >
//                       {formatPrice(product.price)}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Packaging */}
//             <div>
//               <div className="flex items-center justify-between mb-4">
//                 <p
//                   className="font-sans font-semibold text-navy-900"
//                   style={{
//                     fontSize: '0.7rem',
//                     letterSpacing: '0.16em',
//                     textTransform: 'uppercase',
//                   }}
//                 >
//                   Packaging
//                 </p>
//                 <button
//                   onClick={() => goToStep(3)}
//                   className="flex items-center gap-1.5 font-sans text-gold-700 hover:text-gold-600 transition-colors"
//                   style={{fontSize: '0.75rem'}}
//                 >
//                   <Edit2 size={12} />
//                   Edit
//                 </button>
//               </div>

//               <div className="flex items-center gap-4 p-4 rounded-xl bg-ivory-dark border border-pearl">
//                 <img
//                   src={boxStyle.image}
//                   alt={boxStyle.name}
//                   className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
//                 />
//                 <div className="flex-1">
//                   <p
//                     className="font-sans font-medium text-navy-900"
//                     style={{fontSize: '0.875rem'}}
//                   >
//                     {boxStyle.name} Box
//                   </p>
//                   <p
//                     className="font-sans text-ink-muted mt-0.5"
//                     style={{fontSize: '0.775rem', lineHeight: 1.5}}
//                   >
//                     {boxStyle.description}
//                   </p>
//                 </div>
//                 <span
//                   className={cn(
//                     'font-sans font-medium flex-shrink-0',
//                     boxUpgrade > 0 ? 'text-gold-700' : 'text-ink-muted',
//                   )}
//                   style={{fontSize: '0.875rem'}}
//                 >
//                   {boxUpgrade > 0 ? `+${formatPrice(String(boxUpgrade))}` : 'Included'}
//                 </span>
//               </div>
//             </div>

//             {/* Message */}
//             <div>
//               <div className="flex items-center justify-between mb-4">
//                 <p
//                   className="font-sans font-semibold text-navy-900"
//                   style={{
//                     fontSize: '0.7rem',
//                     letterSpacing: '0.16em',
//                     textTransform: 'uppercase',
//                   }}
//                 >
//                   Gift Message
//                 </p>
//                 <button
//                   onClick={() => goToStep(4)}
//                   className="flex items-center gap-1.5 font-sans text-gold-700 hover:text-gold-600 transition-colors"
//                   style={{fontSize: '0.75rem'}}
//                 >
//                   <Edit2 size={12} />
//                   Edit
//                 </button>
//               </div>

//               <div className="p-5 rounded-xl bg-white border border-pearl">
//                 {state.message ? (
//                   <>
//                     <p
//                       className="font-serif text-navy-900/65 font-light italic leading-relaxed"
//                       style={{fontSize: '0.9375rem', lineHeight: 1.8}}
//                     >
//                       &ldquo;{state.message}&rdquo;
//                     </p>
//                     <p
//                       className="font-sans text-ink-muted mt-3"
//                       style={{fontSize: '0.75rem'}}
//                     >
//                       Written by hand, placed inside the box.
//                     </p>
//                   </>
//                 ) : (
//                   <p
//                     className="font-sans text-ink-muted italic"
//                     style={{fontSize: '0.875rem'}}
//                   >
//                     No message — the gift speaks for itself.
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Occasion */}
//             <div>
//               <p
//                 className="font-sans font-semibold text-navy-900 mb-3"
//                 style={{
//                   fontSize: '0.7rem',
//                   letterSpacing: '0.16em',
//                   textTransform: 'uppercase',
//                 }}
//               >
//                 Occasion
//               </p>
//               <div className="flex items-center gap-3">
//                 <span
//                   className="px-4 py-2 rounded-full border border-gold-500/30 bg-gold-500/8 font-sans text-gold-700 font-medium capitalize"
//                   style={{fontSize: '0.8125rem'}}
//                 >
//                   {state.occasion?.replace(/-/g, ' ')}
//                 </span>
//                 <button
//                   onClick={() => goToStep(1)}
//                   className="flex items-center gap-1 font-sans text-ink-muted hover:text-gold-700 transition-colors"
//                   style={{fontSize: '0.75rem'}}
//                 >
//                   <Edit2 size={11} />
//                   Change
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Right 1 col — price summary + CTA */}
//           <div className="lg:sticky lg:top-8 lg:self-start">
//             <div className="p-6 rounded-2xl bg-ivory-dark border border-pearl">
//               <p
//                 className="font-sans font-semibold text-navy-900 mb-5"
//                 style={{
//                   fontSize: '0.7rem',
//                   letterSpacing: '0.16em',
//                   textTransform: 'uppercase',
//                 }}
//               >
//                 Price Breakdown
//               </p>

//               {/* Line items */}
//               <div className="space-y-3 mb-5">
//                 {state.products.map((p) => (
//                   <div key={p.id} className="flex justify-between gap-2">
//                     <span
//                       className="font-sans text-ink-soft truncate"
//                       style={{fontSize: '0.8125rem'}}
//                     >
//                       {p.title}
//                     </span>
//                     <span
//                       className="font-sans text-navy-900 flex-shrink-0"
//                       style={{fontSize: '0.8125rem'}}
//                     >
//                       {formatPrice(p.price)}
//                     </span>
//                   </div>
//                 ))}

//                 {boxUpgrade > 0 && (
//                   <div className="flex justify-between gap-2">
//                     <span
//                       className="font-sans text-ink-soft"
//                       style={{fontSize: '0.8125rem'}}
//                     >
//                       {boxStyle.name} Box
//                     </span>
//                     <span
//                       className="font-sans text-gold-700"
//                       style={{fontSize: '0.8125rem'}}
//                     >
//                       +{formatPrice(String(boxUpgrade))}
//                     </span>
//                   </div>
//                 )}
//               </div>

//               {/* Total */}
//               <div className="flex items-center justify-between pt-4 border-t border-pearl mb-6">
//                 <span
//                   className="font-sans font-medium text-navy-900"
//                   style={{fontSize: '0.875rem'}}
//                 >
//                   Total
//                 </span>
//                 <span
//                   className="font-serif text-navy-900 font-light"
//                   style={{fontSize: '1.5rem'}}
//                 >
//                   {formatPrice(String(totalPrice))}
//                 </span>
//               </div>

//               {/* Craft note */}
//               <div className="p-4 rounded-xl bg-white border border-pearl mb-5">
//                 <p
//                   className="font-sans text-ink-soft leading-relaxed"
//                   style={{fontSize: '0.775rem', lineHeight: 1.65}}
//                 >
//                   Every piece is made to order after purchase. Allow{' '}
//                   <span className="text-navy-900 font-medium">7–14 business days</span> for
//                   crafting and delivery.
//                 </p>
//               </div>

//               {/* Add to cart */}
//               <button
//                 onClick={addToCart}
//                 disabled={state.adding || state.products.length === 0}
//                 className={cn(
//                   'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-400',
//                   state.products.length === 0
//                     ? 'bg-pearl text-ink-muted cursor-not-allowed'
//                     : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
//                   state.adding && 'opacity-75',
//                 )}
//                 style={{
//                   fontSize: '0.75rem',
//                   letterSpacing: '0.15em',
//                   transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
//                 }}
//               >
//                 {state.adding ? (
//                   <span className="flex items-center justify-center gap-2">
//                     <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
//                     Adding to Cart
//                   </span>
//                 ) : (
//                   <span className="flex items-center justify-center gap-2">
//                     <ShoppingBag size={16} strokeWidth={1.5} />
//                     Add Gift to Cart
//                   </span>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }