"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartLine } from "../cart.types";
import {
  getCartLineAttribute,
  getCartLineIssue,
  isGiftBundleLine,
} from "../cart.utils";
import { useCart } from "./CartProvider";
import { LocalizedLink } from "@/lib/LocalizedLink";
import { ProductPrice } from "@/components/ui/ProductPrice";

export type GiftBundle = {
  type: "custom_gift" | "curated_gift";
  id: string;
  lines: CartLine[];
};

type CartLineItemProps = {
  line: CartLine;
  onViewCart?: () => void;
};

function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));
}

function isPackagingLine(line: CartLine) {
  return line.merchandise.product.handle === "bleu-amoure-packaging";
}

function getBundleTitle(bundle: GiftBundle) {
  return (
    getCartLineAttribute(bundle.lines[0], "_bundle_title") ||
    (bundle.type === "curated_gift" ? "Curated Gift Box" : "Custom Gift Box")
  );
}

function getBundleImage(bundle: GiftBundle) {
  const image = getCartLineAttribute(bundle.lines[0], "_bundle_image");

  if (image) {
    return image;
  }

  return (
    bundle.lines.find((line) => line.merchandise.product.featuredImage)
      ?.merchandise.product.featuredImage?.url ?? null
  );
}

function getBundleNote(bundle: GiftBundle) {
  return (
    getCartLineAttribute(bundle.lines[0], "_bundle_note") ||
    getCartLineAttribute(bundle.lines[0], "_bundle_message")
  );
}

function getBundleRecipient(bundle: GiftBundle) {
  return getCartLineAttribute(bundle.lines[0], "_bundle_recipient");
}

function getBundleSender(bundle: GiftBundle) {
  return getCartLineAttribute(bundle.lines[0], "_bundle_sender");
}

function getBundleSubtotal(bundle: GiftBundle) {
  return bundle.lines.reduce(
    (total, line) => total + Number(line.cost.totalAmount.amount),
    0,
  );
}

function BundleControls({ lines }: { lines: CartLine[] }) {
  const { cart, isUpdating, updateLines, removeLine } = useCart();

  const quantity = Math.min(...lines.map((line) => line.quantity));

  const bundleIssues = lines
    .map((line) => getCartLineIssue(cart, line))
    .filter((issue): issue is string => Boolean(issue));

  const issue = Array.from(new Set(bundleIssues)).join(" ");

  async function updateBundleQuantity(nextQuantity: number) {
    if (nextQuantity < 1) {
      await removeLine(lines.map((line) => line.id));

      return;
    }

    await updateLines(
      lines.map((line) => ({
        lineId: line.id,
        quantity: nextQuantity,
      })),
    );
  }

  return (
    <div className="mt-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={isUpdating || quantity <= 1}
          onClick={() => void updateBundleQuantity(quantity - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-navy-900 disabled:opacity-40"
        >
          <Minus size={13} />
        </button>

        <span className="min-w-7 text-center text-xs text-navy-900">
          {quantity}
        </span>

        <button
          type="button"
          disabled={isUpdating}
          onClick={() => void updateBundleQuantity(quantity + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-navy-900 disabled:opacity-40"
        >
          <Plus size={13} />
        </button>

        <button
          type="button"
          disabled={isUpdating}
          onClick={() => void removeLine(lines.map((line) => line.id))}
          className="ml-3 flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-500 disabled:opacity-40"
          aria-label="Remove gift"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* {issue ? (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs leading-5 text-red-700">
          {issue}
        </p>
      ) : null} */}
    </div>
  );
}

export function CartLineItem({ line, onViewCart }: CartLineItemProps) {
  const { cart, isUpdating, updateLine, removeLine } = useCart();

  const image = line.merchandise.product.featuredImage;

  const issue = getCartLineIssue(cart, line);

  return (
    <article className="flex gap-4 border-b border-pearl pb-5">
      <LocalizedLink
        href={`/products/${line.merchandise.product.handle}`}
        onClick={onViewCart}
        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.altText ?? line.merchandise.product.title}
            width={image.width}
            height={image.height}
            className="h-full w-full object-cover"
            unoptimized
          />
        ) : null}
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

        {line.merchandise.title &&
        line.merchandise.title !== "Default Title" ? (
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

        {issue ? (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs leading-5 text-red-700">
            {issue}
          </p>
        ) : null}

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            disabled={isUpdating || line.quantity <= 1}
            onClick={() =>
              void updateLine({
                lineId: line.id,
                quantity: line.quantity - 1,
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
                quantity: line.quantity + 1,
              })
            }
            className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 disabled:opacity-40"
          >
            <Plus size={12} />
          </button>

          <button
            type="button"
            disabled={isUpdating}
            onClick={() => void removeLine(line.id)}
            className="ml-3 flex h-7 w-7 items-center justify-center rounded-full border border-red-200 text-red-500 disabled:opacity-40"
            aria-label={`Remove ${line.merchandise.product.title}`}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function CartGiftBundle({
  bundle,
}: {
  bundle: GiftBundle;
}) {
  const { cart } =
    useCart();

  const image =
    getBundleImage(bundle);

  const title =
    getBundleTitle(bundle);

  const note =
    getBundleNote(bundle);

  const recipient =
    getBundleRecipient(
      bundle,
    );

  const sender =
    getBundleSender(
      bundle,
    );

  const subtotal =
    getBundleSubtotal(
      bundle,
    );

  const currencyCode =
    bundle.lines[0]?.cost
      .totalAmount
      .currencyCode ??
    "INR";

  const items =
    bundle.lines.filter(
      (line) =>
        !isPackagingLine(line),
    );

  const packaging =
    bundle.lines.find(
      isPackagingLine,
    );

  const issues =
    bundle.lines
      .map((line) =>
        getCartLineIssue(
          cart,
          line,
        ),
      )
      .filter(
        (
          issue,
        ): issue is string =>
          Boolean(issue),
      );

  const issue =
    Array.from(
      new Set(issues),
    ).join(" ");

  return (
    <article className="overflow-hidden rounded-2xl border border-gold-500/20 bg-white">
      <div className="flex gap-4 p-5">
        <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-ivory">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="96px"
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gold-600">
              ✦
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] uppercase tracking-[0.2em] text-gold-600">
            {bundle.type ===
            "custom_gift"
              ? "Custom Gift"
              : "Curated Gift"}
          </p>

          <h2 className="mt-1 font-serif text-xl font-light text-navy-900">
            {title}
          </h2>

          <p className="mt-2 font-serif text-sm italic text-ink-muted">
            {bundle.type ===
            "custom_gift"
              ? "A gift assembled just for you."
              : "A complete curated gift box."}
          </p>

          <BundleControls
            lines={bundle.lines}
          />
        </div>

        <div className="hidden text-right sm:block">
          <div className="font-serif text-lg text-navy-900">
            <ProductPrice
              price={{
                amount:
                  subtotal.toString(),
                currencyCode,
              }}
            />
          </div>
        </div>
      </div>

      {/* {issue ? (
        <div className="border-t border-red-200 bg-red-50 px-5 py-3 text-xs leading-5 text-red-700">
          {issue}
        </div>
      ) : null} */}

      <div className="border-t border-pearl bg-ivory/50 px-5 py-4">
        <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
          What's Inside
        </p>

        <div className="space-y-3">
          {items.map(
            (item) => {
              const itemIssue =
                getCartLineIssue(
                  cart,
                  item,
                );

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm text-navy-900">
                      {
                        item
                          .merchandise
                          .product
                          .title
                      }
                    </p>

                    {item.merchandise
                      .title &&
                    item.merchandise
                      .title !==
                      "Default Title" ? (
                      <p className="mt-0.5 text-[10px] text-ink-muted">
                        {
                          item
                            .merchandise
                            .title
                        }
                      </p>
                    ) : null}

                    {itemIssue ? (
                      <p className="mt-1 text-[10px] font-medium text-red-600">
                        {itemIssue}
                      </p>
                    ) : null}
                  </div>

                  <span className="shrink-0 text-xs text-ink-muted">
                    {formatMoney(
                      item.cost
                        .totalAmount
                        .amount,
                      item.cost
                        .totalAmount
                        .currencyCode,
                    )}
                  </span>
                </div>
              );
            },
          )}

          {packaging ? (
            <div className="flex items-center justify-between gap-4 border-t border-pearl pt-3">
              <div>
                <p className="text-sm text-navy-900">
                  Packaging
                </p>

                <p className="mt-0.5 text-[10px] text-ink-muted">
                  {
                    packaging
                      .merchandise
                      .title
                  }
                </p>
              </div>

              <span className="shrink-0 text-xs text-ink-muted">
                {formatMoney(
                  packaging.cost
                    .totalAmount
                    .amount,
                  packaging.cost
                    .totalAmount
                    .currencyCode,
                )}
              </span>
            </div>
          ) : null}
        </div>

        {recipient ||
        sender ||
        note ? (
          <div className="mt-4 border-t border-pearl pt-4">
            {recipient ? (
              <p className="text-xs text-navy-900">
                To:{" "}
                <strong>
                  {recipient}
                </strong>
              </p>
            ) : null}

            {note ? (
              <p className="mt-2 font-serif text-sm italic leading-6 text-navy-900/60">
                “{note}”
              </p>
            ) : null}

            {sender ? (
              <p className="mt-2 text-[10px] text-ink-muted">
                From {sender}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function groupCartLines(lines: CartLine[]) {
  const bundles = new Map<string, GiftBundle>();

  const individual: CartLine[] = [];

  for (const line of lines) {
    if (!isGiftBundleLine(line)) {
      individual.push(line);
      continue;
    }

    const type = getCartLineAttribute(line, "_bundle_type");

    const id = getCartLineAttribute(line, "_bundle_id");

    if (!id) {
      individual.push(line);
      continue;
    }

    const existing = bundles.get(id);

    if (existing) {
      existing.lines.push(line);
    } else {
      bundles.set(id, {
        type: type as "custom_gift" | "curated_gift",
        id,
        lines: [line],
      });
    }
  }

  return {
    bundles: Array.from(bundles.values()),
    individual,
  };
}
