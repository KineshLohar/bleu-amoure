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

import {
  getCartLineAttribute,
  isGiftBundleLine,
} from "./cart.utils";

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

function normalizeCart(cart: ShopifyCartResponse["cart"],  warnings: CartWarning[] = [],): Cart | null {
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
    warnings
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

    await setCartCookie(created.id);

    if (customerAccessToken) {
      await saveCustomerCartId(created.id);
    }

    return created;
  }

  const data = await storefrontMutation<CartMutationResponse>(
    CART_LINES_ADD_MUTATION,
    {
      cartId: cart.id,
      lines,
    },
  );

  const resultMutation = data.cartLinesAdd;

  if (!resultMutation) {
    throw new Error("Failed to add cart lines.");
  }

  throwUserErrors(resultMutation.userErrors);

  const next = normalizeCart(resultMutation.cart, resultMutation.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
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
      line.merchandise.id === input.merchandiseId &&
      !isGiftBundleLine(line),
  );

  if (existing) {
    return updateCartLine({
      lineId: existing.id,
      quantity: existing.quantity + (input.quantity ?? 1),
    });
  }

  const data = await storefrontMutation<CartMutationResponse>(
    CART_LINES_ADD_MUTATION,
    {
      cartId: cart.id,
      lines: [
        {
          merchandiseId: input.merchandiseId,
          quantity: input.quantity ?? 1,
        },
      ],
    },
  );

  const result = data.cartLinesAdd;

  if (!result) {
    throw new Error("Failed to add item to cart.");
  }

  throwUserErrors(result.userErrors);

  const next = normalizeCart(result.cart, result.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
  }

  await setCartCookie(next.id);

  const session = await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  return next;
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

  const data = await storefrontMutation<CartMutationResponse>(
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

  const result = data.cartLinesUpdate;

  if (!result) {
    throw new Error("Failed to update cart.");
  }

  throwUserErrors(result.userErrors);

  const next = normalizeCart(result.cart, result.warnings);

  if (!next) {
    throw new Error("Shopify did not return the updated cart.");
  }

  await setCartCookie(next.id);

  const session = await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  return next;
}

export async function updateCartLines(
  inputs: UpdateCartLinesInput[],
) {
  if (!inputs.length) {
    throw new Error("Cart lines are required.");
  }

  const cart = await restoreCart();

  if (!cart) {
    throw new Error("Cart not found.");
  }

  const data =
    await storefrontMutation<CartMutationResponse>(
      CART_LINES_UPDATE_MUTATION,
      {
        cartId: cart.id,
        lines: inputs.map((input) => ({
          id: input.lineId,
          quantity: input.quantity,
        })),
      },
    );

  const result = data.cartLinesUpdate;

  if (!result) {
    throw new Error(
      "Failed to update cart lines.",
    );
  }

  throwUserErrors(result.userErrors);

  const next = normalizeCart(result.cart, result.warnings);

  if (!next) {
    throw new Error(
      "Shopify did not return the updated cart.",
    );
  }

  await setCartCookie(next.id);

  const session =
    await getAuthenticatedSession();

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

  const data =
    await storefrontMutation<CartMutationResponse>(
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
      message:
        "We could not validate your cart.",
    };
  }

  if (result.userErrors.length) {
    throwUserErrors(result.userErrors);
  }

  const next = normalizeCart(
    result.cart,
    result.warnings,
  );

  if (!next) {
    return {
      ok: false as const,
      cart,
      checkoutUrl: null,
      message:
        "We could not validate your cart.",
    };
  }

  await setCartCookie(next.id);

  const session =
    await getAuthenticatedSession();

  if (session) {
    await saveCustomerCartId(next.id);
  }

  if (result.warnings.length) {
    return {
      ok: false as const,
      cart: next,
      checkoutUrl: null,
      message: result.warnings
        .map(
          (warning) =>
            warning.message,
        )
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