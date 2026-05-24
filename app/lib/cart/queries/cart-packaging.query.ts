
export const PACKAGING_QUERY = `#graphql
  query Packaging(
    $id: ID!
    $country: CountryCode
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