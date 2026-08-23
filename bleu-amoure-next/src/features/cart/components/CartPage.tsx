"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";

import { useCart } from "./CartProvider";

import {
  CartGiftBundle,
  CartLineItem,
  groupCartLines,
} from "./CartLineItem";

import { LocalizedLink } from "@/lib/LocalizedLink";
import { hasCartIssues } from "../cart.utils";

function formatMoney(
  amount: string,
  currencyCode: string,
) {
  return new Intl.NumberFormat(
    undefined,
    {
      style: "currency",
      currency: currencyCode,
    },
  ).format(Number(amount));
}

export function CartPage() {
  const {
    cart,
    isLoading,
    isUpdating,
    prepareCheckout,
  } = useCart();

  const [
    checkoutError,
    setCheckoutError,
  ] = useState<string | null>(
    null,
  );

  async function handleCheckout() {
    setCheckoutError(null);

    const result =
      await prepareCheckout();

    if (!result.ok) {
      setCheckoutError(
        result.message ??
          "Some items in your cart are no longer available.",
      );

      return;
    }

    if (!result.checkoutUrl) {
      setCheckoutError(
        "Checkout is currently unavailable.",
      );

      return;
    }

    window.location.assign(
      result.checkoutUrl,
    );
  }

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
              There is nothing in your cart yet. Explore the collection and
              find something you love.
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

  const {
    bundles,
    individual,
  } = groupCartLines(
    cart.lines,
  );

  const cartHasIssues =
    hasCartIssues(cart);

  return (
    <main className="min-h-[70vh] bg-ivory">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-gold-600">
            Your selection
          </p>

          <h1 className="mt-2 font-serif text-4xl font-light text-navy-900">
            Cart
          </h1>

          <p className="mt-3 text-sm text-ink-muted">
            {cart.totalQuantity}{" "}
            {cart.totalQuantity === 1
              ? "item"
              : "items"}
          </p>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            {bundles.map(
              (bundle) => (
                <CartGiftBundle
                  key={bundle.id}
                  bundle={bundle}
                />
              ),
            )}

            {individual.length >
            0 ? (
              <section className="space-y-5">
                {bundles.length >
                0 ? (
                  <div className="border-t border-pearl pt-6">
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      Individual Items
                    </p>
                  </div>
                ) : null}

                {individual.map(
                  (line) => (
                    <CartLineItem
                      key={line.id}
                      line={line}
                    />
                  ),
                )}
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-2xl border border-pearl bg-white p-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl font-light text-navy-900">
              Summary
            </h2>

            {cartHasIssues ? (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-700">
                {cart.warnings
                  ?.length
                  ? cart.warnings
                      .map(
                        (
                          warning,
                        ) =>
                          warning.message,
                      )
                      .filter(
                        (
                          message,
                          index,
                          messages,
                        ) =>
                          messages.indexOf(
                            message,
                          ) ===
                          index,
                      )
                      .join(" ")
                  : "Some items in your cart are no longer available."}
              </div>
            ) : null}

            <div className="mt-6 space-y-3">
              <div className="flex justify-between gap-6 text-sm">
                <span className="text-ink-muted">
                  Subtotal
                </span>

                <span className="text-navy-900">
                  {formatMoney(
                    cart.cost
                      .subtotalAmount
                      .amount,
                    cart.cost
                      .subtotalAmount
                      .currencyCode,
                  )}
                </span>
              </div>

              <div className="flex justify-between gap-6 border-t border-pearl pt-4">
                <span className="text-sm text-ink-muted">
                  Total
                </span>

                <span className="font-serif text-xl text-navy-900">
                  {formatMoney(
                    cart.cost
                      .totalAmount
                      .amount,
                    cart.cost
                      .totalAmount
                      .currencyCode,
                  )}
                </span>
              </div>
            </div>

            {checkoutError ? (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-700">
                {checkoutError}
              </div>
            ) : null}

            <button
              type="button"
              disabled={
                isUpdating ||
                cartHasIssues
              }
              onClick={() =>
                void handleCheckout()
              }
              className="mt-7 flex w-full items-center justify-center rounded-full bg-navy-900 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUpdating
                ? "Checking cart..."
                : cartHasIssues
                  ? "Cart needs attention"
                  : "Checkout"}
            </button>

            <p className="mt-4 text-center text-xs leading-relaxed text-ink-muted">
              Shipping and taxes are calculated at checkout.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}