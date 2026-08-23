import "server-only";

import { cookies } from "next/headers";

import { getAuthenticatedSession } from "@/features/customer/account-session";
import { getMarket } from "@/features/markets/market-cookie.server";

import {
  storefrontMutation,
  storefrontQuery,
} from "@/lib/shopify/storefront.server";

import { customerAccountQuery } from "@/lib/shopify/customer-account-client";

import {
  CART_BUYER_IDENTITY_UPDATE_MUTATION,
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_REMOVE_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_QUERY,
  CART_VARIANTS_QUERY,
} from "./cart.queries";

import type {
  AddCartItemInput,
  AddCartLinesInput,
  Cart,
  CartLine,
  CartWarning,
  UpdateCartLineInput,
  UpdateCartLinesInput,
} from "./cart.types";

import { getCartLineAttribute, isGiftBundleLine } from "./cart.utils";

const CART_COOKIE = "bleu-amoure-cart-id";

const CUSTOMER_CART_NAMESPACE = "custom";
const CUSTOMER_CART_KEY = "cart_id";

type ShopifyCartResponse = {
  cart: {
    id: string;
    checkoutUrl: string;
    totalQuantity: number;
    buyerIdentity: {
      countryCode: string | null;
    };
    cost: {
      subtotalAmount: {
        amount: string;
        currencyCode: string;
      };
      totalAmount: {
        amount: string;
        currencyCode: string;
      };
      totalDutyAmount: {
        amount: string;
        currencyCode: string;
      };
      totalTaxAmount: {
        amount: string;
        currencyCode: string;
      };
    };
    lines: {
      nodes: Cart["lines"];
    };
  } | null;
};

type CustomerCartResponse = {
  customer: {
    id: string;
    metafield: {
      value: string;
    } | null;
  } | null;
};

type CustomerCartSaveResponse = {
  metafieldsSet: {
    metafields: Array<{
      namespace: string;
      key: string;
      value: string;
    }>;

    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };
};

type CartMutationResponse = {
  cartCreate?: {
    cart: ShopifyCartResponse["cart"];
    userErrors: Array<{
      field: string[] | null;
      message: string;
    }>;
    warnings: CartWarning[];
  };

  cartLinesAdd?: {
    cart: ShopifyCartResponse["cart"];
    userErrors: Array<{
      field: string[] | null;
      message: string;
    }>;
    warnings: CartWarning[];
  };

  cartLinesUpdate?: {
    cart: ShopifyCartResponse["cart"];
    userErrors: Array<{
      field: string[] | null;
      message: string;
    }>;
    warnings: CartWarning[];
  };

  cartLinesRemove?: {
    cart: ShopifyCartResponse["cart"];
    userErrors: Array<{
      field: string[] | null;
      message: string;
    }>;
    warnings: CartWarning[];
  };

  cartBuyerIdentityUpdate?: {
    cart: ShopifyCartResponse["cart"];
    userErrors: Array<{
      field: string[] | null;
      message: string;
    }>;
    warnings: CartWarning[];
  };
};

function normalizeCart(
  cart: ShopifyCartResponse["cart"],
  warnings: CartWarning[] = [],
): Cart | null {
  if (!cart) {
    return null;
  }

  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity,
    buyerIdentity: cart.buyerIdentity,
    cost: cart.cost,
    lines: cart.lines.nodes,
    warnings,
  };
}

function throwUserErrors(
  errors: Array<{
    field: string[] | null;
    message: string;
  }>,
) {
  if (!errors.length) {
    return;
  }

  throw new Error(
    errors
      .map((error) => {
        if (error.field?.length) {
          return `${error.field.join(".")}: ${error.message}`;
        }

        return error.message;
      })
      .join("\n"),
  );
}

async function getCookieCartId() {
  const cookieStore = await cookies();

  return cookieStore.get(CART_COOKIE)?.value ?? null;
}

async function setCartCookie(cartId: string) {
  const cookieStore = await cookies();

  cookieStore.set({
    name: CART_COOKIE,
    value: cartId,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearCartCookie() {
  const cookieStore = await cookies();

  cookieStore.delete(CART_COOKIE);
}

async function getCustomerCartId() {
  const session = await getAuthenticatedSession();

  if (!session) {
    return null;
  }

  const data = await customerAccountQuery<CustomerCartResponse>(
    session.accessToken,
    `
      query CustomerCartReference {
        customer {
          id
          metafield(
            namespace: "${CUSTOMER_CART_NAMESPACE}"
            key: "${CUSTOMER_CART_KEY}"
          ) {
            value
          }
        }
      }
    `,
  );

  return data.customer?.metafield?.value ?? null;
}

async function saveCustomerCartId(cartId: string) {
  const session = await getAuthenticatedSession();

  if (!session) {
    return;
  }

  const customerData = await customerAccountQuery<CustomerCartResponse>(
    session.accessToken,
    `
      query CustomerCartCustomer {
        customer {
          id
        }
      }
    `,
  );

  if (!customerData.customer) {
    throw new Error("CUSTOMER_NOT_FOUND");
  }

  const data = await customerAccountQuery<CustomerCartSaveResponse>(
    session.accessToken,
    `
      mutation SaveCustomerCart(
        $metafields: [MetafieldsSetInput!]!
      ) {
        metafieldsSet(
          metafields: $metafields
        ) {
          metafields {
            namespace
            key
            value
          }

          userErrors {
            field
            message
            code
          }
        }
      }
    `,
    {
      metafields: [
        {
          ownerId: customerData.customer.id,
          namespace: CUSTOMER_CART_NAMESPACE,
          key: CUSTOMER_CART_KEY,
          type: "single_line_text_field",
          value: cartId,
        },
      ],
    },
  );

  const errors = data.metafieldsSet.userErrors;

  if (errors.length) {
    throw new Error(
      errors
        .map((error) => {
          if (error.field?.length) {
            return `${error.field.join(".")}: ${error.message}`;
          }

          return error.message;
        })
        .join("\n"),
    );
  }
}

async function getCartById(cartId: string) {
  const data = await storefrontQuery<ShopifyCartResponse>(CART_QUERY, {
    cartId,
  });

  return normalizeCart(data.cart);
}

async function getCustomerAccessToken() {
  const session = await getAuthenticatedSession();

  return session?.accessToken ?? null;
}

async function syncCartBuyerIdentity(cartId: string) {
  const session = await getAuthenticatedSession();

  if (!session) {
    return getCartById(cartId);
  }

  const market = await getMarket();

  const data = await storefrontMutation<CartMutationResponse>(
    CART_BUYER_IDENTITY_UPDATE_MUTATION,
    {
      cartId,
      buyerIdentity: {
        countryCode: market.countryCode,
        customerAccessToken: session.accessToken,
      },
    },
  );

  const result = data.cartBuyerIdentityUpdate;

  if (!result) {
    throw new Error("Failed to update cart buyer identity.");
  }

  throwUserErrors(result.userErrors);

  return normalizeCart(result.cart, result.warnings);
}

async function createCart(input: AddCartItemInput) {
  const market = await getMarket();
  const customerAccessToken = await getCustomerAccessToken();

  const buyerIdentity: {
    countryCode: string;
    customerAccessToken?: string;
  } = {
    countryCode: market.countryCode,
  };

  if (customerAccessToken) {
    buyerIdentity.customerAccessToken = customerAccessToken;
  }

  const data = await storefrontMutation<CartMutationResponse>(
    CART_CREATE_MUTATION,
    {
      input: {
        lines: [
          {
            merchandiseId: input.merchandiseId,
            quantity: input.quantity ?? 1,
          },
        ],
        buyerIdentity,
      },
    },
  );

  const result = data.cartCreate;

  if (!result) {
    throw new Error("Failed to create cart.");
  }

  throwUserErrors(result.userErrors);

  const cart = normalizeCart(result.cart, result.warnings);

  if (!cart) {
    throw new Error("Shopify did not return the created cart.");
  }

  if (result.warnings.length) {
    throw new Error(
      result.warnings.map((warning) => warning.message).join(" "),
    );
  }

  await setCartCookie(cart.id);

  if (customerAccessToken) {
    await saveCustomerCartId(cart.id);
  }

  return cart;
}

function getBundleId(line: CartLine) {
  return getCartLineAttribute(line, "_bundle_id");
}

function getBundleType(line: CartLine) {
  return getCartLineAttribute(line, "_bundle_type");
}

function getCartVariantQuantities(cart: Cart) {
  const quantities = new Map<string, number>();

  for (const line of cart.lines) {
    const variantId = line.merchandise.id;

    quantities.set(variantId, (quantities.get(variantId) ?? 0) + line.quantity);
  }

  return quantities;
}

async function validateCartLineAvailability(
  cart: Cart,
  inputs: AddCartLinesInput[],
): Promise<CartWarning | null> {
  const quantities = getCartVariantQuantities(cart);

  for (const input of inputs) {
    quantities.set(
      input.merchandiseId,
      (quantities.get(input.merchandiseId) ?? 0) +
        (input.quantity ?? 1),
    );
  }

  const variantIds = Array.from(
    new Set(inputs.map((input) => input.merchandiseId)),
  );

  const data =
    await storefrontQuery<CartVariantAvailabilityResponse>(
      CART_VARIANTS_QUERY,
      {
        ids: variantIds,
      },
    );

  const variants = new Map(
    data.nodes
      .filter(
        (
          variant,
        ): variant is NonNullable<
          CartVariantAvailabilityResponse["nodes"][number]
        > => Boolean(variant),
      )
      .map((variant) => [variant.id, variant]),
  );

  for (const input of inputs) {
    const variant = variants.get(input.merchandiseId);

    if (!variant) {
      return {
        code: "PRODUCT_UNAVAILABLE",
        target: input.merchandiseId,
        message: "This product is no longer available.",
      };
    }

    if (!variant.availableForSale) {
      return {
        code: "PRODUCT_UNAVAILABLE",
        target: input.merchandiseId,
        message: `${variant.product.title} is no longer available.`,
      };
    }

    if (variant.currentlyNotInStock) {
      return {
        code: "OUT_OF_STOCK",
        target: input.merchandiseId,
        message: `${variant.product.title} is currently out of stock.`,
      };
    }

    if (
      variant.quantityAvailable !== null &&
      (quantities.get(input.merchandiseId) ?? 0) >
        variant.quantityAvailable
    ) {
      return {
        code: "QUANTITY_EXCEEDED",
        target: input.merchandiseId,
        message: `${variant.product.title} has only ${variant.quantityAvailable} available unit.`,
      };
    }
  }

  return null;
}

type CartVariantAvailabilityResponse = {
  nodes: Array<{
    id: string;
    availableForSale: boolean;
    currentlyNotInStock: boolean;
    quantityAvailable: number | null;
    product: {
      title: string;
    };
  } | null>;
};

function getMergeKey(line: CartLine) {
  if (!isGiftBundleLine(line)) {
    return `standard:${line.merchandise.id}`;
  }

  return `bundle:${getBundleType(line)}:${getBundleId(line)}:${line.merchandise.id}`;
}

async function mergeCarts(customerCart: Cart, guestCart: Cart) {
  const customerLinesByKey = new Map<string, CartLine>();

  for (const line of customerCart.lines) {
    customerLinesByKey.set(getMergeKey(line), line);
  }

  const additions: AddCartLinesInput[] = [];

  const updates: Array<{
    id: string;
    quantity: number;
  }> = [];

  for (const guestLine of guestCart.lines) {
    const existing = customerLinesByKey.get(getMergeKey(guestLine));

    if (existing) {
      updates.push({
        id: existing.id,
        quantity: existing.quantity + guestLine.quantity,
      });

      continue;
    }

    additions.push({
      merchandiseId: guestLine.merchandise.id,
      quantity: guestLine.quantity,
      attributes: guestLine.attributes,
    });
  }

  let merged = customerCart;

  if (additions.length) {
    const data = await storefrontMutation<CartMutationResponse>(
      CART_LINES_ADD_MUTATION,
      {
        cartId: customerCart.id,
        lines: additions,
      },
    );

    const result = data.cartLinesAdd;

    if (!result) {
      throw new Error("Failed to merge cart items.");
    }

    throwUserErrors(result.userErrors);

    const next = normalizeCart(result.cart);

    if (next) {
      merged = next;
    }
  }

  if (updates.length) {
    const data = await storefrontMutation<CartMutationResponse>(
      CART_LINES_UPDATE_MUTATION,
      {
        cartId: merged.id,
        lines: updates,
      },
    );

    const result = data.cartLinesUpdate;

    if (!result) {
      throw new Error("Failed to merge cart quantities.");
    }

    throwUserErrors(result.userErrors);

    const next = normalizeCart(result.cart);

    if (next) {
      merged = next;
    }
  }

  const synced = await syncCartBuyerIdentity(merged.id);

  const resultSync = synced ?? merged;

  await setCartCookie(resultSync.id);

  await saveCustomerCartId(resultSync.id);

  return resultSync;
}

export async function getInitialCart() {
  const cookieCartId = await getCookieCartId();

  if (cookieCartId) {
    const cart = await getCartById(cookieCartId);

    if (cart) {
      return cart;
    }
  }

  const customerCartId = await getCustomerCartId();

  if (!customerCartId) {
    return null;
  }

  return getCartById(customerCartId);
}

export async function restoreCart() {
  const session = await getAuthenticatedSession();

  const guestCartId = await getCookieCartId();

  const customerCartId = session ? await getCustomerCartId() : null;

  const guestCart = guestCartId ? await getCartById(guestCartId) : null;

  const customerCart = customerCartId
    ? await getCartById(customerCartId)
    : null;

  if (!guestCart && !customerCart) {
    return null;
  }

  if (!session) {
    if (!guestCart) {
      return null;
    }

    const synced = await syncCartBuyerIdentity(guestCart.id);

    if (!synced) {
      return guestCart;
    }

    await setCartCookie(synced.id);

    return synced;
  }

  if (!guestCart && customerCart) {
    const synced = await syncCartBuyerIdentity(customerCart.id);

    if (!synced) {
      return customerCart;
    }

    await setCartCookie(synced.id);
    await saveCustomerCartId(synced.id);

    return synced;
  }

  if (guestCart && !customerCart) {
    const synced = await syncCartBuyerIdentity(guestCart.id);

    if (!synced) {
      return guestCart;
    }

    await setCartCookie(synced.id);
    await saveCustomerCartId(synced.id);

    return synced;
  }

  if (guestCart && customerCart && guestCart.id === customerCart.id) {
    const synced = await syncCartBuyerIdentity(customerCart.id);

    if (!synced) {
      return customerCart;
    }

    await setCartCookie(synced.id);
    await saveCustomerCartId(synced.id);

    return synced;
  }

  const merged = await mergeCarts(customerCart!, guestCart!);

  const synced = await syncCartBuyerIdentity(merged.id);

  if (!synced) {
    return merged;
  }

  await setCartCookie(synced.id);
  await saveCustomerCartId(synced.id);

  return synced;
}

export async function addCartLines(lines: AddCartLinesInput[]) {
  if (!lines.length) {
    throw new Error("Cart lines are required.");
  }

  const cart = await restoreCart();

  if (!cart) {
    const market = await getMarket();
    const customerAccessToken = await getCustomerAccessToken();

    const buyerIdentity: {
      countryCode: string;
      customerAccessToken?: string;
    } = {
      countryCode: market.countryCode,
    };

    if (customerAccessToken) {
      buyerIdentity.customerAccessToken = customerAccessToken;
    }

    const data = await storefrontMutation<CartMutationResponse>(
      CART_CREATE_MUTATION,
      {
        input: {
          lines,
          buyerIdentity,
        },
      },
    );

    const result = data.cartCreate;

    if (!result) {
      throw new Error("Failed to create cart.");
    }

    throwUserErrors(result.userErrors);

    const created = normalizeCart(result.cart, result.warnings);

    if (!created) {
      throw new Error("Shopify did not return the created cart.");
    }

    if (result.warnings.length) {
      throw new Error(
        result.warnings.map((warning) => warning.message).join(" "),
      );
    }

    await setCartCookie(created.id);

    if (customerAccessToken) {
      await saveCustomerCartId(created.id);
    }

    return created;
  }

  const warning = await validateCartLineAvailability(cart, lines);

  if (warning) {
    return {
      ...cart,
      warnings: [warning],
    };
  }

  const data = await storefrontMutation<CartMutationResponse>(
    CART_LINES_ADD_MUTATION,
    {
      cartId: cart.id,
      lines,
    },
  );

  const result = data.cartLinesAdd;

  if (!result) {
    throw new Error("Failed to add cart lines.");
  }

  throwUserErrors(result.userErrors);

  const next = normalizeCart(result.cart, result.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
  }

  if (result.warnings.length) {
    throw new Error(
      result.warnings.map((warning) => warning.message).join(" "),
    );
  }

  await setCartCookie(next.id);

  const session = await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  return next;
}

export async function addCartItem(input: AddCartItemInput) {
  if (
    !input.merchandiseId ||
    (input.quantity !== undefined && input.quantity < 1)
  ) {
    throw new Error("Invalid cart item.");
  }

  const cart = await restoreCart();

  if (!cart) {
    return createCart(input);
  }

  const existing = cart.lines.find(
    (line) =>
      line.merchandise.id === input.merchandiseId && !isGiftBundleLine(line),
  );

  if (existing) {
    return updateCartLine({
      lineId: existing.id,
      quantity: existing.quantity + (input.quantity ?? 1),
    });
  }

  return addCartLines([
    {
      merchandiseId: input.merchandiseId,
      quantity: input.quantity ?? 1,
    },
  ]);
}

export async function updateCartLine(input: UpdateCartLineInput) {
  if (!input.lineId || input.quantity < 0) {
    throw new Error("Invalid cart quantity.");
  }

  const cart = await restoreCart();

  if (!cart) {
    return null;
  }

  if (input.quantity === 0) {
    return removeCartLine(input.lineId);
  }

  const line = cart.lines.find((item) => item.id === input.lineId);

  if (!line) {
    throw new Error("Cart line not found.");
  }

  const variantId = line.merchandise.id;

  const currentVariantQuantity = cart.lines.reduce(
    (total, item) =>
      item.merchandise.id === variantId ? total + item.quantity : total,
    0,
  );

  const requestedVariantQuantity =
    currentVariantQuantity - line.quantity + input.quantity;

  const data = await storefrontQuery<CartVariantAvailabilityResponse>(
    CART_VARIANTS_QUERY,
    {
      ids: [variantId],
    },
  );

  const variant = data.nodes[0];

  if (!variant) {
    cart.warnings = [
      {
        code: "PRODUCT_UNAVAILABLE",
        target: line.id,
        message: "This product is no longer available.",
      },
    ];

    return cart;
  }

  if (!variant.availableForSale) {
    cart.warnings = [
      {
        code: "PRODUCT_UNAVAILABLE",
        target: line.id,
        message: `${variant.product.title} is no longer available.`,
      },
    ];

    return cart;
  }

  if (variant.currentlyNotInStock) {
    cart.warnings = [
      {
        code: "OUT_OF_STOCK",
        target: line.id,
        message: `${variant.product.title} is currently out of stock.`,
      },
    ];

    return cart;
  }

  if (
    variant.quantityAvailable !== null &&
    requestedVariantQuantity > variant.quantityAvailable
  ) {
    cart.warnings = [
      {
        code: "QUANTITY_EXCEEDED",
        target: line.id,
        message: `${variant.product.title} has only ${variant.quantityAvailable} available unit.`,
      },
    ];

    return cart;
  }

  const result = await storefrontMutation<CartMutationResponse>(
    CART_LINES_UPDATE_MUTATION,
    {
      cartId: cart.id,
      lines: [
        {
          id: input.lineId,
          quantity: input.quantity,
        },
      ],
    },
  );

  const mutation = result.cartLinesUpdate;

  if (!mutation) {
    throw new Error("Failed to update cart.");
  }

  throwUserErrors(mutation.userErrors);

  const next = normalizeCart(mutation.cart, mutation.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
  }

  if (mutation.warnings.length) {
    throw new Error(
      mutation.warnings.map((warning) => warning.message).join(" "),
    );
  }

  await setCartCookie(next.id);

  const session = await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  return next;
}

export async function updateCartLines(inputs: UpdateCartLinesInput[]) {
  if (!inputs.length) {
    throw new Error("Cart lines are required.");
  }

  const cart = await restoreCart();

  if (!cart) {
    throw new Error("Cart not found.");
  }

  const nextQuantities = new Map(
    cart.lines.map((line) => [line.id, line.quantity]),
  );

  for (const input of inputs) {
    if (input.quantity < 1) {
      throw new Error("Invalid cart quantity.");
    }

    if (!nextQuantities.has(input.lineId)) {
      throw new Error("Cart line not found.");
    }

    nextQuantities.set(input.lineId, input.quantity);
  }

  const variantQuantities = new Map<string, number>();

  for (const line of cart.lines) {
    const quantity = nextQuantities.get(line.id) ?? line.quantity;

    variantQuantities.set(
      line.merchandise.id,
      (variantQuantities.get(line.merchandise.id) ?? 0) + quantity,
    );
  }

  const variantIds = Array.from(
    new Set(
      inputs
        .map((input) => {
          const line = cart.lines.find((item) => item.id === input.lineId);

          return line?.merchandise.id;
        })
        .filter(Boolean) as string[],
    ),
  );

  const data = await storefrontQuery<CartVariantAvailabilityResponse>(
    CART_VARIANTS_QUERY,
    {
      ids: variantIds,
    },
  );

  for (const variant of data.nodes) {
    if (!variant) {
      const next = {
        ...cart,
        warnings: [
          {
            code: "PRODUCT_UNAVAILABLE",
            target: "cart",
            message: "One of the products in your cart is no longer available.",
          },
        ],
      };

      return next;
    }

    const requestedQuantity = variantQuantities.get(variant.id) ?? 0;

    const affectedLine = cart.lines.find(
      (line) => line.merchandise.id === variant.id,
    );

    if (!variant.availableForSale) {
      return {
        ...cart,
        warnings: [
          {
            code: "PRODUCT_UNAVAILABLE",
            target: affectedLine?.id ?? "cart",
            message: `${variant.product.title} is no longer available.`,
          },
        ],
      };
    }

    if (variant.currentlyNotInStock) {
      return {
        ...cart,
        warnings: [
          {
            code: "OUT_OF_STOCK",
            target: affectedLine?.id ?? "cart",
            message: `${variant.product.title} is currently out of stock.`,
          },
        ],
      };
    }

    if (
      variant.quantityAvailable !== null &&
      requestedQuantity > variant.quantityAvailable
    ) {
      return {
        ...cart,
        warnings: [
          {
            code: "QUANTITY_EXCEEDED",
            target: affectedLine?.id ?? "cart",
            message: `${variant.product.title} has only ${variant.quantityAvailable} available unit.`,
          },
        ],
      };
    }
  }

  const result = await storefrontMutation<CartMutationResponse>(
    CART_LINES_UPDATE_MUTATION,
    {
      cartId: cart.id,
      lines: inputs.map((input) => ({
        id: input.lineId,
        quantity: input.quantity,
      })),
    },
  );

  const mutation = result.cartLinesUpdate;

  if (!mutation) {
    throw new Error("Failed to update cart lines.");
  }

  throwUserErrors(mutation.userErrors);

  const next = normalizeCart(mutation.cart, mutation.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
  }

  if (mutation.warnings.length) {
    throw new Error(
      mutation.warnings.map((warning) => warning.message).join(" "),
    );
  }

  await setCartCookie(next.id);

  const session = await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  return next;
}

export async function removeCartLines(lineIds: string[]) {
  if (!lineIds.length) {
    throw new Error("Cart line ids are required.");
  }

  const cart = await restoreCart();

  if (!cart) {
    return null;
  }

  const data = await storefrontMutation<CartMutationResponse>(
    CART_LINES_REMOVE_MUTATION,
    {
      cartId: cart.id,
      lineIds,
    },
  );

  const result = data.cartLinesRemove;

  if (!result) {
    throw new Error("Failed to remove cart lines.");
  }

  throwUserErrors(result.userErrors);

  const next = normalizeCart(result.cart, result.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
  }

  await setCartCookie(next.id);

  const customerAccessToken = await getCustomerAccessToken();

  if (customerAccessToken) {
    await saveCustomerCartId(next.id);
  }

  return next;
}

export async function removeCartLine(lineId: string) {
  return removeCartLines([lineId]);
}

export async function prepareCheckout() {
  const cart = await restoreCart();

  if (!cart || !cart.lines.length) {
    return {
      ok: false as const,
      cart: null,
      checkoutUrl: null,
      message: "Your cart is empty.",
    };
  }

  const data = await storefrontMutation<CartMutationResponse>(
    CART_LINES_UPDATE_MUTATION,
    {
      cartId: cart.id,
      lines: cart.lines.map((line) => ({
        id: line.id,
        quantity: line.quantity,
      })),
    },
  );

  const result = data.cartLinesUpdate;

  if (!result) {
    return {
      ok: false as const,
      cart,
      checkoutUrl: null,
      message: "We could not validate your cart.",
    };
  }

  if (result.userErrors.length) {
    throwUserErrors(result.userErrors);
  }

  const next = normalizeCart(result.cart, result.warnings);

  if (!next) {
    return {
      ok: false as const,
      cart,
      checkoutUrl: null,
      message: "We could not validate your cart.",
    };
  }

  await setCartCookie(next.id);

  const session = await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  if (result.warnings.length) {
    return {
      ok: false as const,
      cart: next,
      checkoutUrl: null,
      message: result.warnings
        .map((warning) => warning.message)
        .join(" "),
    };
  }

  return {
    ok: true as const,
    cart: next,
    checkoutUrl: next.checkoutUrl,
    message: null,
  };
}
