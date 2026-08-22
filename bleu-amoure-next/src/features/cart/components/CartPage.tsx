"use client";

import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { useCart } from "./CartProvider";
import { LocalizedLink } from "@/lib/LocalizedLink";
import Image from "next/image";

function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));
}

export function CartPage() {
  const { cart, isLoading, isUpdating, updateLine, removeLine } = useCart();

  if (isLoading) {
    return (
      <main className="min-h-[70vh] bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
          <div className="h-10 w-32 animate-pulse rounded bg-pearl" />

          <div className="mt-10 h-32 animate-pulse rounded-2xl bg-pearl" />
        </div>
      </main>
    );
  }

  if (!cart || !cart.lines.length) {
    return (
      <main className="min-h-[70vh] bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
          <div className="rounded-2xl border border-pearl bg-white px-6 py-20 text-center">
            <ShoppingBag
              size={36}
              strokeWidth={1}
              className="mx-auto text-gold-600"
            />

            <h1 className="mt-6 font-serif text-3xl font-light text-navy-900">
              Your cart is empty
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              There is nothing in your cart yet. Explore the collection and find
              something you love.
            </p>

            <LocalizedLink
              href="/collections/all"
              className="mt-8 inline-flex rounded-full bg-navy-900 px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ivory"
            >
              Continue Shopping
            </LocalizedLink>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-ivory">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10 lg:py-16">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-gold-600">
            Your selection
          </p>

          <h1 className="mt-2 font-serif text-4xl font-light text-navy-900">
            Cart
          </h1>

          <p className="mt-3 text-sm text-ink-muted">
            {cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            {cart.lines.map((line) => (
              <article
                key={line.id}
                className="flex gap-5 border-b border-pearl pb-5"
              >
                <LocalizedLink
                  href={`/products/${line.merchandise.product.handle}`}
                  className="relative h-36 w-28 shrink-0 overflow-hidden rounded-2xl bg-white sm:h-44 sm:w-36"
                >
                  {line.merchandise.product.featuredImage ? (
                    <Image
                      src={line.merchandise.product.featuredImage.url}
                      alt={
                        line.merchandise.product.featuredImage.altText ??
                        line.merchandise.product.title
                      }
                      fill
                      sizes="(max-width: 640px) 112px, 144px"
                      className="object-cover"
                    />
                  ) : null}
                </LocalizedLink>

                <div className="min-w-0 flex-1">
                  <LocalizedLink
                    href={`/products/${line.merchandise.product.handle}`}
                  >
                    <h2 className="font-serif text-xl font-light text-navy-900">
                      {line.merchandise.product.title}
                    </h2>
                  </LocalizedLink>

                  <p className="mt-1 text-sm text-ink-muted">
                    {line.merchandise.title}
                  </p>

                  <p className="mt-4 text-sm text-ink-soft">
                    {formatMoney(
                      line.cost.amountPerQuantity.amount,
                      line.cost.amountPerQuantity.currencyCode,
                    )}
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() =>
                        void updateLine({
                          lineId: line.id,
                          quantity: line.quantity - 1,
                        })
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 disabled:opacity-40"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="min-w-8 text-center text-sm text-navy-900">
                      {line.quantity}
                    </span>

                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() =>
                        void updateLine({
                          lineId: line.id,
                          quantity: line.quantity + 1,
                        })
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 disabled:opacity-40"
                    >
                      <Plus size={14} />
                    </button>

                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() => void removeLine(line.id)}
                      className="ml-4 flex h-9 w-9 items-center justify-center rounded-full border border-red-200 text-red-500 disabled:opacity-40"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="hidden text-right sm:block">
                  <p className="font-serif text-lg text-navy-900">
                    {formatMoney(
                      line.cost.totalAmount.amount,
                      line.cost.totalAmount.currencyCode,
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-pearl bg-white p-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl font-light text-navy-900">
              Summary
            </h2>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between gap-6 text-sm">
                <span className="text-ink-muted">Subtotal</span>

                <span className="text-navy-900">
                  {formatMoney(
                    cart.cost.subtotalAmount.amount,
                    cart.cost.subtotalAmount.currencyCode,
                  )}
                </span>
              </div>
              {cart?.cost?.totalTaxAmount && (
                <div className="flex justify-between gap-6 text-sm">
                  <span className="text-ink-muted">Total tax Amount</span>

                  <span className="text-navy-900">
                    {formatMoney(
                      cart.cost?.totalTaxAmount?.amount,
                      cart.cost?.totalTaxAmount?.currencyCode,
                    )}
                  </span>
                </div>
              )}
              {cart?.cost?.totalDutyAmount && (
                <div className="flex justify-between gap-6 text-sm">
                  <span className="text-ink-muted">Total Duty Amount</span>

                  <span className="text-navy-900">
                    {formatMoney(
                      cart.cost.totalDutyAmount?.amount,
                      cart.cost.totalDutyAmount?.currencyCode,
                    )}
                  </span>
                </div>
              )}

              <div className="flex justify-between gap-6 border-t border-pearl pt-4">
                <span className="text-sm text-ink-muted">Total</span>

                <span className="font-serif text-xl text-navy-900">
                  {formatMoney(
                    cart.cost.totalAmount.amount,
                    cart.cost.totalAmount.currencyCode,
                  )}
                </span>
              </div>
            </div>

            <a
              href={cart.checkoutUrl}
              className="mt-7 flex w-full items-center justify-center rounded-full bg-navy-900 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-navy-800"
            >
              Checkout
            </a>

            <p className="mt-4 text-center text-xs leading-relaxed text-ink-muted">
              Shipping and taxes are calculated at checkout.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
