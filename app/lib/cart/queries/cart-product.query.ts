import {gql} from 'graphql-tag';

export const CART_VARIANTS_QUERY = `#graphql
  query CartVariants(
    $ids: [ID!]!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        title
        availableForSale
        quantityAvailable

        price {
          amount
          currencyCode
        }

        image {
          url
          altText
        }

        product {
          id
          title
          handle
        }
      }
    }
  }
`;