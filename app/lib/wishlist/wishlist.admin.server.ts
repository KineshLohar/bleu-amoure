import { adminGraphQL } from "../shopify/admin.server";
import type { RouteContext } from "../types/route-context";

const CUSTOMER_WISHLIST_QUERY = `#graphql
  query CustomerWishlist(
    $customerId: ID!
  ) {
    customer(
      id: $customerId
    ) {
      id
  
      metafield(
        namespace: "custom"
        key: "wishlist"
      ) {
        value
      }
    }
  }
  `;

const SAVE_WISHLIST_MUTATION = `#graphql
  mutation SaveWishlist(
    $customerId: ID!
    $wishlist: String!
  ) {
    metafieldsSet(
      metafields: [
        {
          ownerId: $customerId
          namespace: "custom"
          key: "wishlist"
          type: "json"
          value: $wishlist
        }
      ]
    ) {
      metafields {
        id
        key
        namespace
        value
      }
  
      userErrors {
        field
        message
      }
    }
  }
  `;

interface CustomerWishlistResponse {
    customer: {
        id: string;

        metafield: {
            value: string;
        } | null;
    } | null;
}

interface SaveWishlistResponse {
    metafieldsSet: {
        metafields: Array<{
            id: string;
            value: string;
        }>;

        userErrors: Array<{
            field?: string[];
            message: string;
            code?: string;
        }>;
    };
}

export async function getWishlistMetafield(
    context: RouteContext,
    customerId: string,
) {
    return adminGraphQL<
        CustomerWishlistResponse
    >(
        context,
        CUSTOMER_WISHLIST_QUERY,
        {
            customerId,
        },
    );
}

export async function saveWishlistMetafield(
    context: RouteContext,
    customerId: string,
    wishlist: string,
) {
    return adminGraphQL<
        SaveWishlistResponse
    >(
        context,
        SAVE_WISHLIST_MUTATION,
        {
            customerId,
            wishlist,
        },
    );
}