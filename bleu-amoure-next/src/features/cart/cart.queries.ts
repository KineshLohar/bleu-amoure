export const CART_FRAGMENT = `
  fragment CartFields on Cart {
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

        attributes {
          key
          value
        }

        merchandise {
          ... on ProductVariant {
            id
            title
            availableForSale
            currentlyNotInStock
            quantityAvailable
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
`;

export const CART_QUERY = `
  ${CART_FRAGMENT}

  query Cart($cartId: ID!) {
    cart(id: $cartId) {
      ...CartFields
    }
  }
`;

export const CART_CREATE_MUTATION = `
  ${CART_FRAGMENT}

  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        ...CartFields
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
        target
      }
    }
  }
`;

export const CART_LINES_ADD_MUTATION = `
  ${CART_FRAGMENT}

  mutation CartLinesAdd(
    $cartId: ID!
    $lines: [CartLineInput!]!
  ) {
    cartLinesAdd(
      cartId: $cartId
      lines: $lines
    ) {
      cart {
        ...CartFields
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
        target
      }
    }
  }
`;

export const CART_LINES_UPDATE_MUTATION = `
  ${CART_FRAGMENT}

  mutation CartLinesUpdate(
    $cartId: ID!
    $lines: [CartLineUpdateInput!]!
  ) {
    cartLinesUpdate(
      cartId: $cartId
      lines: $lines
    ) {
      cart {
        ...CartFields
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
        target
      }
    }
  }
`;

export const CART_LINES_REMOVE_MUTATION = `
  ${CART_FRAGMENT}

  mutation CartLinesRemove(
    $cartId: ID!
    $lineIds: [ID!]!
  ) {
    cartLinesRemove(
      cartId: $cartId
      lineIds: $lineIds
    ) {
      cart {
        ...CartFields
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
        target
      }
    }
  }
`;

export const CART_BUYER_IDENTITY_UPDATE_MUTATION = `
  ${CART_FRAGMENT}

  mutation CartBuyerIdentityUpdate(
    $cartId: ID!
    $buyerIdentity: CartBuyerIdentityInput!
  ) {
    cartBuyerIdentityUpdate(
      cartId: $cartId
      buyerIdentity: $buyerIdentity
    ) {
      cart {
        ...CartFields
      }

      userErrors {
        field
        message
      }

      warnings {
        code
        message
        target
      }
    }
  }
`;

export const CART_VARIANTS_QUERY = `
  query CartVariants($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        availableForSale
        currentlyNotInStock
        quantityAvailable
        product {
          title
        }
      }
    }
  }
`;