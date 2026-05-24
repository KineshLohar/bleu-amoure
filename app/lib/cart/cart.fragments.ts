export const CART_QUERY_FRAGMENT = `#graphql
  fragment Money on MoneyV2 {
    currencyCode
    amount
  }

  fragment CartLine on CartLine {
    id
    quantity
    attributes {
      key
      value
    }

    cost {
      totalAmount {
        ...Money
      }
      amountPerQuantity {
        ...Money
      }
      compareAtAmountPerQuantity {
        ...Money
      }
    }

    merchandise {
      ... on ProductVariant {
        id
        availableForSale
        title
        requiresShipping

        compareAtPrice {
          ...Money
        }

        price {
          ...Money
        }

        image {
          id
          url
          altText
          width
          height
        }

        product {
          id
          title
          handle
          vendor
        }

        selectedOptions {
          name
          value
        }
      }
    }

    parentRelationship {
      parent {
        id
      }
    }
  }

  fragment CartLineComponent on ComponentizableCartLine {
    id
    quantity
    attributes {
      key
      value
    }
    cost {
      totalAmount {
        ...Money
      }
      amountPerQuantity {
        ...Money
      }
      compareAtAmountPerQuantity {
        ...Money
      }
    }
    merchandise {
      ... on ProductVariant {
        id
        availableForSale
        compareAtPrice {
          ...Money
        }
        price {
          ...Money
        }
        requiresShipping
        title
        image {
          id
          url
          altText
          width
          height
        }
        product {
          handle
          title
          id
          vendor
        }
        selectedOptions {
          name
          value
        }
      }
    }
    lineComponents {
      ...CartLine
    }
  }

  fragment CartApiQuery on Cart {
    id
    updatedAt
    checkoutUrl
    totalQuantity
    note

    buyerIdentity {
      countryCode
      email
      phone

      customer {
        id
        email
        firstName
        lastName
        displayName
      }
    }

    appliedGiftCards {
      id
      lastCharacters

      amountUsed {
        ...Money
      }
    }

    lines(first: 100) {
        nodes {
          ... on CartLine {
            ...CartLine
          }
          ... on ComponentizableCartLine {
            ...CartLineComponent
          }
      }
    }

    cost {
      subtotalAmount {
        ...Money
      }

      totalAmount {
        ...Money
      }

      totalDutyAmount {
        ...Money
      }

      totalTaxAmount {
        ...Money
      }
    }

    attributes {
      key
      value
    }

    discountCodes {
      code
      applicable
    }
  }
`;