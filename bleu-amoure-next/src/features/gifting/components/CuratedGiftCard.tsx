"use client";

import { Eye } from "lucide-react";
import { useState } from "react";

import type { GiftBox } from "../gift.types";

type CuratedGiftCardProps = {
  gift: GiftBox;
  index: number;
  onView: (gift: GiftBox) => void;
};

function formatPrice(
  amount: number,
  currencyCode: string,
) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
  }).format(amount);
}

export function CuratedGiftCard({
  gift,
  index,
  onView,
}: CuratedGiftCardProps) {
  const [hovered, setHovered] =
    useState(false);

  return (
    <article
      className="group"
      style={{
        animation:
          "giftCardEnter .7s cubic-bezier(.16,1,.3,1) both",
        animationDelay:
          `${index * 90}ms`,
      }}
    >
      <button
        type="button"
        onClick={() => onView(gift)}
        onMouseEnter={() =>
          setHovered(true)
        }
        onMouseLeave={() =>
          setHovered(false)
        }
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-2xl text-left"
      >
        {gift.heroImage ? (
          <img
            src={gift.heroImage.url}
            alt={
              gift.heroImage.altText ??
              gift.title
            }
            className={[
              "absolute inset-0 h-full w-full object-cover transition-all duration-700",
              hovered
                ? "scale-[1.04] opacity-0"
                : "scale-100 opacity-100",
            ].join(" ")}
          />
        ) : (
          <div className="absolute inset-0 bg-pearl" />
        )}

        {gift.openImage ? (
          <img
            src={gift.openImage.url}
            alt={`${gift.title} inside`}
            className={[
              "absolute inset-0 h-full w-full object-cover transition-all duration-700",
              hovered
                ? "scale-100 opacity-100"
                : "scale-[1.04] opacity-0",
            ].join(" ")}
          />
        ) : null}

        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6">
          {hovered &&
          gift.includedVariants.length > 0 ? (
            <div className="mb-4">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold-400">
                Includes
              </p>

              {gift.includedVariants
                .slice(0, 3)
                .map((variant) => (
                  <p
                    key={variant.id}
                    className="text-sm leading-relaxed text-ivory/75"
                  >
                    — {variant.title}
                  </p>
                ))}

              {gift.includedVariants.length >
              3 ? (
                <p className="mt-1 text-xs text-ivory/45">
                  +
                  {" "}
                  {gift.includedVariants.length -
                    3}{" "}
                  more
                </p>
              ) : null}
            </div>
          ) : null}

          <p className="mb-1.5 text-xs capitalize tracking-[0.08em] text-ivory/65">
            {gift.occasion}
          </p>

          <h2 className="font-serif text-2xl font-light leading-tight text-ivory">
            {gift.title}
          </h2>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-500" />
      </button>

      <div className="px-1 pt-4">
        {gift.tagline ? (
          <p className="font-serif text-sm italic leading-relaxed text-navy-900/55">
            “{gift.tagline}”
          </p>
        ) : null}

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-navy-900">
            {formatPrice(
              gift.totalPrice,
              gift.subtotal.currencyCode,
            )}
          </span>

          {!gift.availableForSale ? (
            <span className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Sold Out
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onView(gift)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-pearl py-3 text-[10px] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-navy-900/30 hover:text-navy-900"
        >
          <Eye
            size={14}
            strokeWidth={1.5}
          />

          View Details
        </button>
      </div>
    </article>
  );
}