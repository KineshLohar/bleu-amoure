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
      <div className="mb-5">
        <h1 className="mb-2 font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-light leading-[1.08] text-navy-900">
          Review your gift.
        </h1>
  
        <p className="font-sans text-[.84rem] leading-[1.7] text-ink-soft">
          A final look before adding this
          curated moment to cart.
        </p>
      </div>
  
      <div className="grid gap-10 lg:grid-cols-[1.4fr_.8fr]">
        <div className="space-y-6">
          <section>
            <p className="mb-4 font-sans text-[.68rem] uppercase tracking-[.14em] text-ink-muted">
              Selected Pieces
            </p>
  
            <div className="space-y-3">
              {review.items.map(({variant}) => (
                <div
                  key={variant.id}
                  className="flex gap-4 rounded-2xl border border-pearl bg-white p-4"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory-dark">
                    {variant.image?.url ? (
                      <img
                        src={variant.image.url}
                        alt={
                          variant.image.altText ??
                          variant.product.title
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
  
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-[1.1rem] font-light text-navy-900">
                      {variant.product.title}
                    </p>
  
                    {variant.title !==
                      "Default Title" && (
                      <p className="mt-1 font-sans text-[.75rem] text-ink-muted">
                        {variant.title}
                      </p>
                    )}
  
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span className="font-sans text-[.8rem] text-ink-soft">
                        Jewelry
                      </span>
  
                      <span className="font-sans text-[.85rem] font-medium text-navy-900">
                        {money(
                          variant.price.amount,
                          variant.price.currencyCode,
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
  
          {review.packaging && (
            <section>
              <p className="mb-4 font-sans text-[.68rem] uppercase tracking-[.14em] text-ink-muted">
                Packaging
              </p>
  
              <div className="flex gap-5 rounded-2xl border border-pearl bg-white p-5">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-ivory-dark">
                  {review.packaging.image?.url ? (
                    <img
                      src={review.packaging.image.url}
                      alt={
                        review.packaging.image
                          .altText ??
                        review.packaging.title
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
  
                <div>
                  <h2 className="font-serif text-[1.2rem] font-light text-navy-900">
                    {review.packaging.title}
                  </h2>
  
                  <p className="mt-2 font-sans text-[.85rem] font-medium text-gold-700">
                    {money(
                      review.packaging.variant!.price.amount,
                      review.packaging.variant!.price.currencyCode,
                    )}
                  </p>
                </div>
              </div>
            </section>
          )}
  
          {(state.recipientName ||
            state.senderName ||
            state.message) && (
            <section>
              <p className="mb-4 font-sans text-[.68rem] uppercase tracking-[.14em] text-ink-muted">
                Gift Note
              </p>
  
              <div className="rounded-2xl border border-pearl bg-white p-7">
                {state.recipientName && (
                  <p className="mb-5 font-sans text-[.8rem] text-navy-900">
                    To:{" "}
                    <strong>
                      {state.recipientName}
                    </strong>
                  </p>
                )}
  
                {state.message && (
                  <p className="font-serif text-[1.05rem] font-light italic leading-[1.9] text-navy-900/70">
                    “{state.message}”
                  </p>
                )}
  
                {state.senderName && (
                  <div className="mt-7 border-t border-pearl pt-5">
                    <p className="font-sans text-[.75rem] text-ink-muted">
                      From {state.senderName}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
  
        <aside className="h-fit lg:sticky lg:top-24">
          <div className="rounded-3xl bg-navy-950 p-8 text-ivory">
            <h2 className="mb-8 font-serif text-[1.75rem] font-light">
              Summary
            </h2>
  
            <div className="mb-8 space-y-4">
              <div className="flex justify-between gap-4">
                <span className="font-sans text-[.8rem] text-ivory/55">
                  Jewelry
                </span>
  
                <span className="font-sans text-[.8rem]">
                  {money(
                    review.itemsSubtotal.amount,
                    review.itemsSubtotal.currencyCode,
                  )}
                </span>
              </div>
  
              {review.packagingPrice && (
                <div className="flex justify-between gap-4">
                  <span className="font-sans text-[.8rem] text-ivory/55">
                    Packaging
                  </span>
  
                  <span className="font-sans text-[.8rem]">
                    {money(
                      review.packagingPrice.amount,
                      review.packagingPrice.currencyCode,
                    )}
                  </span>
                </div>
              )}
  
              <div className="flex justify-between border-t border-white/10 pt-5">
                <span className="font-sans text-[.8rem] font-medium">
                  Total
                </span>
  
                <span className="font-serif text-[1.4rem] font-light text-gold-300">
                  {money(
                    review.total.amount,
                    review.total.currencyCode,
                  )}
                </span>
              </div>
            </div>
  
            <button
              type="button"
              disabled={adding}
              onClick={handleAddToCart}
              className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl bg-gold-500 font-sans text-[.68rem] font-semibold uppercase tracking-[.14em] text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {adding ? (
                <>
                  <Loader2
                    size={15}
                    className="animate-spin"
                  />
                  Adding Gift...
                </>
              ) : (
                "Add Gift To Cart"
              )}
            </button>
  
            <p className="mt-5 text-center font-sans text-[.68rem] leading-[1.6] text-ivory/35">
              Your gift will be added as a
              single curated moment.
            </p>
          </div>
        </aside>
      </div>
  
      <div className="mt-8">
        <button
          type="button"
          onClick={previousStep}
          disabled={adding}
          className="flex items-center gap-2 rounded-xl border border-pearl px-6 py-3 font-sans text-[.7rem] uppercase tracking-[.1em] text-ink-soft transition-all hover:border-navy-900/30 hover:text-navy-900"
        >
          <ArrowLeft size={14} />
          Edit Gift
        </button>
      </div>
    </section>
  );
}