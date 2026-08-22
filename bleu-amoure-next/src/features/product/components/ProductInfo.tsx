"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { WishlistButton } from "@/features/wishlist/components/WishlistButton";
import { ProductPrice } from "@/components/ui/ProductPrice";
import { LocalizedLink } from "@/lib/LocalizedLink";

import type {
  ProductDetailModel,
  ProductDetailOption,
} from "../product-detail.types";
import { useCart } from "@/features/cart/components/CartProvider";
import { Minus, Plus, Trash2 } from "lucide-react";
import { isGiftBundleLine } from "@/features/cart/cart.utils";

type ProductInfoProps = {
  product: ProductDetailModel;
};

function OptionSelector({
  option,
  product,
}: {
  option: ProductDetailOption;
  product: ProductDetailModel;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedValue = product.selectedVariant?.selectedOptions.find(
    (selected) => selected.name === option.name,
  )?.value;

  function selectValue(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    params.set(option.name, value);

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }

  function isValid(value: string) {
    return product.variants.some((variant) => {
      const optionValue = variant.selectedOptions.find(
        (selected) => selected.name === option.name,
      )?.value;

      if (optionValue !== value) {
        return false;
      }

      return (
        product.selectedVariant?.selectedOptions.every((selected) => {
          if (selected.name === option.name) {
            return true;
          }

          return variant.selectedOptions.some(
            (candidate) =>
              candidate.name === selected.name &&
              candidate.value === selected.value,
          );
        }) ?? true
      );
    });
  }

  function isAvailable(value: string) {
    return product.variants.some((variant) => {
      if (!variant.availableForSale) {
        return false;
      }

      const optionValue = variant.selectedOptions.find(
        (selected) => selected.name === option.name,
      )?.value;

      if (optionValue !== value) {
        return false;
      }

      return (
        product.selectedVariant?.selectedOptions.every((selected) => {
          if (selected.name === option.name) {
            return true;
          }

          return variant.selectedOptions.some(
            (candidate) =>
              candidate.name === selected.name &&
              candidate.value === selected.value,
          );
        }) ?? true
      );
    });
  }

  return (
    <div>
      <div className="mb-3 font-sans text-[0.72rem] uppercase tracking-[0.1em] text-ink-soft">
        {option.name}
      </div>

      <div className="flex flex-wrap gap-2">
        {option.values.map((value) => {
          const active = selectedValue === value;
          const valid = isValid(value);
          const available = isAvailable(value);

          if (!valid) {
            return (
              <span
                key={value}
                className="cursor-not-allowed rounded-full border border-black/5 px-4 py-2 text-[0.8rem] opacity-25"
              >
                {value}
              </span>
            );
          }

          return (
            <button
              key={value}
              type="button"
              onClick={() => selectValue(value)}
              className={[
                "rounded-full border px-4 py-2 text-[0.8rem] transition-all",
                active
                  ? "border-navy-900 bg-navy-900 text-ivory"
                  : available
                    ? "border-black/20 text-navy-900 hover:border-black/50"
                    : "border-black/40 text-ink opacity-70",
              ].join(" ")}
            >
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StockStatus({
  available,
  quantity,
}: {
  available: boolean;
  quantity: number | null;
}) {
  if (!available) {
    return <span className="text-red-600">Out of Stock</span>;
  }

  if (quantity !== null && quantity <= 3) {
    return <span className="text-gold-700">Only {quantity} left</span>;
  }

  return <span className="text-green-700">In Stock</span>;
}

function DetailRow({ label, value }: { label: string; value: string | null }) {
  if (!value) {
    return null;
  }

  return (
    <div className="flex justify-between gap-6 border-b border-black/5 py-3">
      <span className="text-[0.8rem] text-ink-muted">{label}</span>

      <span className="text-right text-[0.8rem] text-navy-900">{value}</span>
    </div>
  );
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { cart, addItem, isUpdating, updateLine, removeLine } = useCart();

  const selectedVariant = product.selectedVariant;

  const existingLine = cart?.lines.find(
    (line) =>
      line.merchandise.id ===
        selectedVariant?.id &&
      !isGiftBundleLine(line),
  );

  const existingQuantity = existingLine?.quantity ?? 0;

  const canIncrease = Boolean(
    selectedVariant?.availableForSale &&
    (selectedVariant.quantityAvailable === null ||
      existingQuantity < selectedVariant.quantityAvailable),
  );

  useEffect(() => {
    if (!selectedVariant) {
      return;
    }

    const current = new URLSearchParams(window.location.search);

    let changed = false;

    for (const option of selectedVariant.selectedOptions) {
      if (!current.has(option.name)) {
        current.set(option.name, option.value);
        changed = true;
      }
    }

    if (changed) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?${current.toString()}`,
      );
    }
  }, [selectedVariant]);

  const price = selectedVariant?.price ?? null;
  const compareAt = selectedVariant?.compareAtPrice ?? null;

  const onSale = Boolean(
    compareAt && Number(compareAt.amount) > Number(price?.amount ?? 0),
  );

  const details = [
    product.metafields.materials,
    product.metafields.occasion,
    product.metafields.dimensions,
    product.metafields.weight,
    product.metafields.careInstructions,
  ];

  async function handleAdd() {
    if (!selectedVariant?.availableForSale) {
      return;
    }

    await addItem({
      merchandiseId: selectedVariant.id,
      quantity: 1,
    });
  }

  async function handleIncrease() {
    if (!existingLine || !selectedVariant) {
      return;
    }

    if (
      selectedVariant.quantityAvailable !== null &&
      existingLine.quantity >= selectedVariant.quantityAvailable
    ) {
      return;
    }

    await updateLine({
      lineId: existingLine.id,
      quantity: existingLine.quantity + 1,
    });
  }

  async function handleDecrease() {
    if (!existingLine) {
      return;
    }

    if (existingLine.quantity <= 1) {
      await removeLine(existingLine.id);
      return;
    }

    await updateLine({
      lineId: existingLine.id,
      quantity: existingLine.quantity - 1,
    });
  }

  async function handleRemove() {
    if (!existingLine) {
      return;
    }

    await removeLine(existingLine.id);
  }

  return (
    <div className="space-y-7">
      <div>
        {product.productType ? (
          <p className="mb-4 font-sans text-[0.7rem] uppercase tracking-[0.14em] text-gold-700">
            {product.productType}
          </p>
        ) : null}

        <h1 className="font-serif text-4xl font-light leading-tight text-navy-900 lg:text-5xl">
          {product.title}
        </h1>

        {product.vendor ? (
          <p className="mt-2 text-[0.82rem] text-ink-muted">
            by {product.vendor}
          </p>
        ) : null}
      </div>

      <div>
        {price ? (
          <ProductPrice
            price={price}
            compareAtPrice={compareAt}
            className="text-2xl"
          />
        ) : (
          <span className="font-serif text-2xl text-ink-muted">
            Price unavailable
          </span>
        )}

        {selectedVariant ? (
          <div className="mt-3 text-[0.82rem]">
            <StockStatus
              available={selectedVariant.availableForSale}
              quantity={selectedVariant.quantityAvailable}
            />
          </div>
        ) : null}
      </div>

      {product.options.length > 0 ? (
        <div className="space-y-6">
          {product.options.map((option) => (
            <OptionSelector
              key={option.name}
              option={option}
              product={product}
            />
          ))}
        </div>
      ) : null}

      {selectedVariant ? (
        <div className="space-y-4">
          {existingLine ? (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => void handleDecrease()}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 text-navy-900 transition-colors hover:border-black/20 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-10 text-center font-sans text-base text-navy-900">
                {existingQuantity}
              </span>

              <button
                type="button"
                disabled={
                  isUpdating || !canIncrease
                }
                onClick={() => void handleIncrease()}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 text-navy-900 transition-colors hover:border-black/20 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>

              <button
                type="button"
                disabled={isUpdating}
                onClick={() => void handleRemove()}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-red-200 text-red-500 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Remove from cart"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!selectedVariant.availableForSale || isUpdating}
              onClick={() => void handleAdd()}
              className="w-full rounded-full bg-navy-900 py-4 text-[0.82rem] uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isUpdating ? "Adding..." : "Add to Bag"}
            </button>
          )}

          {selectedVariant ? (
            <WishlistButton variantId={selectedVariant.id} label />
          ) : null}
        </div>
      ) : null}

      {product.descriptionHtml && (
        <div>
          <h2 className="mb-4 font-serif text-xl text-navy-900">Description</h2>

          <div
            className="prose prose-sm max-w-none text-ink-muted"
            dangerouslySetInnerHTML={{
              __html: product.descriptionHtml,
            }}
          />
        </div>
      )}

      {details.some((value) => value) && (
        <div>
          <h2 className="mb-4 font-serif text-xl text-navy-900">Details</h2>

          <DetailRow label="Materials" value={product.metafields.materials} />
          <DetailRow label="Occasion" value={product.metafields.occasion} />
          <DetailRow label="Dimensions" value={product.metafields.dimensions} />
          <DetailRow label="Weight" value={product.metafields.weight} />
          <DetailRow label="Care" value={product.metafields.careInstructions} />
        </div>
      )}

      {product.metafields.story ? (
        <div>
          <h2 className="mb-4 font-serif text-xl text-navy-900">Craft Story</h2>

          <p className="leading-relaxed text-ink-muted">
            {product.metafields.story}
          </p>
        </div>
      ) : null}
    </div>
  );
}
