// features/collection/collection.query.ts

import { PRODUCT_CARD_FRAGMENT } from "@/features/product/product-card.fragment";

export const ALL_PRODUCTS_QUERY = `#graphql
  query AllProducts(
    $query: String
    $sortKey: ProductSortKeys
    $reverse: Boolean
    $first: Int
    $last: Int
    $after: String
    $before: String
    $country: CountryCode!
    $language: LanguageCode!
  ) @inContext(country: $country, language: $language) {
    products(
      query: $query
      sortKey: $sortKey
      reverse: $reverse
      first: $first
      last: $last
      after: $after
      before: $before
    ) {
      nodes {
        ...ProductCard
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }

  ${PRODUCT_CARD_FRAGMENT}
`;

export const COLLECTION_PRODUCTS_QUERY = `#graphql
  query CollectionProducts(
    $handle: String!
    $filters: [ProductFilter!]
    $sortKey: ProductCollectionSortKeys
    $reverse: Boolean
    $first: Int
    $last: Int
    $after: String
    $before: String
    $country: CountryCode!
    $language: LanguageCode!
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      title
      handle
      description

      image {
        url
        altText
        width
        height
      }

      seo {
        title
        description
      }

      philosophy: metafield(
        namespace: "custom"
        key: "philosophy"
      ) {
        value
      }

      subtitle: metafield(
        namespace: "custom"
        key: "subtitle"
      ) {
        value
      }

      products(
        filters: $filters
        sortKey: $sortKey
        reverse: $reverse
        first: $first
        last: $last
        after: $after
        before: $before
      ) {
        nodes {
          ...ProductCard
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
      }
    }
  }

  ${PRODUCT_CARD_FRAGMENT}
`;