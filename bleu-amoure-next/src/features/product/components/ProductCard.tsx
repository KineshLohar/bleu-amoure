import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

interface ProductCardProps {
  product: ProductCardModel;
  loading?: "eager" | "lazy";
  index?: number;
  size?: "default" | "large";
}

export function ProductCard({
  product,
  loading = "lazy",
  index = 0,
  size = "default",
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  const [hovered, setHovered] = useState(false);

  const image = product.featuredImage;

  const price = product.price;

  const compareAt = product.compareAtPrice;

  const onSale =
    compareAt && parseFloat(compareAt.amount) > parseFloat(price.amount);

  return (
    <article
      className="group"
      style={{
        animationDelay: `${index * 70}ms`,
        animation: "cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) both",
      }}
    >
      <style>{`
        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <Link
        href={`/products/${product.handle}`}
        className="relative block overflow-hidden rounded-2xl bg-ivory-dark"
        style={{
          aspectRatio: size === "large" ? "3/4" : "4/5",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={product.title}
      >
        {image ? (
          <img
            src={image.url}
            alt={image.altText ?? product.title}
            loading={loading}
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-all duration-700",
              hovered ? "scale-[1.03]" : "scale-100",
            )}
          />
        ) : (
          <div className="absolute inset-0 bg-gray-100" />
        )}

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {!product.availableForSale && (
            <div className="px-3 py-1.5 rounded-full bg-navy-950/90 backdrop-blur-md border border-white/10">
              <span
                className="font-sans text-ivory"
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Out of Stock
              </span>
            </div>
          )}
        </div>
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 h-24 transition-opacity duration-500",
            "bg-gradient-to-t from-navy-950/40 to-transparent",
            hovered ? "opacity-100" : "opacity-0",
          )}
        />

        <div
          className={cn(
            "absolute bottom-4 left-0 right-0 flex justify-center transition-all duration-400",
            hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          )}
        >
          <span
            className="font-sans text-ivory border-b border-ivory/40 pb-px"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            View Piece
          </span>
        </div>
      </Link>

      <div className="mt-4 px-1">
        <Link href={`/products/${product.handle}`} className="block">
          <h3
            className="font-serif text-navy-900 font-light group-hover:text-gold-800 transition-colors duration-300 line-clamp-1"
            style={{
              fontSize: size === "large" ? "1.25rem" : "1.0625rem",
              lineHeight: 1.3,
            }}
          >
            {product.title}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2.5 mt-2">
          <span
            className="font-sans font-medium text-navy-900"
            style={{
              fontSize: "0.9375rem",
            }}
          >
            {formatPrice(price.amount, price.currencyCode)}
          </span>

          {onSale && compareAt && (
            <span
              className="font-sans text-ink-muted line-through"
              style={{
                fontSize: "0.8125rem",
              }}
            >
              {formatPrice(compareAt.amount, compareAt.currencyCode)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
