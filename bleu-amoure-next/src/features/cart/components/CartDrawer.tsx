"use client";

import Image from "next/image";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { useCart } from "./CartProvider";
import { LocalizedLink } from "@/lib/LocalizedLink";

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
    isUpdating,
    updateLine,
    removeLine,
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

console.log("CART IMAGE", cart);


  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto p-6">
        {cart.lines.map((line) => {
          const image =
            line.merchandise.product.featuredImage;

          return (
            <div
              key={line.id}
              className="flex gap-4 border-b border-pearl pb-5"
            >
              <LocalizedLink
                href={`/products/${line.merchandise.product.handle}`}
                onClick={onViewCart}
                className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
              >
                {image ? (
                  <Image
                    src={image.url}
                    alt={
                      image.altText ??
                      line.merchandise.product.title
                    }
                    width={image.width}
                    height={image.height}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] text-ink-muted">
                    No image
                  </div>
                )}
              </LocalizedLink>

              <div className="min-w-0 flex-1">
                <LocalizedLink
                  href={`/products/${line.merchandise.product.handle}`}
                  onClick={onViewCart}
                >
                  <h3 className="font-serif text-base font-light text-navy-900">
                    {line.merchandise.product.title}
                  </h3>
                </LocalizedLink>

                {line.merchandise.title ? (
                  <p className="mt-1 text-xs text-ink-muted">
                    {line.merchandise.title}
                  </p>
                ) : null}

                <p className="mt-2 text-sm text-ink-soft">
                  {formatMoney(
                    line.cost.totalAmount.amount,
                    line.cost.totalAmount.currencyCode,
                  )}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={
                      isUpdating ||
                      line.quantity <= 1
                    }
                    onClick={() =>
                      void updateLine({
                        lineId: line.id,
                        quantity:
                          line.quantity - 1,
                      })
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 disabled:opacity-40"
                  >
                    <Minus size={12} />
                  </button>

                  <span className="min-w-6 text-center text-xs text-navy-900">
                    {line.quantity}
                  </span>

                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() =>
                      void updateLine({
                        lineId: line.id,
                        quantity:
                          line.quantity + 1,
                      })
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 disabled:opacity-40"
                  >
                    <Plus size={12} />
                  </button>

                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() =>
                      void removeLine(line.id)
                    }
                    className="ml-auto flex h-7 w-7 items-center justify-center rounded-full border border-red-200 text-red-500 disabled:opacity-40"
                    aria-label={`Remove ${line.merchandise.product.title}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-pearl bg-ivory px-6 py-5">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.12em] text-ink-muted">
            Subtotal
          </span>

          <span className="font-serif text-xl text-navy-900">
            {formatMoney(
              cart.cost.subtotalAmount.amount,
              cart.cost.subtotalAmount.currencyCode,
            )}
          </span>
        </div>

        <p className="mt-2 text-xs text-ink-muted">
          {cart.totalQuantity}{" "}
          {cart.totalQuantity === 1
            ? "item"
            : "items"}
        </p>

        <div className="mt-3 grid gap-3">
          <LocalizedLink
            href="/cart"
            onClick={onViewCart}
            className="flex w-full items-center justify-center rounded-full border border-black/10 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-navy-900 transition-colors hover:border-black/20"
          >
            View Cart
          </LocalizedLink>
        </div>
      </div>
    </div>
  );
}