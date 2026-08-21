"use client";

import {
  ArrowLeft,
  Check,
  Loader2,
  Package,
  Plus,
} from "lucide-react";

import {
  useEffect,
  useState,
  useTransition,
} from "react";

import {
  getGiftReviewAction,
} from "./builder.actions";

import {
  useGiftBuilder,
} from "./GiftBuilderProvider";

import type {
  GiftReview,
} from "./builder.types";
import { addCustomGiftAction } from "./custom-gift.actions";


function money(
  amount: string,
  currencyCode: string,
) {
  return `${currencyCode} ${Number(
    amount,
  ).toFixed(2)}`;
}

export function GiftBuilderStep5() {
  const {
    state,
    products,
    packaging,
    previousStep,
    resetBuilder,
  } = useGiftBuilder();

  const [
    review,
    setReview,
  ] = useState<GiftReview | null>(
    null,
  );

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState<string | null>(
    null,
  );

  const [
    adding,
    startAdding,
  ] = useTransition();

  useEffect(() => {
    let cancelled = false;

    async function loadReview() {
      setLoading(true);
      setError(null);

      try {
        const result =
          await getGiftReviewAction({
            selectedVariantIds:
              state.selectedVariantIds,
            packagingVariantId:
              state.packagingVariantId!,
            occasionId:
              state.occasionId,
          });

        if (!cancelled) {
          setReview(result);
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to prepare your gift.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (
      state.selectedVariantIds.length &&
      state.packagingVariantId
    ) {
      void loadReview();
    } else {
      setLoading(false);
      setError(
        "Your gift selection is incomplete.",
      );
    }

    return () => {
      cancelled = true;
    };
  }, [
    state.selectedVariantIds,
    state.packagingVariantId,
    state.occasionId,
  ]);

  function handleAddToCart() {
    if (!review) {
      return;
    }

    startAdding(async () => {
      try {
        await addCustomGiftAction({
          selectedVariantIds:
            state.selectedVariantIds,
          packagingVariantId:
            state.packagingVariantId!,
          occasionId:
            state.occasionId,
          recipientName:
            state.recipientName,
          senderName:
            state.senderName,
          message:
            state.message,
          review,
        });

        resetBuilder();
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Unable to add your gift to the cart.",
        );
      }
    });
  }

  if (loading) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center">
        <Loader2
          size={28}
          className="mb-5 animate-spin text-gold-600"
        />

        <p className="font-serif text-[1.4rem] font-light text-navy-900">
          Preparing your gift
        </p>

        <p className="mt-2 font-sans text-[.78rem] text-ink-muted">
          Checking the latest prices
          and availability...
        </p>
      </div>
    );
  }

  if (error || !review) {
    return (
      <div className="py-20 text-center">
        <h2 className="font-serif text-[1.7rem] font-light text-navy-900">
          We couldn’t prepare your
          gift
        </h2>

        <p className="mx-auto mt-3 max-w-md font-sans text-[.82rem] leading-[1.7] text-ink-muted">
          {error ??
            "Please go back and check your selections."}
        </p>

        <button
          type="button"
          onClick={previousStep}
          className="mt-7 font-sans text-[.65rem] uppercase tracking-[.18em] text-gold-600"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-9">
        <p className="mb-3 font-sans text-[.62rem] uppercase tracking-[.3em] text-gold-600">
          Step Five
        </p>

        <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.08] text-navy-900">
          Your gift,
          <br />
          <em className="not-italic text-gold-600">
            complete.
          </em>
        </h1>

        <p className="mt-4 max-w-xl font-sans text-[.88rem] leading-[1.8] text-ink-muted">
          Everything below has just
          been checked against Shopify
          for the latest availability and
          market price.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div className="border border-pearl bg-white">
            <div className="border-b border-pearl px-5 py-4">
              <p className="font-sans text-[.62rem] uppercase tracking-[.2em] text-gold-600">
                Jewelry
              </p>
            </div>

            <div className="divide-y divide-pearl">
              {review.items.map(
                ({ variant }) => (
                  <div
                    key={variant.id}
                    className="flex items-center gap-4 p-5"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden bg-ivory">
                      {variant.image?.url ? (
                        <img
                          src={
                            variant.image
                              .url
                          }
                          alt={
                            variant.image
                              .altText ??
                            variant.product
                              .title
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Plus
                            size={15}
                            className="text-ink-muted"
                          />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-[1.05rem] font-light text-navy-900">
                        {
                          variant.product
                            .title
                        }
                      </p>

                      {variant.title !==
                        "Default Title" && (
                        <p className="mt-1 font-sans text-[.72rem] text-ink-muted">
                          {
                            variant.title
                          }
                        </p>
                      )}
                    </div>

                    <span className="font-sans text-[.78rem] text-navy-900">
                      {money(
                        variant.price
                          .amount,
                        variant.price
                          .currencyCode,
                      )}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>

          {review.packaging && (
            <div className="border border-pearl bg-white">
              <div className="border-b border-pearl px-5 py-4">
                <p className="font-sans text-[.62rem] uppercase tracking-[.2em] text-gold-600">
                  Packaging
                </p>
              </div>

              <div className="flex items-center gap-4 p-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden bg-ivory">
                  {review.packaging
                    .image?.url ? (
                    <img
                      src={
                        review.packaging
                          .image.url
                      }
                      alt={
                        review.packaging
                          .image
                          .altText ??
                        review.packaging
                          .title
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package
                      size={20}
                      className="text-ink-muted"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-serif text-[1.05rem] font-light text-navy-900">
                    {
                      review.packaging
                        .title
                    }
                  </p>
                </div>

                <span className="font-sans text-[.78rem] text-navy-900">
                  {money(
                    review.packaging
                      .variant!
                      .price.amount,
                    review.packaging
                      .variant!
                      .price
                      .currencyCode,
                  )}
                </span>
              </div>
            </div>
          )}

          {(state.recipientName ||
            state.senderName ||
            state.message) && (
            <div className="border border-pearl bg-white p-6">
              <p className="mb-5 font-sans text-[.62rem] uppercase tracking-[.2em] text-gold-600">
                Gift message
              </p>

              <div className="space-y-2 font-sans text-[.82rem] text-ink-muted">
                {state.recipientName && (
                  <p>
                    <span className="text-navy-900">
                      To:
                    </span>{" "}
                    {
                      state.recipientName
                    }
                  </p>
                )}

                {state.senderName && (
                  <p>
                    <span className="text-navy-900">
                      From:
                    </span>{" "}
                    {state.senderName}
                  </p>
                )}

                {state.message && (
                  <p className="mt-4 border-l border-gold-500/40 pl-4 font-serif text-[1rem] italic leading-[1.7] text-navy-900">
                    “{state.message}”
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <aside className="h-fit border border-navy-900 bg-navy-900 p-7 text-white lg:sticky lg:top-8">
          <p className="mb-5 font-sans text-[.6rem] uppercase tracking-[.25em] text-gold-400">
            Gift summary
          </p>

          {review.occasion && (
            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-6">
              <Check
                size={15}
                className="text-gold-400"
              />

              <span className="font-serif text-[1.05rem] font-light text-white">
                {review.occasion.label}
              </span>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex justify-between gap-4 font-sans text-[.78rem] text-white/55">
              <span>
                Jewelry
              </span>

              <span className="text-white/85">
                {money(
                  review.itemsSubtotal
                    .amount,
                  review.itemsSubtotal
                    .currencyCode,
                )}
              </span>
            </div>

            {review.packagingPrice && (
              <div className="flex justify-between gap-4 font-sans text-[.78rem] text-white/55">
                <span>
                  Packaging
                </span>

                <span className="text-white/85">
                  {money(
                    review
                      .packagingPrice
                      .amount,
                    review
                      .packagingPrice
                      .currencyCode,
                  )}
                </span>
              </div>
            )}

            <div className="border-t border-white/10 pt-5">
              <div className="flex items-end justify-between gap-4">
                <span className="font-sans text-[.65rem] uppercase tracking-[.16em] text-white/45">
                  Total
                </span>

                <span className="font-serif text-[1.7rem] font-light text-gold-300">
                  {money(
                    review.total
                      .amount,
                    review.total
                      .currencyCode,
                  )}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={adding}
            onClick={
              handleAddToCart
            }
            className="mt-7 flex h-12 w-full items-center justify-center gap-3 bg-gold-500 font-sans text-[.68rem] uppercase tracking-[.18em] text-navy-900 transition-colors hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {adding ? (
              <>
                <Loader2
                  size={15}
                  className="animate-spin"
                />
                Adding...
              </>
            ) : (
              "Add gift to cart"
            )}
          </button>

          <p className="mt-4 text-center font-sans text-[.62rem] leading-[1.6] text-white/35">
            Your gift will be added as
            individual items with the
            same gift bundle.
          </p>
        </aside>
      </div>

      <div className="mt-10 border-t border-pearl pt-7">
        <button
          type="button"
          onClick={previousStep}
          disabled={adding}
          className="flex items-center gap-3 font-sans text-[.68rem] uppercase tracking-[.18em] text-ink-muted hover:text-navy-900"
        >
          <ArrowLeft size={14} />
          Back and edit
        </button>
      </div>
    </section>
  );
}