import type { Cart, CartLine } from "./cart.types";

export function getCartLineAttribute(
  line: CartLine,
  key: string,
) {
  return (
    line.attributes.find(
      (attribute) => attribute.key === key,
    )?.value ?? ""
  );
}

export function isGiftBundleLine(line: CartLine) {
  const type = getCartLineAttribute(
    line,
    "_bundle_type",
  );

  const id = getCartLineAttribute(
    line,
    "_bundle_id",
  );

  return (
    Boolean(id) &&
    (type === "custom_gift" ||
      type === "curated_gift")
  );
}

export function getStorefrontCartItemCount(
  cart: Cart | null,
) {
  if (!cart) {
    return 0;
  }

  const bundles = new Set<string>();
  let individualQuantity = 0;

  for (const line of cart.lines) {
    if (isGiftBundleLine(line)) {
      const bundleId = getCartLineAttribute(
        line,
        "_bundle_id",
      );

      if (bundleId) {
        bundles.add(bundleId);
      }

      continue;
    }

    individualQuantity += line.quantity;
  }

  return bundles.size + individualQuantity;
}