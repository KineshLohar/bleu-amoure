import {
    CART_QUERY_FRAGMENT,
  } from './cart.fragments';
  
  export const GET_CART_QUERY = `#graphql
    query GetCart(
      $cartId: ID!
      $country: CountryCode
      $language: LanguageCode
    )
    @inContext(
      country: $country
      language: $language
    ) {
      cart(id: $cartId) {
        ...CartApiQuery
      }
    }
  
    ${CART_QUERY_FRAGMENT}
  `;
  
  export const GET_VARIANT_QUERY = `#graphql
    query GetVariant(
      $variantId: ID!
      $country: CountryCode
      $language: LanguageCode
    )
    @inContext(
      country: $country
      language: $language
    ) {
      node(id: $variantId) {
        ... on ProductVariant {
          id
          availableForSale
          quantityAvailable
          currentlyNotInStock
          requiresShipping
        }
      }
    }
  `;