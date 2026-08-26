import Image from "next/image";

import { cn } from "@/lib/utils";

import { LocalizedLink } from "@/lib/LocalizedLink";
import type { ProductCardModel } from "../product-card.types";
import { ProductPrice } from "@/components/ui/ProductPrice";

type ProductCardProps = {
  product: ProductCardModel;
  loading?: "eager" | "lazy";
  index?: number;
  size?: "default" | "large";
};

export function ProductCard({
  product,
  loading = "lazy",
  index = 0,
  size = "default",
}: ProductCardProps) {
  const image = product.image;
  console.log("product ", product);

  return (
    <article
      className="group"
      style={{
        animationDelay: `${index * 70}ms`,
        animation: "cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) both",
      }}
    >
      <LocalizedLink
        href={`/products/${product.handle}`}
        aria-label={product.title}
        className="relative block overflow-hidden rounded-2xl bg-ivory-dark"
        style={{
          aspectRatio: size === "large" ? "3 / 4" : "4 / 5",
        }}
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.altText ?? product.title}
            fill
            loading={loading}
            sizes={
              size === "large"
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            }
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 bg-ivory-dark" />
        )}

        {!product.availableForSale ? (
          <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-navy-950/90 px-3 py-1.5 backdrop-blur-md">
            <span className="font-sans text-[0.62rem] uppercase tracking-[0.14em] text-ivory">
              Out of Stock
            </span>
          </div>
        ) : null}

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute bottom-4 left-0 right-0 flex translate-y-2 justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="border-b border-ivory/40 pb-px font-sans text-[0.7rem] uppercase tracking-[0.15em] text-ivory">
            View Piece
          </span>
        </div>
      </LocalizedLink>

      <div className="mt-4 px-1">
        <LocalizedLink href={`/products/${product.handle}`} className="block">
          <h3
            className={cn(
              "line-clamp-1 font-serif font-light text-navy-900 transition-colors duration-300 group-hover:text-gold-800",
              size === "large" ? "text-xl" : "text-[1.0625rem]",
            )}
          >
            {product.title}
          </h3>
        </LocalizedLink>

        <ProductPrice
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          className="mt-2"
        />
      </div>
    </article>
  );
}
