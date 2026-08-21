export const GIFT_VARIANT_FIELDS = `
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
`;

export const GIFT_BOXES_QUERY = `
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
              ${GIFT_VARIANT_FIELDS}
            }
          }

          references(first: 20) {
            nodes {
              ... on ProductVariant {
                ${GIFT_VARIANT_FIELDS}
              }
            }
          }
        }
      }
    }
  }
`;

export const GIFT_BOX_BY_ID_QUERY = `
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
            ${GIFT_VARIANT_FIELDS}
          }
        }

        references(first: 20) {
          nodes {
            ... on ProductVariant {
              ${GIFT_VARIANT_FIELDS}
            }
          }
        }
      }
    }
  }
`;

export const CART_LINES_ADD_GIFT_MUTATION = `
  mutation CartLinesAddGift(
    $cartId: ID!
    $lines: [CartLineInput!]!
  ) {
    cartLinesAdd(
      cartId: $cartId
      lines: $lines
    ) {
      cart {
        id
        checkoutUrl
        totalQuantity

        buyerIdentity {
          countryCode
        }

        cost {
          subtotalAmount {
            amount
            currencyCode
          }

          totalAmount {
            amount
            currencyCode
          }

          totalDutyAmount {
            amount
            currencyCode
          }

          totalTaxAmount {
            amount
            currencyCode
          }
        }

        lines(first: 100) {
          nodes {
            id
            quantity

            merchandise {
              ... on ProductVariant {
                id
                title

                product {
                  id
                  title
                  handle

                  featuredImage {
                    url
                    altText
                    width
                    height
                  }
                }
              }
            }

            cost {
              amountPerQuantity {
                amount
                currencyCode
              }

              subtotalAmount {
                amount
                currencyCode
              }

              totalAmount {
                amount
                currencyCode
              }
            }
          }
        }
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }
`;

export const CART_LINES_UPDATE_GIFT_ATTRIBUTES_MUTATION = `
  mutation CartLinesUpdateGiftAttributes(
    $cartId: ID!
    $lines: [CartLineUpdateInput!]!
  ) {
    cartLinesUpdate(
      cartId: $cartId
      lines: $lines
    ) {
      cart {
        id
        checkoutUrl
        totalQuantity

        buyerIdentity {
          countryCode
        }

        cost {
          subtotalAmount {
            amount
            currencyCode
          }

          totalAmount {
            amount
            currencyCode
          }

          totalDutyAmount {
            amount
            currencyCode
          }

          totalTaxAmount {
            amount
            currencyCode
          }
        }

        lines(first: 100) {
          nodes {
            id
            quantity

            merchandise {
              ... on ProductVariant {
                id
                title

                product {
                  id
                  title
                  handle

                  featuredImage {
                    url
                    altText
                    width
                    height
                  }
                }
              }
            }

            cost {
              amountPerQuantity {
                amount
                currencyCode
              }

              subtotalAmount {
                amount
                currencyCode
              }

              totalAmount {
                amount
                currencyCode
              }
            }
          }
        }
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
      }
    }
  }
`;