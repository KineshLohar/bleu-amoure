
export const CURATED_GIFT_QUERY = `#graphql
  query CuratedGift(
    $id: ID!
    $country: CountryCodeß
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    node(id: $id) {
      ... on Metaobject {
        id
        handle

        fields {
          key
          value

          reference {
            ... on ProductVariant {
              id
              availableForSale
            }
          }
        }
      }
    }
  }
`;