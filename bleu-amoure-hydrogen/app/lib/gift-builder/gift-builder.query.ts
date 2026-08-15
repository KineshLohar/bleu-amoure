export const GIFT_BUILDER_PRODUCTS_QUERY = `#graphql
query GiftBuilderProducts(
  $country: CountryCode
  $language: LanguageCode
  $first: Int!
  $after: String
  $query: String
) @inContext(
  country: $country
  language: $language
) {
  products(
    first: $first
    after: $after
    query: $query
    sortKey: RELEVANCE
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }

    nodes {
      id
      handle
      title
      vendor
      productType
      tags
      availableForSale

      featuredImage {
        id
        url
        altText
        width
        height
      }

      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }

      variants(first: 20) {
        nodes {
          id
          title
          availableForSale
          quantityAvailable

          price {
            amount
            currencyCode
          }

          selectedOptions {
            name
            value
          }
        }
      }
    }
  }
}
`;