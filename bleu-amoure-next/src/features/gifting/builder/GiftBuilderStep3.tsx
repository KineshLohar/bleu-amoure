"use client";

import {
  Check,
  Loader2,
} from "lucide-react";

import {
  useGiftBuilder,
} from "./GiftBuilderProvider";

export function GiftBuilderStep3() {
  const {
    state,
    packaging,
    packagingLoading,
    packagingError,
    setPackaging,
  } = useGiftBuilder();

  return (
    <section>
      <div className="mb-5">
        <h1 className="mb-1 font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-light leading-[1.08] text-navy-900">
          How should it arrive?
        </h1>

        <p className="max-w-xl font-sans text-[.84rem] font-light leading-[1.7] text-ink-soft">
          How a gift arrives is part of the
          gift itself. Every box includes a
          handwritten message card.
        </p>
      </div>

      {packagingLoading ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center">
          <Loader2
            size={28}
            className="mb-4 animate-spin text-gold-600"
          />

          <p className="font-sans text-[.85rem] text-ink-muted">
            Preparing your packaging options...
          </p>
        </div>
      ) : packagingError ? (
        <div className="rounded-2xl border border-pearl bg-white p-10 text-center">
          <p className="font-sans text-[.85rem] text-ink-muted">
            {packagingError}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packaging.map((option, index) => {
            const variant =
              option.variant;

            if (!variant) return null;

            const selected =
              state.packagingVariantId ===
              variant.id;

            const unavailable =
              !variant.availableForSale ||
              variant.currentlyNotInStock ||
              (variant.quantityAvailable !==
                null &&
                variant.quantityAvailable <= 0);

            return (
              <button
                key={option.id}
                type="button"
                disabled={unavailable}
                onClick={() =>
                  setPackaging(
                    variant.id,
                  )
                }
                className={[
                  "group relative overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-300",
                  selected
                    ? "border-navy-900 shadow-[0_12px_35px_rgba(10,22,40,.1)]"
                    : "border-pearl hover:border-navy-900/30 hover:shadow-[0_12px_35px_rgba(10,22,40,.08)]",
                  unavailable
                    ? "cursor-not-allowed opacity-50"
                    : "",
                ].join(" ")}
                style={{
                  animation:
                    "cardEnter .6s cubic-bezier(.16,1,.3,1) both",
                  animationDelay: `${index * 80}ms`,
                }}
              >
                <div className="relative aspect-square overflow-hidden">
                  {option.image?.url ? (
                    <img
                      src={option.image.url}
                      alt={
                        option.image.altText ??
                        option.title
                      }
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-ivory-dark font-serif text-ink-muted">
                      {option.title}
                    </div>
                  )}

                  <div
                    className={[
                      "absolute inset-0 transition-opacity",
                      selected
                        ? "bg-navy-900/20 opacity-100"
                        : "bg-navy-900/5 opacity-0 group-hover:opacity-100",
                    ].join(" ")}
                  />

                  {selected && (
                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-500">
                      <Check
                        size={14}
                        className="text-navy-900"
                      />
                    </div>
                  )}

                  {unavailable && (
                    <div className="absolute bottom-3 left-3">
                      <span className="rounded-full bg-red-600 px-3 py-1 font-sans text-[.55rem] uppercase tracking-[.12em] text-white">
                        Unavailable
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-[1.2rem] font-light text-navy-900">
                      {option.title}
                    </h2>

                    <span className="shrink-0 font-sans text-[.82rem] font-semibold text-gold-700">
                      +
                      {variant.price.currencyCode}{" "}
                      {Number(
                        variant.price.amount,
                      ).toFixed(2)}
                    </span>
                  </div>

                  {option.description && (
                    <p className="font-sans text-[.78rem] leading-[1.55] text-ink-soft">
                      {option.description}
                    </p>
                  )}

                  {option.material && (
                    <p
                      className={[
                        "mt-3 font-sans text-[.72rem]",
                        selected
                          ? "text-gold-700"
                          : "text-ink-muted",
                      ].join(" ")}
                    >
                      {option.material}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}