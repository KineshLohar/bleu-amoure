export const GIFT_BOXES_QUERY = `#graphql
  query GiftBoxes(
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    metaobjects(
      type: "gift_box"
      first: 20
    ) {
      nodes {
        id
        handle

        fields {
          key
          value
          type

          reference {
            ... on MediaImage {
              id
              image {
                id
                url
                altText
                width
                height
              }
            }
          }

          references(first: 20) {
            nodes {
              ... on Product {
                id
                handle
                title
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
              }
            }
          }
        }
      }
    }
  }
` as const;
