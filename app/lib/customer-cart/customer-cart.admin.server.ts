import type { RouteContext } from '~/lib/types/route-context';
import { adminGraphQL } from '../shopify/admin.server';

// interface AdminGraphQLResponse<T> {
//   data?: T;
//   errors?: unknown[];
// }

// async function adminGraphQL<T>(
//   context: RouteContext,
//   query: string,
//   variables?: Record<string, unknown>,
// ): Promise<T> {
//   const response = await fetch(
//     `${context.env.PUBLIC_STORE_DOMAIN}/admin/api/2025-07/graphql.json`,
//     {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'X-Shopify-Access-Token':
//           context.env.SHOPIFY_ADMIN_API_ACCESS_TOKEN,
//       },
//       body: JSON.stringify({
//         query,
//         variables,
//       }),
//     },
//   );

//   const json =
//     (await response.json()) as AdminGraphQLResponse<T>;

//   if (json.errors?.length) {
//     throw new Error(
//       JSON.stringify(json.errors),
//     );
//   }

//   if (!json.data) {
//     throw new Error(
//       'Admin API returned no data',
//     );
//   }

//   return json.data;
// }

const GET_CUSTOMER_CART_QUERY = `#graphql
query GetCustomerCart(
  $customerId: ID!
) {
  customer(id: $customerId) {
    id

    metafield(
      namespace: "custom"
      key: "active_cart_id"
    ) {
      value
    }
  }
}
`;

const SAVE_CUSTOMER_CART_MUTATION = `#graphql
mutation SaveCustomerCart(
  $customerId: ID!
  $cartId: String!
) {
  metafieldsSet(
    metafields: [
      {
        ownerId: $customerId
        namespace: "custom"
        key: "active_cart_id"
        type: "single_line_text_field"
        value: $cartId
      }
    ]
  ) {
    metafields {
      id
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

const DELETE_CUSTOMER_CART_MUTATION = `#graphql
mutation DeleteCustomerCart(
  $customerId: ID!
) {
  metafieldsSet(
    metafields: [
      {
        ownerId: $customerId
        namespace: "custom"
        key: "active_cart_id"
        type: "single_line_text_field"
        value: ""
      }
    ]
  ) {
    userErrors {
      field
      message
      code
    }
  }
}
`;

export async function getCustomerCartMetafield(
  context: RouteContext,
  customerId: string,
) {
  return adminGraphQL<{
    customer: {
      metafield: {
        value: string;
      } | null;
    } | null;
  }>(
    context,
    GET_CUSTOMER_CART_QUERY,
    {
      customerId,
    },
  );
}

export async function saveCustomerCartMetafield(
  context: RouteContext,
  customerId: string,
  cartId: string,
) {
  return adminGraphQL(
    context,
    SAVE_CUSTOMER_CART_MUTATION,
    {
      customerId,
      cartId,
    },
  );
}

export async function clearCustomerCartMetafield(
  context: RouteContext,
  customerId: string,
) {
  return adminGraphQL(
    context,
    DELETE_CUSTOMER_CART_MUTATION,
    {
      customerId,
    },
  );
}