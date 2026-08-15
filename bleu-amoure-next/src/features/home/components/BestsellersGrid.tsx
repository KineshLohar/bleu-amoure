
import { ProductCard } from '@/features/product/components/ProductCard';
import type { ProductCardModel } from '@/features/product/product-card.types';
import { LocalizedLink } from '@/lib/LocalizedLink';

type BestsellersGridProps = {
  products: ProductCardModel[];
};

export function BestsellersGrid({
  products,
}: BestsellersGridProps) {
  if (!products.length) return null;

  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="container-bleu">
        <div className="mb-14 flex items-end justify-between">
          <h2
            className="font-serif tracking-tight text-navy-900"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              lineHeight: 1.1,
            }}
          >
            Pieces That Endure.
          </h2>

          <LocalizedLink
            href="/collections/all?special=bestseller"
            className="hidden items-center gap-3 pb-1 md:flex"
          >
            <span className="border-b border-ink-muted/30 pb-0.5 font-sans text-[0.75rem] uppercase tracking-[0.1em] text-ink-muted transition-all hover:border-gold-500/50 hover:text-gold-700">
              See Everything
            </span>
          </LocalizedLink>
        </div>

        <div className="hidden grid-cols-4 gap-x-6 gap-y-14 lg:grid">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              loading={index < 4 ? 'eager' : 'lazy'}
              size={index === 0 ? 'large' : 'default'}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:hidden">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}