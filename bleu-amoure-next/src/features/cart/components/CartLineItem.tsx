"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartLine } from "../cart.types";
import { useCart } from "./CartProvider";
import { LocalizedLink } from "@/lib/LocalizedLink";

type CartLineItemProps = {
  line: CartLine;
  onViewCart?: () => void;
};

type GiftBundle = {
  type: "custom_gift" | "curated_gift";
  id: string;
  lines: CartLine[];
};

function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));
}

function getAttribute(line: CartLine, key: string) {
  return line.attributes.find((attribute) => attribute.key === key)?.value ?? "";
}

function getBundle(line: CartLine) {
  const type = getAttribute(line, "_bundle_type");
  const id = getAttribute(line, "_bundle_id");

  if (
    (type !== "custom_gift" && type !== "curated_gift") ||
    !id
  ) {
    return null;
  }

  return {
    type,
    id,
  } as const;
}

function isPackagingLine(line: CartLine) {
  return line.merchandise.product.handle === "bleu-amoure-packaging";
}

function getBundleTitle(bundle: GiftBundle) {
  if (bundle.type === "curated_gift") {
    return (
      getAttribute(bundle.lines[0], "_bundle_title") ||
      "Curated Gift Box"
    );
  }

  return "Custom Gift Box";
}

function getBundleImage(bundle: GiftBundle) {
  const bundleImage = getAttribute(bundle.lines[0], "_bundle_image");

  if (bundleImage) {
    return bundleImage;
  }

  return (
    bundle.lines.find(
      (line) => line.merchandise.product.featuredImage,
    )?.merchandise.product.featuredImage?.url ?? null
  );
}

function getBundleNote(bundle: GiftBundle) {
  return (
    getAttribute(bundle.lines[0], "_bundle_note") ||
    getAttribute(bundle.lines[0], "_bundle_message")
  );
}

function getBundleRecipient(bundle: GiftBundle) {
  return getAttribute(bundle.lines[0], "_bundle_recipient");
}

function getBundleSender(bundle: GiftBundle) {
  return getAttribute(bundle.lines[0], "_bundle_sender");
}

function getBundleSubtotal(bundle: GiftBundle) {
  return bundle.lines.reduce(
    (total, line) => total + Number(line.cost.totalAmount.amount),
    0,
  );
}

function BundleControls({
  lines,
  onViewCart,
}: {
  lines: CartLine[];
  onViewCart?: () => void;
}) {
  const { isUpdating, updateLine, removeLine } = useCart();

  const quantity = Math.min(
    ...lines.map((line) => line.quantity),
  );

  async function updateBundleQuantity(nextQuantity: number) {
    if (nextQuantity < 1) {
      await removeLine(lines.map((line) => line.id));
      return;
    }

    await Promise.all(
      lines.map((line) =>
        updateLine({
          lineId: line.id,
          quantity: nextQuantity,
        }),
      ),
    );
  }

  return (
    <div className="mt-4 flex items-center gap-2">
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
  );
}

export function CartLineItem({
  line,
  onViewCart,
}: CartLineItemProps) {
  const { isUpdating, updateLine, removeLine } = useCart();

  const bundle = getBundle(line);

  if (bundle) {
    return (
      <IndividualCartLine
        line={line}
        onViewCart={onViewCart}
        grouped={false}
      />
    );
  }

  return (
    <IndividualCartLine
      line={line}
      onViewCart={onViewCart}
      grouped={false}
    />
  );

  function IndividualCartLine({
    line: currentLine,
    onViewCart: viewCart,
    grouped,
  }: {
    line: CartLine;
    onViewCart?: () => void;
    grouped: boolean;
  }) {
    const image =
      currentLine.merchandise.product.featuredImage;

    return (
      <article
        className={
          grouped
            ? "flex gap-4"
            : "flex gap-4 border-b border-pearl pb-5"
        }
      >
        <LocalizedLink
          href={`/products/${currentLine.merchandise.product.handle}`}
          onClick={viewCart}
          className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
        >
          {image ? (
            <Image
              src={image.url}
              alt={
                image.altText ??
                currentLine.merchandise.product.title
              }
              width={image.width}
              height={image.height}
              className="h-full w-full object-cover"
              unoptimized
            />
          ) : null}
        </LocalizedLink>

        <div className="min-w-0 flex-1">
          <LocalizedLink
            href={`/products/${currentLine.merchandise.product.handle}`}
            onClick={viewCart}
          >
            <h3 className="font-serif text-base font-light text-navy-900">
              {currentLine.merchandise.product.title}
            </h3>
          </LocalizedLink>

          {currentLine.merchandise.title ? (
            <p className="mt-1 text-xs text-ink-muted">
              {currentLine.merchandise.title}
            </p>
          ) : null}

          <p className="mt-2 text-sm text-ink-soft">
            {formatMoney(
              currentLine.cost.totalAmount.amount,
              currentLine.cost.totalAmount.currencyCode,
            )}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              disabled={
                isUpdating ||
                currentLine.quantity <= 1
              }
              onClick={() =>
                void updateLine({
                  lineId: currentLine.id,
                  quantity: currentLine.quantity - 1,
                })
              }
              className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 disabled:opacity-40"
            >
              <Minus size={12} />
            </button>

            <span className="min-w-6 text-center text-xs text-navy-900">
              {currentLine.quantity}
            </span>

            <button
              type="button"
              disabled={isUpdating}
              onClick={() =>
                void updateLine({
                  lineId: currentLine.id,
                  quantity: currentLine.quantity + 1,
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
                void removeLine(currentLine.id)
              }
              className="ml-3 flex h-7 w-7 items-center justify-center rounded-full border border-red-200 text-red-500 disabled:opacity-40"
              aria-label={`Remove ${currentLine.merchandise.product.title}`}
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </article>
    );
  }
}

export function CartGiftBundle({
  bundle,
  onViewCart,
}: {
  bundle: GiftBundle;
  onViewCart?: () => void;
}) {
  const image = getBundleImage(bundle);
  const title = getBundleTitle(bundle);
  const note = getBundleNote(bundle);
  const recipient = getBundleRecipient(bundle);
  const sender = getBundleSender(bundle);
  const subtotal = getBundleSubtotal(bundle);
  const currencyCode =
    bundle.lines[0]?.cost.totalAmount.currencyCode ?? "INR";

  const items = bundle.lines.filter(
    (line) => !isPackagingLine(line),
  );

  const packaging = bundle.lines.find(isPackagingLine);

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
            {bundle.type === "custom_gift"
              ? "Custom Gift"
              : "Curated Gift"}
          </p>

          <h2 className="mt-1 font-serif text-xl font-light text-navy-900">
            {title}
          </h2>

          <p className="mt-2 font-serif text-sm italic text-ink-muted">
            {bundle.type === "custom_gift"
              ? "A gift assembled just for you."
              : "A complete curated gift box."}
          </p>

          <BundleControls
            lines={bundle.lines}
            onViewCart={onViewCart}
          />
        </div>

        <div className="hidden text-right sm:block">
          <p className="font-serif text-lg text-navy-900">
            {formatMoney(
              subtotal.toFixed(2),
              currencyCode,
            )}
          </p>
        </div>
      </div>

      <div className="border-t border-pearl bg-ivory/50 px-5 py-4">
        <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
          What's Inside
        </p>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm text-navy-900">
                  {item.merchandise.product.title}
                </p>

                {item.merchandise.title &&
                item.merchandise.title !== "Default Title" ? (
                  <p className="mt-0.5 text-[10px] text-ink-muted">
                    {item.merchandise.title}
                  </p>
                ) : null}
              </div>

              <span className="shrink-0 text-xs text-ink-muted">
                {formatMoney(
                  item.cost.totalAmount.amount,
                  item.cost.totalAmount.currencyCode,
                )}
              </span>
            </div>
          ))}

          {packaging ? (
            <div className="flex items-center justify-between gap-4 border-t border-pearl pt-3">
              <div>
                <p className="text-sm text-navy-900">
                  Packaging
                </p>

                <p className="mt-0.5 text-[10px] text-ink-muted">
                  {packaging.merchandise.title}
                </p>
              </div>

              <span className="shrink-0 text-xs text-ink-muted">
                {formatMoney(
                  packaging.cost.totalAmount.amount,
                  packaging.cost.totalAmount.currencyCode,
                )}
              </span>
            </div>
          ) : null}
        </div>

        {recipient || sender || note ? (
          <div className="mt-4 border-t border-pearl pt-4">
            {recipient ? (
              <p className="text-xs text-navy-900">
                To: <strong>{recipient}</strong>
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
    const bundle = getBundle(line);

    if (!bundle) {
      individual.push(line);
      continue;
    }

    const existing = bundles.get(bundle.id);

    if (existing) {
      existing.lines.push(line);
    } else {
      bundles.set(bundle.id, {
        type: bundle.type,
        id: bundle.id,
        lines: [line],
      });
    }
  }

  return {
    bundles: Array.from(bundles.values()),
    individual,
  };
}