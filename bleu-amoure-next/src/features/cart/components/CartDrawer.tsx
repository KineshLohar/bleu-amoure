"use client";

import {ShoppingBag} from "lucide-react";

import {useCart} from "./CartProvider";
import {
  CartGiftBundle,
  CartLineItem,
  groupCartLines,
} from "./CartLineItem";
import {getStorefrontCartItemCount} from "../cart.utils";
import {LocalizedLink} from "@/lib/LocalizedLink";

type CartDrawerProps = {
  onViewCart: () => void;
};

function formatMoney(
  amount: string,
  currencyCode: string,
) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));
}

export function CartDrawer({
  onViewCart,
}: CartDrawerProps) {
  const {
    cart,
    isLoading,
  } = useCart();

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-sm text-ink-muted">
        Loading your cart...
      </div>
    );
  }

  if (!cart || !cart.lines.length) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-8 py-12 text-center">
        <ShoppingBag
          size={34}
          strokeWidth={1}
          className="text-gold-600"
        />

        <h3 className="mt-5 font-serif text-2xl font-light text-navy-900">
          Your cart is empty
        </h3>

        <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
          Discover something beautiful and add it to your collection.
        </p>

        <LocalizedLink
          href="/collections/all"
          onClick={onViewCart}
          className="mt-7 rounded-full bg-navy-900 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-navy-800"
        >
          Continue Shopping
        </LocalizedLink>
      </div>
    );
  }

  const {
    bundles,
    individual,
  } = groupCartLines(
    cart.lines,
  );

  const itemCount =
    getStorefrontCartItemCount(
      cart,
    );

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto p-6">
        {bundles.map(
          (bundle) => (
            <CartGiftBundle
              key={bundle.id}
              bundle={bundle}
            />
          ),
        )}

        {individual.length > 0 ? (
          <section className="space-y-5">
            {bundles.length > 0 ? (
              <div className="border-t border-pearl pt-5">
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-ink-muted">
                  Individual Items
                </p>
              </div>
            ) : null}

            {individual.map(
              (line) => (
                <CartLineItem
                  key={line.id}
                  line={line}
                  onViewCart={
                    onViewCart
                  }
                />
              ),
            )}
          </section>
        ) : null}
      </div>

      <div className="border-t border-pearl bg-ivory px-6 py-5">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.12em] text-ink-muted">
            Subtotal
          </span>

          <span className="font-serif text-xl text-navy-900">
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

        <p className="mt-2 text-xs text-ink-muted">
          {itemCount}{" "}
          {itemCount === 1
            ? "item"
            : "items"}
        </p>

        <LocalizedLink
          href="/cart"
          onClick={onViewCart}
          className="mt-4 flex w-full items-center justify-center rounded-full border border-black/10 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-navy-900 transition-colors hover:border-black/20"
        >
          View Cart
        </LocalizedLink>
      </div>
    </div>
  );
}