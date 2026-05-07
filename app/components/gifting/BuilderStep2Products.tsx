/**
 * STEP 2 — SELECT PIECES — Bleu Amoure
 *
 * Category filter pills at top.
 * BuilderProductCard grid below.
 * Selected tray at bottom showing chosen items + running total.
 * Max 5 items. Counter shows remaining.
 */

import {useState, useMemo} from 'react';
import {cn} from '~/lib/utils';
import {
  BUILDER_PRODUCTS,
  BUILDER_CATEGORIES,
  formatPrice,
  BUILDER_MAX_ITEMS,
} from '~/data/gift-data';
import {useGiftBuilder} from './GiftBuilderContext';
import {BuilderProductCard} from './BuilderProductCard';
import {X} from 'lucide-react';

export function BuilderStep2Products() {
  const {state, toggleProduct} = useGiftBuilder();
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter products by category
  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? BUILDER_PRODUCTS
        : BUILDER_PRODUCTS.filter((p) => p.productType === activeCategory),
    [activeCategory],
  );

  const remaining = BUILDER_MAX_ITEMS - state.products.length;
  const subtotal = state.products.reduce(
    (sum, p) => sum + parseFloat(p.price),
    0,
  );

  return (
    <div>
      {/* Step headline */}
      <div className="mb-8">
        <p
          className="font-sans text-gold-600 mb-3"
          style={{
            fontSize: '0.625rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
          }}
        >
          Step 2 of 5
        </p>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2
              className="font-serif text-navy-900 font-light tracking-tight mb-2"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
            >
              Choose your pieces.
            </h2>
            <p
              className="font-sans text-ink-soft font-light"
              style={{fontSize: '0.9375rem'}}
            >
              Select up to{' '}
              <span className="text-navy-900 font-medium">{BUILDER_MAX_ITEMS}</span>{' '}
              pieces for this gift.
            </p>
          </div>

          {/* Counter */}
          <div
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all',
              state.products.length === 0
                ? 'border-pearl text-ink-muted'
                : state.products.length >= BUILDER_MAX_ITEMS
                ? 'border-gold-500/50 bg-gold-500/8 text-gold-700'
                : 'border-navy-900/20 bg-navy-900/3 text-navy-900',
            )}
          >
            <span className="font-sans" style={{fontSize: '0.8rem'}}>
              {state.products.length === 0
                ? 'No pieces selected'
                : state.products.length >= BUILDER_MAX_ITEMS
                ? 'Maximum reached'
                : `${state.products.length} selected — ${remaining} remaining`}
            </span>
          </div>
        </div>
      </div>

      {/* Category filter pills */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
        {BUILDER_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              'flex-shrink-0 px-4 py-2 rounded-full font-sans transition-all duration-200',
              activeCategory === cat.id
                ? 'bg-navy-900 text-ivory'
                : 'border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
            )}
            style={{fontSize: '0.8rem', letterSpacing: '0.04em'}}
          >
            {cat.label}
            {cat.id !== 'all' && (
              <span className="ml-1.5 text-inherit opacity-50">
                {BUILDER_PRODUCTS.filter((p) => p.productType === cat.id).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mb-8">
        {filtered.map((product, i) => (
          <BuilderProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {/* Selected tray — only when items selected */}
      {state.products.length > 0 && (
        <div className="border-t border-pearl pt-6">
          <p
            className="font-sans text-navy-900 font-medium mb-4"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            Your Selection
          </p>

          <div className="space-y-2.5 mb-5">
            {state.products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 py-2.5 px-4 rounded-xl bg-ivory-dark"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-10 h-12 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p
                      className="font-sans text-navy-900 font-medium truncate"
                      style={{fontSize: '0.8125rem'}}
                    >
                      {product.title}
                    </p>
                    <p
                      className="font-sans text-ink-muted capitalize"
                      style={{fontSize: '0.75rem'}}
                    >
                      {product.productType}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <span
                    className="font-sans font-medium text-navy-900"
                    style={{fontSize: '0.875rem'}}
                  >
                    {formatPrice(product.price)}
                  </span>
                  <button
                    onClick={() => toggleProduct(product)}
                    aria-label={`Remove ${product.title}`}
                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-navy-900/8 text-ink-muted hover:text-navy-900 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Subtotal */}
          <div className="flex items-center justify-between px-1">
            <span
              className="font-sans text-ink-soft"
              style={{fontSize: '0.875rem'}}
            >
              Pieces subtotal
            </span>
            <span
              className="font-serif text-navy-900 font-light"
              style={{fontSize: '1.25rem'}}
            >
              {formatPrice(String(subtotal))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}