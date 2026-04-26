/**
 * PRODUCT CARD — Bleu Amoure
 * Not a product listing card. A presentation.
 * No begging. The product simply exists.
 */

import {useState} from 'react';
import {Link} from 'react-router';
import {Heart} from 'lucide-react';
import {cn, formatPrice} from '~/lib/utils';
import type {Product} from '~/data/mock-products';

interface ProductCardProps {
  product: Product;
  loading?: 'eager' | 'lazy';
  index?: number;
  size?: 'default' | 'large';
}

export function ProductCard({
  product,
  loading = 'lazy',
  index = 0,
  size = 'default',
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [hovered, setHovered] = useState(false);

  const images = product.images.nodes;
  const price = product.priceRange.minVariantPrice;
  const compareAt = product.compareAtPriceRange?.minVariantPrice;
  const onSale =
    compareAt && parseFloat(compareAt.amount) > parseFloat(price.amount);

  return (
    <article
      className="group"
      style={{
        animationDelay: `${index * 70}ms`,
        animation: 'cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) both',
      }}
    >
      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ── Image ────────────────────────────────────────────── */}
      <Link
        to={`/products/${product.handle}`}
        className="relative block overflow-hidden rounded-2xl bg-ivory-dark"
        style={{aspectRatio: size === 'large' ? '3/4' : '4/5'}}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={product.title}
      >
        {/* Primary image */}
        <img
          src={images[0]?.url}
          alt={images[0]?.altText || product.title}
          loading={loading}
          className={cn(
            'absolute inset-0 w-full h-full object-cover transition-all duration-700',
            hovered && images[1] ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100',
          )}
          style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
        />

        {/* Secondary image (hover swap) */}
        {images[1] && (
          <img
            src={images[1].url}
            alt={images[1].altText || product.title}
            loading="lazy"
            className={cn(
              'absolute inset-0 w-full h-full object-cover transition-all duration-700',
              hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]',
            )}
            style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
          />
        )}

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setWishlisted((v) => !v);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300',
            'opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0',
            wishlisted
              ? 'bg-gold-500 text-navy-900 opacity-100 translate-y-0'
              : 'bg-white/80 backdrop-blur-sm text-ink-soft hover:bg-white',
          )}
        >
          <Heart
            size={15}
            fill={wishlisted ? 'currentColor' : 'none'}
            strokeWidth={1.5}
          />
        </button>

        {/* Sale indicator — not a badge. Just a quiet mark. */}
        {onSale && (
          <div className="absolute top-4 left-4">
            <div
              className="w-2 h-2 rounded-full bg-gold-500"
              title="On Sale"
            />
          </div>
        )}

        {/* Bottom gradient — reveals on hover */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 h-24 transition-opacity duration-500',
            'bg-gradient-to-t from-navy-950/40 to-transparent',
            hovered ? 'opacity-100' : 'opacity-0',
          )}
        />

        {/* Hover CTA — not screaming. Just present. */}
        <div
          className={cn(
            'absolute bottom-4 left-0 right-0 flex justify-center transition-all duration-400',
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
          )}
          style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
        >
          <span
            className="font-sans text-ivory border-b border-ivory/40 pb-px"
            style={{fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}
          >
            View Piece
          </span>
        </div>
      </Link>

      {/* ── Info ─────────────────────────────────────────────── */}
      <div className="mt-4 px-1">
        <Link to={`/products/${product.handle}`} className="block">
          <h3
            className="font-serif text-navy-900 font-light group-hover:text-gold-800 transition-colors duration-300 line-clamp-1"
            style={{fontSize: size === 'large' ? '1.25rem' : '1.0625rem', lineHeight: 1.3}}
          >
            {product.title}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2.5 mt-2">
          <span
            className="font-sans font-medium text-navy-900"
            style={{fontSize: '0.9375rem'}}
          >
            {formatPrice(price.amount, price.currencyCode)}
          </span>
          {onSale && compareAt && (
            <span
              className="font-sans text-ink-muted line-through"
              style={{fontSize: '0.8125rem'}}
            >
              {formatPrice(compareAt.amount, compareAt.currencyCode)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}