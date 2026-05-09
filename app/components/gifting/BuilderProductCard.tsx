/**
 * BUILDER PRODUCT CARD — Bleu Amoure
 *
 * Product card used inside the custom gift builder (Step 2).
 * Selected state: navy ring + gold check mark.
 * Hover: subtle scale + gold underline.
 * Shows price. Sold out state visually distinct.
 *
 * Never shows "Add to Cart" — the builder handles cart.
 * Just: select or deselect.
 */

import {cn} from '~/lib/utils';
import {formatPrice, type GiftProduct} from '~/data/gift-data';
import {useGiftBuilder} from './GiftBuilderContext';

interface BuilderProductCardProps {
  product: GiftProduct;
  index?: number;
}

export function BuilderProductCard({
  product,
  index = 0,
}: BuilderProductCardProps) {
  const {state, toggleProduct} = useGiftBuilder();

  const isSelected = state.products.some((p) => p.id === product.id);
  const isFull     =
    state.products.length >= 5 && !isSelected;

  const handleClick = () => {
    if (!product.availableForSale || isFull) return;
    toggleProduct(product);
  };

  return (
    <article
      className={cn(
        'group relative cursor-pointer',
        !product.availableForSale && 'opacity-50 cursor-not-allowed',
        isFull && !isSelected && 'opacity-40 cursor-not-allowed',
      )}
      style={{
        animation: 'builderCardEnter 0.5s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 50}ms`,
      }}
      onClick={handleClick}
      role="checkbox"
      aria-checked={isSelected}
      aria-disabled={!product.availableForSale || (isFull && !isSelected)}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      {/* ── Image ────────────────────────────────────────────────── */}
      <div
        className={cn(
          'relative overflow-hidden rounded-xl mb-3 transition-all duration-300',
          isSelected
            ? 'ring-2 ring-navy-900 ring-offset-2'
            : 'ring-2 ring-transparent ring-offset-2',
        )}
        style={{aspectRatio: '3/4'}}
      >
        {/* Product image */}
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className={cn(
            'w-full h-full object-cover transition-transform duration-500',
            !isFull && product.availableForSale && 'group-hover:scale-[1.04]',
          )}
          style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
        />

        {/* Dark overlay — lightens on hover */}
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-300',
            isSelected ? 'bg-navy-900/25' : 'bg-navy-900/0 group-hover:bg-navy-900/8',
          )}
        />

        {/* Selected check — top right */}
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
              stroke={isSelected ? '#0A1628' : '#4A4A4A'}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Sold out overlay */}
        {!product.availableForSale && (
          <div className="absolute inset-0 bg-ivory/60 flex items-center justify-center">
            <span
              className="font-sans text-ink-muted bg-white/90 px-3 py-1.5 rounded-full border border-pearl"
              style={{fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
            >
              Sold Out
            </span>
          </div>
        )}

        {/* Gold slide-in line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
          <div
            className={cn(
              'h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-400',
              isSelected || (!isFull && product.availableForSale)
                ? 'translate-x-0'
                : '-translate-x-full group-hover:translate-x-0',
            )}
            style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
          />
        </div>
      </div>

      {/* ── Info ─────────────────────────────────────────────────── */}
      <div className="px-0.5">
        <h3
          className={cn(
            'font-sans font-medium leading-snug mb-1 transition-colors duration-200',
            isSelected ? 'text-navy-900' : 'text-navy-900 group-hover:text-gold-800',
          )}
          style={{fontSize: '0.8125rem', lineHeight: 1.35}}
        >
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <span
            className="font-sans text-ink-muted"
            style={{fontSize: '0.775rem', letterSpacing: '0.04em', textTransform: 'capitalize'}}
          >
            {product.productType}
          </span>
          <span
            className={cn(
              'font-sans font-medium transition-colors',
              isSelected ? 'text-gold-700' : 'text-navy-900',
            )}
            style={{fontSize: '0.875rem'}}
          >
            {formatPrice(product.price)}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes builderCardEnter {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </article>
  );
}