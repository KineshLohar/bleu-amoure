export const GIFT_REVIEW_QUERY = `#graphql
query GiftReview(
  $variantIds: [ID!]!
  $packagingVariantId: ID!
  $country: CountryCode
  $language: LanguageCode
)
@inContext(
  country: $country
  language: $language
) {
  nodes(ids: $variantIds) {
    ... on ProductVariant {
      id
      title

      availableForSale
      quantityAvailable

      price {
        amount
        currencyCode
      }

      image {
        url
        altText
      }

      product {
        id
        handle
        title
        productType
      }
    }
  }

  packaging: node(
    id: $packagingVariantId
  ) {
    ... on ProductVariant {
      id
      title

      availableForSale
      quantityAvailable
      currentlyNotInStock

      image {
        url
        altText
      }

      price {
        amount
        currencyCode
      }

      compareAtPrice {
        amount
        currencyCode
      }

      product {
        id
        title
        handle
        availableForSale
      }
    }
  }
}
`;