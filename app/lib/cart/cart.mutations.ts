import {
  CART_QUERY_FRAGMENT,
} from './cart.fragments';

export const CART_CREATE_MUTATION = `#graphql
  mutation CartCreate(
    $lines: [CartLineInput!]
    $country: CountryCode
    $language: LanguageCode
    $buyerIdentity: CartBuyerIdentityInput
  )
  @inContext(
    country: $country
    language: $language
  ) {
    cartCreate(
      input: {
        lines: $lines
        buyerIdentity: $buyerIdentity
      }
    ) {
      cart {
        ...CartApiQuery
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }

  ${CART_QUERY_FRAGMENT}
`;

export const CART_LINES_ADD_MUTATION = `#graphql
  mutation CartLinesAdd(
    $cartId: ID!
    $lines: [CartLineInput!]!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    cartLinesAdd(
      cartId: $cartId
      lines: $lines
    ) {
      cart {
        ...CartApiQuery
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }

  ${CART_QUERY_FRAGMENT}
`;

export const CART_LINES_UPDATE_MUTATION = `#graphql
  mutation CartLinesUpdate(
    $cartId: ID!
    $lines: [CartLineUpdateInput!]!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    cartLinesUpdate(
      cartId: $cartId
      lines: $lines
    ) {
      cart {
        ...CartApiQuery
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }

  ${CART_QUERY_FRAGMENT}
`;

export const CART_LINES_REMOVE_MUTATION = `#graphql
  mutation CartLinesRemove(
    $cartId: ID!
    $lineIds: [ID!]!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    cartLinesRemove(
      cartId: $cartId
      lineIds: $lineIds
    ) {
      cart {
        ...CartApiQuery
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }

  ${CART_QUERY_FRAGMENT}
`;

export const CART_BUYER_IDENTITY_UPDATE_MUTATION = `#graphql
  mutation CartBuyerIdentityUpdate(
    $cartId: ID!
    $buyerIdentity: CartBuyerIdentityInput!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    cartBuyerIdentityUpdate(
      cartId: $cartId
      buyerIdentity: $buyerIdentity
    ) {
      cart {
        ...CartApiQuery
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }

  ${CART_QUERY_FRAGMENT}
`;

export const CART_DISCOUNT_CODES_UPDATE_MUTATION = `#graphql
  mutation CartDiscountCodesUpdate(
    $cartId: ID!
    $discountCodes: [String!]!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    cartDiscountCodesUpdate(
      cartId: $cartId
      discountCodes: $discountCodes
    ) {
      cart {
        ...CartApiQuery
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }

  ${CART_QUERY_FRAGMENT}
`;