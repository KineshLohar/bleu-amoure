/**
 * BUILDER PRODUCT CARD — Bleu Amoure
 *
 * Dynamic Shopify product card.
 * Variant-based selection.
 * Premium luxury UI preserved.
 */

import {useMemo, useState} from 'react';
import {cn, formatPrice} from '~/lib/utils';

import type {
  GiftBuilderProduct,
} from '~/lib/gift-builder/gift-builder.types';

interface BuilderProductCardProps {
  product: GiftBuilderProduct;
  index?: number;
  selectedSet: Set<string>;
  onToggleVariant: (variantId: string) => void;
}

export function BuilderProductCard({
  product,
  index = 0,
  selectedSet,
  onToggleVariant,
}: BuilderProductCardProps) {
  const [activeVariantId, setActiveVariantId] =
    useState(
      product.variants[0]?.id ??
        '',
    );

  const activeVariant =
    useMemo(
      () =>
        product.variants.find(
          (
            variant,
          ) =>
            variant.id ===
            activeVariantId,
        ) ??
        product.variants[0],
      [
        product.variants,
        activeVariantId,
      ],
    );

  const isSelected =
    activeVariant
      ? selectedSet.has(
          activeVariant.id,
        )
      : false;

  const isSoldOut =
    !activeVariant
      ?.availableForSale;

  const handleClick =
    () => {
      if (
        !activeVariant ||
        isSoldOut
      ) {
        return;
      }

      onToggleVariant(
        activeVariant.id,
      );
    };

  return (
    <article
      className={cn(
        'group relative',
        isSoldOut &&
          'opacity-60',
      )}
      style={{
        animation:
          'builderCardEnter 0.5s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay:
          `${index * 50}ms`,
      }}
    >
      {/* Card click area */}
      <button
        type="button"
        onClick={
          handleClick
        }
        disabled={
          isSoldOut
        }
        className="w-full text-left"
      >
        {/* Image */}
        <div
          className={cn(
            'relative overflow-hidden rounded-xl mb-3 transition-all duration-300',
            isSelected
              ? 'ring-2 ring-navy-900 ring-offset-2'
              : 'ring-2 ring-transparent ring-offset-2',
          )}
          style={{
            aspectRatio:
              '3/4',
          }}
        >
          <img
            src={
              product
                .featuredImage
                ?.url ??
              '/images/placeholder.jpg'
            }
            alt={
              product.title
            }
            loading="lazy"
            className={cn(
              'w-full h-full object-cover transition-transform duration-500',
              !isSoldOut &&
                'group-hover:scale-[1.04]',
            )}
            style={{
              transitionTimingFunction:
                'cubic-bezier(0.16,1,0.3,1)',
            }}
          />

          {/* Overlay */}
          <div
            className={cn(
              'absolute inset-0 transition-opacity duration-300',
              isSelected
                ? 'bg-navy-900/25'
                : 'bg-navy-900/0 group-hover:bg-navy-900/8',
            )}
          />

          {/* Selected check */}
          <div
            className={cn(
              'absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300',
              isSelected
                ? 'bg-gold-500 scale-100 opacity-100'
                : 'bg-white/80 backdrop-blur-sm scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-60',
            )}
          >
            <svg
              width="12"
              height="10"
              viewBox="0 0 12 10"
              fill="none"
            >
              <path
                d="M1 5L4.5 8.5L11 1.5"
                stroke={
                  isSelected
                    ? '#0A1628'
                    : '#4A4A4A'
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Sold out */}
          {isSoldOut && (
            <div className="absolute inset-0 bg-ivory/60 flex items-center justify-center">
              <span
                className="font-sans text-ink-muted bg-white/90 px-3 py-1.5 rounded-full border border-pearl"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.1em',
                  textTransform:
                    'uppercase',
                }}
              >
                Sold Out
              </span>
            </div>
          )}

          {/* Gold underline */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
            <div
              className={cn(
                'h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-400',
                isSelected ||
                  !isSoldOut
                  ? 'translate-x-0'
                  : '-translate-x-full',
              )}
              style={{
                transitionTimingFunction:
                  'cubic-bezier(0.16,1,0.3,1)',
              }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="px-0.5">
          <h3
            className={cn(
              'font-sans font-medium leading-snug mb-1 transition-colors duration-200',
              isSelected
                ? 'text-navy-900'
                : 'text-navy-900 group-hover:text-gold-800',
            )}
            style={{
              fontSize:
                '0.8125rem',
              lineHeight:
                1.35,
            }}
          >
            {product.title}
          </h3>

          <div className="flex items-center justify-between">
            <span
              className="font-sans text-ink-muted"
              style={{
                fontSize:
                  '0.775rem',
                letterSpacing:
                  '0.04em',
                textTransform:
                  'capitalize',
              }}
            >
              {
                product.productType
              }
            </span>

            {activeVariant && (
              <span
                className={cn(
                  'font-sans font-medium transition-colors',
                  isSelected
                    ? 'text-gold-700'
                    : 'text-navy-900',
                )}
                style={{
                  fontSize:
                    '0.875rem',
                }}
              >
                {formatPrice(
                  activeVariant
                    .price
                    .amount,
                )}
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Variant selector */}
      {product.variants
        .length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {product.variants.map(
            (
              variant,
            ) => {
              const selected =
                activeVariantId ===
                variant.id;

              return (
                <button
                  key={
                    variant.id
                  }
                  type="button"
                  onClick={() =>
                    setActiveVariantId(
                      variant.id,
                    )
                  }
                  disabled={
                    !variant.availableForSale
                  }
                  className={cn(
                    'px-2.5 py-1 rounded-full border transition-all duration-200 font-sans',
                    selected
                      ? 'bg-navy-900 text-ivory border-navy-900'
                      : 'border-pearl text-ink-soft hover:border-navy-900/30',
                    !variant.availableForSale &&
                      'opacity-40 cursor-not-allowed',
                  )}
                  style={{
                    fontSize:
                      '0.6rem',
                  }}
                >
                  {
                    variant.title
                  }
                </button>
              );
            },
          )}
        </div>
      )}

      <style>{`
        @keyframes builderCardEnter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </article>
  );
}