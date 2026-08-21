"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  X,
} from "lucide-react";

import type {
  GiftBox,
} from "../gift.types";

import {
  addCuratedGiftAction,
} from "../gift.actions";

type CuratedGiftDrawerProps = {
  gift: GiftBox | null;
  onClose: () => void;
  onAdded: () => void;
};

function formatPrice(
  amount: number,
  currencyCode: string,
) {
  return new Intl.NumberFormat(
    undefined,
    {
      style: "currency",
      currency:
        currencyCode,
    },
  ).format(amount);
}

export function CuratedGiftDrawer({
  gift,
  onClose,
  onAdded,
}: CuratedGiftDrawerProps) {
  const [
    imageIndex,
    setImageIndex,
  ] = useState(0);

  const [
    note,
    setNote,
  ] = useState("");

  const [
    isAdding,
    setIsAdding,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState<string | null>(
    null,
  );

  const isOpen = Boolean(gift);

  useEffect(() => {
    if (!gift) {
      return;
    }

    setImageIndex(0);
    setNote("");
    setError(null);
  }, [gift?.id]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(
      event: KeyboardEvent,
    ) {
      if (
        event.key ===
        "Escape"
      ) {
        onClose();
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    document.body.style.overflow =
      "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      document.body.style.overflow =
        "";
    };
  }, [
    isOpen,
    onClose,
  ]);

  if (!gift) {
    return null;
  }

  const images = [
    gift.heroImage?.url,
    gift.openImage?.url,
  ].filter(
    (
      value,
    ): value is string =>
      Boolean(value),
  );

  async function addGift() {
    if (
      !gift ||
      !gift.availableForSale ||
      isAdding
    ) {
      return;
    }

    setIsAdding(true);
    setError(null);

    try {
      await addCuratedGiftAction(
        gift.id,
        note,
      );

      onAdded();
      onClose();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to add gift.",
      );
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close gift details"
        onClick={onClose}
        className="fixed inset-0 z-50 bg-navy-950/65 backdrop-blur-[6px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={
          gift.title
        }
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-xl flex-col bg-ivory shadow-[-8px_0_60px_rgba(10,22,40,0.18)]"
      >
        <header className="flex shrink-0 items-center justify-between border-b border-pearl px-7 py-5">
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.22em] text-gold-600">
              Curated Gift Box
            </p>

            <h2 className="font-serif text-xl font-light text-navy-900">
              {gift.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-navy-900/5 hover:text-navy-900"
          >
            <X
              size={18}
              strokeWidth={1.5}
            />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="relative aspect-[4/3] overflow-hidden">
            {images.length ? (
              <img
                src={
                  images[
                    imageIndex
                  ]
                }
                alt={
                  gift.title
                }
                className="h-full w-full object-cover"
              />
            ) : null}

            {images.length >
            1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex(
                      (value) =>
                        value === 0
                          ? images.length -
                            1
                          : value - 1,
                    )
                  }
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85"
                >
                  <ArrowLeft
                    size={15}
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setImageIndex(
                      (value) =>
                        value ===
                        images.length -
                          1
                          ? 0
                          : value + 1,
                    )
                  }
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85"
                >
                  <ArrowRight
                    size={15}
                  />
                </button>

                <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
                  {images.map(
                    (
                      _,
                      index,
                    ) => (
                      <button
                        type="button"
                        key={
                          index
                        }
                        onClick={() =>
                          setImageIndex(
                            index,
                          )
                        }
                        className={[
                          "h-1.5 rounded-full transition-all",
                          index ===
                          imageIndex
                            ? "w-6 bg-navy-900"
                            : "w-1.5 bg-navy-900/30",
                        ].join(
                          " ",
                        )}
                      />
                    ),
                  )}
                </div>
              </>
            ) : null}
          </div>

          <div className="space-y-8 px-7 py-8">
            {gift.description ? (
              <p className="font-serif text-base italic leading-7 text-navy-900/60">
                {gift.description}
              </p>
            ) : null}

            <section>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-900">
                What's Inside
              </p>

              <div className="space-y-4">
                {gift.includedVariants.map(
                  (
                    variant,
                  ) => (
                    <div
                      key={
                        variant.id
                      }
                      className="flex gap-4"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-pearl">
                        {variant.image ? (
                          <img
                            src={
                              variant
                                .image
                                .url
                            }
                            alt={
                              variant.title
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-sm text-navy-900">
                            {
                              variant.title
                            }
                          </p>

                          <span className="shrink-0 text-sm text-ink-muted">
                            {formatPrice(
                              Number(
                                variant
                                  .price
                                  .amount,
                              ),
                              variant
                                .price
                                .currencyCode,
                            )}
                          </span>
                        </div>

                        {!variant.availableForSale ? (
                          <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-red-500">
                            Unavailable
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-navy-900/10 bg-navy-900/[0.02] p-5">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-900">
                Packaging
              </p>

              <p className="font-serif italic text-navy-900/65">
                {
                  gift.packagingType
                }
              </p>
            </section>

            {gift.allowNote ? (
              <section>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-900">
                    Gift Message
                  </p>

                  <span className="text-[10px] text-ink-muted">
                    Optional
                  </span>
                </div>

                <textarea
                  value={note}
                  onChange={(
                    event,
                  ) =>
                    setNote(
                      event.target.value.slice(
                        0,
                        280,
                      ),
                    )
                  }
                  rows={4}
                  maxLength={280}
                  placeholder="Your message here..."
                  className="w-full resize-none rounded-xl border border-pearl bg-white px-5 py-4 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
                />

                <div className="mt-2 text-right text-[10px] text-ink-muted">
                  {note.length}/280
                </div>
              </section>
            ) : null}

            <section className="space-y-3 border-t border-pearl pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-ink-soft">
                  Gift subtotal
                </span>

                <span className="text-navy-900">
                  {formatPrice(
                    Number(
                      gift.subtotal
                        .amount,
                    ),
                    gift.subtotal
                      .currencyCode,
                  )}
                </span>
              </div>

              <div className="flex justify-between border-t border-pearl pt-3">
                <span className="font-medium text-navy-900">
                  Total
                </span>

                <span className="font-serif text-xl text-navy-900">
                  {formatPrice(
                    gift.totalPrice,
                    gift.subtotal
                      .currencyCode,
                  )}
                </span>
              </div>
            </section>
          </div>
        </div>

        <footer className="shrink-0 border-t border-pearl bg-ivory px-7 py-5">
          {error ? (
            <p className="mb-3 text-xs text-red-500">
              {error}
            </p>
          ) : null}

          <button
            type="button"
            disabled={
              !gift.availableForSale ||
              isAdding
            }
            onClick={() =>
              void addGift()
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-pearl disabled:text-ink-muted"
          >
            {isAdding ? (
              <>
                <Loader2
                  size={15}
                  className="animate-spin"
                />
                Adding Gift
              </>
            ) : gift.availableForSale ? (
              "Add Gift To Cart"
            ) : (
              "Unavailable"
            )}
          </button>
        </footer>
      </aside>
    </>
  );
}