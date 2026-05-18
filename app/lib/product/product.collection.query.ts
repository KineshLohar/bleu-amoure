import {PRODUCT_CARD_FRAGMENT} from './product';

export const COLLECTION_PRODUCTS_QUERY = `#graphql
  query CollectionProducts(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
    $filters: [ProductFilter!]
    $sortKey: ProductCollectionSortKeys
    $reverse: Boolean
    $first: Int
    $last: Int
    $after: String
    $before: String
  )
  @inContext(
    country: $country
    language: $language
  ) {
    collection(handle: $handle) {
      id
      title
      handle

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
` as const;

export const ALL_PRODUCTS_QUERY = `#graphql
  query AllProducts(
    $country: CountryCode
    $language: LanguageCode
    $query: String
    $sortKey: ProductSortKeys
    $reverse: Boolean
    $first: Int
    $last: Int
    $after: String
    $before: String
  )
  @inContext(
    country: $country
    language: $language
  ) {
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
` as const;