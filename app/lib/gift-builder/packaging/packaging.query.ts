export const GIFT_PACKAGING_QUERY = `#graphql
query GiftPackaging(
  $country: CountryCode
  $language: LanguageCode
) @inContext(
  country: $country
  language: $language
) {
  metaobjects(
    type: "gift_packaging"
    first: 20
  ) {
    nodes {
      id
      handle

      fields {
        key
        value

        reference {
          ... on MediaImage {
            id
            image {
              url
              altText
              width
              height
            }
          }
        }
      }
    }
  }
}
`;