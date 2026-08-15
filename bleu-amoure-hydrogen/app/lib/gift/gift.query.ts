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
              ... on ProductVariant {
              id
              title
              availableForSale
              quantityAvailable
              currentlyNotInStock
              requiresShipping

              image {
                id
                url
                altText
                width
                height
              }

              price {
                amount
                currencyCode
              }

              compareAtPrice {
                amount
                currencyCode
              }

              selectedOptions {
                name
                value
              }

              product {
                id
                handle
                title
                vendor
                availableForSale
              }
            }
          }

          references(first: 20) {
            nodes {
              ... on ProductVariant {
                id
                title
                availableForSale
                quantityAvailable
                currentlyNotInStock
                requiresShipping

                image {
                  id
                  url
                  altText
                  width
                  height
                }

                price {
                  amount
                  currencyCode
                }

                compareAtPrice {
                  amount
                  currencyCode
                }

                selectedOptions {
                  name
                  value
                }

                product {
                  id
                  handle
                  title
                  vendor
                  availableForSale
                }
              }
            }
          }
        }
      }
    }
  }
` as const;

export const GIFT_BOX_BY_ID_QUERY = `#graphql
  query GiftBoxById(
    $id: ID!
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    metaobject(id: $id) {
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

          ... on ProductVariant {
            id
            title
            availableForSale
            quantityAvailable
            currentlyNotInStock
            requiresShipping

            image {
              id
              url
              altText
              width
              height
            }

            price {
              amount
              currencyCode
            }

            compareAtPrice {
              amount
              currencyCode
            }

            selectedOptions {
              name
              value
            }

            product {
              id
              handle
              title
              vendor
              availableForSale
            }
          }
        }

        references(first: 20) {
          nodes {
            ... on ProductVariant {
              id
              title
              availableForSale
              quantityAvailable
              currentlyNotInStock
              requiresShipping

              image {
                id
                url
                altText
                width
                height
              }

              price {
                amount
                currencyCode
              }

              compareAtPrice {
                amount
                currencyCode
              }

              selectedOptions {
                name
                value
              }

              product {
                id
                handle
                title
                vendor
                availableForSale
              }
            }
          }
        }
      }
    }
  }
` as const;

// export const GIFT_BOXES_QUERY = `#graphql
//   query GiftBoxes(
//     $country: CountryCode
//     $language: LanguageCode
//   )
//   @inContext(
//     country: $country
//     language: $language
//   ) {
//     metaobjects(
//       type: "gift_box"
//       first: 20
//     ) {
//       nodes {
//         id
//         handle

//         fields {
//           key
//           value
//           type

//           reference {
//             ... on MediaImage {
//               id
//               image {
//                 id
//                 url
//                 altText
//                 width
//                 height
//               }
//             }
//           }

//           references(first: 20) {
//             nodes {
//               ... on Product {
//                 id
//                 handle
//                 title
//                 availableForSale

//                 featuredImage {
//                   id
//                   url
//                   altText
//                   width
//                   height
//                 }

//                 priceRange {
//                   minVariantPrice {
//                     amount
//                     currencyCode
//                   }
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   }
// ` as const;
