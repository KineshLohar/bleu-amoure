export const WISHLIST_PRODUCTS_QUERY = `#graphql
query WishlistProducts(
  $country: CountryCode
  $language: LanguageCode
  $ids: [ID!]!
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

      image {
        url
        altText
      }

      price {
        amount
        currencyCode
      }

      product {
        id
        handle
        title
      }
    }
  }
}
`;