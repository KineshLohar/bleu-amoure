export const CUSTOMER_WISHLIST_QUERY = `#graphql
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

export const SAVE_WISHLIST_MUTATION = `#graphql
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