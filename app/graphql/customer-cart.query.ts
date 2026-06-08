
export const GET_CUSTOMER_CART_QUERY = `#graphql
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

export const SAVE_CUSTOMER_CART_MUTATION = `#graphql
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

export const DELETE_CUSTOMER_CART_MUTATION = `#graphql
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