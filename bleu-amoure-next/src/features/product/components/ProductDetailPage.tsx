import { LocalizedLink } from "@/lib/LocalizedLink";

import { ProductGallery } from "./ProductGallery";
import { ProductInfo } from "./ProductInfo";
import type { ProductDetailModel } from "../product-detail.types";

type ProductDetailPageProps = {
  product: ProductDetailModel;
};

function CraftNote({
  origin,
  craftTime,
}: {
  origin: string | null;
  craftTime: string | null;
}) {
  if (!origin && !craftTime) {
    return null;
  }

  return (
    <section className="bg-navy-950 py-16 lg:py-20">
      <div className="container-bleu">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="h-px w-10 bg-gold-500/40" />
            <div className="text-gold-500">✦</div>
            <div className="h-px w-10 bg-gold-500/40" />
          </div>

          <p className="font-serif text-lg font-light italic leading-relaxed text-ivory/65 lg:text-[1.375rem]">
            {origin && craftTime
              ? `Handcrafted in ${origin}. Made to order in ${craftTime}.`
              : origin
                ? `Handcrafted in ${origin}.`
                : `Made to order in ${craftTime}.`}
          </p>

          <p className="mt-4 text-[0.75rem] tracking-[0.1em] text-ivory/25">
            Every piece is made after your order is placed. Not before.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ProductDetailPage({
  product,
}: ProductDetailPageProps) {
  const primaryCollection =
    product.collections[0];

  return (
    <main className="min-h-screen bg-ivory">
      <div className="border-b border-pearl bg-ivory">
        <div className="container-bleu py-4">
          <nav
            className="flex flex-wrap items-center gap-2"
            aria-label="Breadcrumb"
          >
            <LocalizedLink
              href="/"
              className="text-[0.75rem] text-ink-muted transition-colors hover:text-navy-900"
            >
              Home
            </LocalizedLink>

            <span className="text-[0.75rem] text-pearl">
              /
            </span>

            {primaryCollection ? (
              <>
                <LocalizedLink
                  href={`/collections/${primaryCollection.handle}`}
                  className="text-[0.75rem] text-ink-muted transition-colors hover:text-navy-900"
                >
                  {primaryCollection.title}
                </LocalizedLink>

                <span className="text-[0.75rem] text-pearl">
                  /
                </span>
              </>
            ) : (
              <>
                <LocalizedLink
                  href="/collections/all"
                  className="text-[0.75rem] text-ink-muted transition-colors hover:text-navy-900"
                >
                  Collections
                </LocalizedLink>

                <span className="text-[0.75rem] text-pearl">
                  /
                </span>
              </>
            )}

            <span className="text-[0.75rem] text-navy-900">
              {product.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="container-bleu py-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 ">
          <ProductGallery
            images={product.images}
            title={product.title}
            selectedImageUrl={
              product.selectedVariant?.image?.url ??
              null
            }
          />

          <div className="lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto scrollbar-hide">
            <ProductInfo product={product} />
          </div>
        </div>
      </div>

      <CraftNote
        origin={product.metafields.origin}
        craftTime={product.metafields.craftTime}
      />
    </main>
  );
}