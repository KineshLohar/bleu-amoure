/**
 * RELATED PRODUCTS — Bleu Amoure
 * "More from this collection" — not algorithmic, not desperate.
 * Shows same-collection products with the same editorial ProductCard.
 */

import {Link} from 'react-router';
import {ALL_PRODUCTS} from '~/data/mock-products';
import { ProductCard } from '../home/ProductCard';

interface RelatedProductsProps {
  currentHandle: string;
  collectionHandle: string;
  collectionTitle: string;
  limit?: number;
}

export function RelatedProducts({
  currentHandle,
  collectionHandle,
  collectionTitle,
  limit = 4,
}: RelatedProductsProps) {
  const related = ALL_PRODUCTS.filter(
    (p) =>
      p.handle !== currentHandle &&
      p.tags.includes(collectionHandle),
  ).slice(0, limit);

  if (related.length === 0) return null;

  return (
    <section className="bg-ivory-dark py-20 lg:py-28 border-t border-pearl">
      <div className="container-bleu">

        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span
              className="block font-sans text-gold-600 mb-3"
              style={{fontSize: '0.625rem', letterSpacing: '0.25em', textTransform: 'uppercase'}}
            >
              Continue Exploring
            </span>
            <h2
              className="font-serif text-navy-900 font-light tracking-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
            >
              More from {collectionTitle}
            </h2>
          </div>

          <Link
            to={`/collections/${collectionHandle}`}
            className="hidden md:flex items-center gap-3 group pb-1"
          >
            <span
              className="font-sans text-ink-muted group-hover:text-gold-700 border-b border-ink-muted/30 group-hover:border-gold-500/50 pb-0.5 transition-all"
              style={{fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
            >
              View Collection
            </span>
            <svg width="16" height="8" viewBox="0 0 16 8" fill="none" className="text-ink-muted group-hover:text-gold-600 group-hover:translate-x-1 transition-all duration-300">
              <path d="M0 4H14M10 1L14.5 4L10 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {related.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              loading="lazy"
            />
          ))}
        </div>

      </div>
    </section>
  );
}