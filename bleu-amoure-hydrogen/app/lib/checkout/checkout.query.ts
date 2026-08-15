export const CHECKOUT_VALIDATION_QUERY = `#graphql
query CheckoutValidation(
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

      availableForSale

      quantityAvailable

      currentlyNotInStock
    }
  }
}
`;