import type {
  Cart,
  CartLine,
} from "./cart.types";

export function getCartLineAttribute(
  line: CartLine,
  key: string,
) {
  return (
    line.attributes.find(
      (attribute) =>
        attribute.key === key,
    )?.value ?? ""
  );
}

export function isGiftBundleLine(
  line: CartLine,
) {
  const type =
    getCartLineAttribute(
      line,
      "_bundle_type",
    );

  const id =
    getCartLineAttribute(
      line,
      "_bundle_id",
    );

  return (
    Boolean(id) &&
    (type === "custom_gift" ||
      type === "curated_gift")
  );
}

export function getCartLineWarnings(
  cart: Cart | null,
  line: CartLine,
) {
  if (!cart?.warnings?.length) {
    return [];
  }

  return cart.warnings.filter(
    (warning) =>
      warning.target === line.id,
  );
}

export function getCartLineIssue(
  cart: Cart | null,
  line: CartLine,
) {
  const warnings =
    getCartLineWarnings(
      cart,
      line,
    );

  if (warnings.length) {
    return warnings
      .map(
        (warning) =>
          warning.message,
      )
      .join(" ");
  }

  if (
    !line.merchandise
      .availableForSale
  ) {
    return "This item is no longer available.";
  }

  if (
    line.merchandise
      .currentlyNotInStock
  ) {
    return "This item is currently out of stock.";
  }

  if (
    line.merchandise
      .quantityAvailable !== null &&
    line.quantity >
      line.merchandise
        .quantityAvailable
  ) {
    return `Only ${line.merchandise.quantityAvailable} available.`;
  }

  return null;
}

export function hasCartIssues(
  cart: Cart | null,
) {
  if (!cart || !cart.lines.length) {
    return false;
  }

  if (cart.warnings?.length) {
    return true;
  }

  return cart.lines.some(
    (line) =>
      !line.merchandise
        .availableForSale ||
      line.merchandise
        .currentlyNotInStock ||
      (
        line.merchandise
          .quantityAvailable !== null &&
        line.quantity >
          line.merchandise
            .quantityAvailable
      ),
  );
}

export function getStorefrontCartItemCount(
  cart: Cart | null,
) {
  if (!cart) {
    return 0;
  }

  const bundles =
    new Set<string>();

  let individualQuantity = 0;

  for (const line of cart.lines) {
    if (isGiftBundleLine(line)) {
      const bundleId =
        getCartLineAttribute(
          line,
          "_bundle_id",
        );

      if (bundleId) {
        bundles.add(bundleId);
      }

      continue;
    }

    individualQuantity +=
      line.quantity;
  }

  return (
    bundles.size +
    individualQuantity
  );
}