import {
    customerAccountQuery,
  } from "@/lib/shopify/customer-account-client";
  
  import {
    getAuthenticatedSession,
  } from "@/features/customer/account-session";
  
  import type { WishlistItem } from "./wishlist.types";
  
  const WISHLIST_NAMESPACE = "custom";
  const WISHLIST_KEY = "wishlist";
  
  const CUSTOMER_WISHLIST_QUERY = `
    query CustomerWishlist {
      customer {
        id
  
        metafield(
          namespace: "${WISHLIST_NAMESPACE}"
          key: "${WISHLIST_KEY}"
        ) {
          value
        }
      }
    }
  `;
  
  const CUSTOMER_WISHLIST_SAVE_MUTATION = `
    mutation CustomerWishlistSave(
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
  `;
  
  type CustomerWishlistResponse = {
    customer: {
      id: string;
      metafield: {
        value: string;
      } | null;
    } | null;
  };
  
  type CustomerWishlistSaveResponse = {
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
  
  function formatUserErrors(
    errors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>,
  ) {
    if (!errors.length) {
      return null;
    }
  
    return errors
      .map((error) => {
        if (error.field?.length) {
          return `${error.field.join(".")}: ${error.message}`;
        }
  
        return error.message;
      })
      .join("\n");
  }
  
  function parseWishlist(value: string | null | undefined) {
    if (!value) {
      return [];
    }
  
    try {
      const parsed = JSON.parse(value);
  
      if (!Array.isArray(parsed)) {
        return [];
      }
  
      return parsed.filter(
        (item): item is WishlistItem =>
          item &&
          item.type === "variant" &&
          typeof item.variantId === "string" &&
          item.variantId.length > 0,
      );
    } catch {
      return [];
    }
  }
  
  async function getSession() {
    const session = await getAuthenticatedSession();
  
    if (!session) {
      throw new Error("CUSTOMER_NOT_AUTHENTICATED");
    }
  
    return session;
  }
  
  export async function getCustomerWishlist(): Promise<WishlistItem[]> {
    const session = await getSession();
  
    const data =
      await customerAccountQuery<CustomerWishlistResponse>(
        session.accessToken,
        CUSTOMER_WISHLIST_QUERY,
      );
  
    if (!data.customer) {
      throw new Error("CUSTOMER_NOT_FOUND");
    }
  
    return parseWishlist(
      data.customer.metafield?.value,
    );
  }
  
  export async function saveCustomerWishlist(
    items: WishlistItem[],
  ): Promise<WishlistItem[]> {
    const session = await getSession();
  
    const customerData =
      await customerAccountQuery<CustomerWishlistResponse>(
        session.accessToken,
        CUSTOMER_WISHLIST_QUERY,
      );
  
    if (!customerData.customer) {
      throw new Error("CUSTOMER_NOT_FOUND");
    }
  
    const data =
      await customerAccountQuery<CustomerWishlistSaveResponse>(
        session.accessToken,
        CUSTOMER_WISHLIST_SAVE_MUTATION,
        {
          metafields: [
            {
              ownerId: customerData.customer.id,
              namespace: WISHLIST_NAMESPACE,
              key: WISHLIST_KEY,
              type: "json",
              value: JSON.stringify(items),
            },
          ],
        },
      );
  
    const errors = formatUserErrors(
      data.metafieldsSet.userErrors,
    );
  
    if (errors) {
      throw new Error(errors);
    }
  
    return items;
  }