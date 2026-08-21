"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
} from "lucide-react";

import { useGiftBuilder } from "./GiftBuilderProvider";

export function GiftBuilderStep3() {
  const {
    state,
    packaging,
    packagingLoading,
    packagingError,
    setPackaging,
    nextStep,
    previousStep,
  } = useGiftBuilder();

  return (
    <section>
      <div className="mb-9">
        <p className="mb-3 font-sans text-[.62rem] uppercase tracking-[.3em] text-gold-600">
          Step Three
        </p>

        <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.08] text-navy-900">
          Choose the box
        </h1>

        <p className="mt-4 max-w-xl font-sans text-[.88rem] leading-[1.8] text-ink-muted">
          Every piece deserves a
          beautiful place to arrive in.
        </p>
      </div>

      {packagingLoading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2
              size={25}
              className="animate-spin text-gold-600"
            />

            <p className="font-sans text-[.8rem] text-ink-muted">
              Preparing your packaging
              options...
            </p>
          </div>
        </div>
      ) : packagingError ? (
        <div className="border border-pearl bg-white p-10 text-center">
          <p className="font-sans text-[.85rem] text-ink-muted">
            {packagingError}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packaging.map(
            (option) => {
              const variant =
                option.variant;

              if (!variant) {
                return null;
              }

              const selected =
                state.packagingVariantId ===
                variant.id;

              const unavailable =
                !variant.availableForSale ||
                variant.currentlyNotInStock ||
                (variant.quantityAvailable !==
                  null &&
                  variant.quantityAvailable <=
                    0);

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={
                    unavailable
                  }
                  onClick={() =>
                    setPackaging(
                      variant.id,
                    )
                  }
                  className={[
                    "relative overflow-hidden border bg-white text-left transition-all duration-300",
                    selected
                      ? "border-gold-500 shadow-[0_10px_35px_rgba(10,22,40,.08)]"
                      : "border-pearl hover:border-gold-400/50",
                    unavailable
                      ? "cursor-not-allowed opacity-40"
                      : "",
                  ].join(" ")}
                >
                  <div className="relative aspect-[4/3] bg-ivory">
                    {option.image?.url ? (
                      <img
                        src={
                          option.image.url
                        }
                        alt={
                          option.image
                            .altText ??
                          option.title
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-serif text-ink-muted">
                        {option.title}
                      </div>
                    )}

                    {selected && (
                      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-gold-300">
                        <Check
                          size={16}
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="mb-2 font-sans text-[.58rem] uppercase tracking-[.2em] text-gold-600">
                      {option.material ||
                        "Gift packaging"}
                    </p>

                    <h2 className="font-serif text-[1.3rem] font-light text-navy-900">
                      {option.title}
                    </h2>

                    {option.description && (
                      <p className="mt-2 font-sans text-[.78rem] leading-[1.65] text-ink-muted">
                        {
                          option.description
                        }
                      </p>
                    )}

                    <p className="mt-5 font-sans text-[.82rem] text-navy-900">
                      {
                        variant.price
                          .currencyCode
                      }{" "}
                      {Number(
                        variant.price
                          .amount,
                      ).toFixed(2)}
                    </p>
                  </div>
                </button>
              );
            },
          )}
        </div>
      )}

      <div className="mt-10 flex items-center justify-between border-t border-pearl pt-7">
        <button
          type="button"
          onClick={previousStep}
          className="flex items-center gap-3 font-sans text-[.68rem] uppercase tracking-[.18em] text-ink-muted hover:text-navy-900"
        >
          <ArrowLeft size={14} />
          Back
        </button>

        <button
          type="button"
          disabled={
            !state.packagingVariantId
          }
          onClick={nextStep}
          className="group flex items-center gap-4 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span className="font-sans text-[.68rem] uppercase tracking-[.18em] text-navy-900">
            Add a message
          </span>

          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-gold-300 transition-transform group-hover:translate-x-1">
            <ArrowRight size={15} />
          </span>
        </button>
      </div>
    </section>
  );
}