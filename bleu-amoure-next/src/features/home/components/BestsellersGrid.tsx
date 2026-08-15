import Link from "next/link";



export function BestsellersGrid({ products }) {
  if (!products?.length) {
    return null;
  }

  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="container-bleu">
        <div className="flex items-end justify-between mb-14">
          <div>
        
            <h2
              className="font-serif text-navy-900 tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1 }}
            >
              Pieces That Endure.
            </h2>
          </div>

          <Link
            href="/collections/all?special=bestseller"
            className="hidden md:flex items-center gap-3 group pb-1"
          >
            <span
              className="font-sans text-ink-muted group-hover:text-gold-700 border-b border-ink-muted/30 group-hover:border-gold-500/50 pb-0.5 transition-all"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              See Everything
            </span>
            <svg
              width="16"
              height="8"
              viewBox="0 0 16 8"
              fill="none"
              className="text-ink-muted group-hover:text-gold-600 group-hover:translate-x-1 transition-all duration-300"
            >
              <path
                d="M0 4H14M10 1L14.5 4L10 7"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* ── Desktop: asymmetric 4-col grid ──────────────────── */}
        <div className="hidden lg:grid grid-cols-4 gap-x-6 gap-y-14">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              loading={i < 4 ? "eager" : "lazy"}
              size={i === 0 ? "large" : "default"}
            />
          ))}
        </div>

        {/* ── Mobile: 2-col grid ───────────────────────────────── */}
        <div className="lg:hidden grid grid-cols-2 gap-x-4 gap-y-10">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              loading={i < 2 ? "eager" : "lazy"}
            />
          ))}
        </div>

        {/* ── Mobile: see more ────────────────────────────────── */}
        <div className="lg:hidden text-center mt-10">
          <Link
            href="/collections/all"
            className="inline-flex items-center gap-3 group font-medium"
          >
            <span
              className="font-sans text-ink/70 group-hover:text-gold-700 border-b border-ink-muted/70 group-hover:border-gold-500/50 pb-0.5 transition-all"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              See the Full Edit
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
