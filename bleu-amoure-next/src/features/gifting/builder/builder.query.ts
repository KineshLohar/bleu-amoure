export const GIFT_BUILDER_PRODUCTS_QUERY = `
  query GiftBuilderProducts(
    $first: Int!
    $after: String
    $query: String
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
    country: $country
    language: $language
  ) {
    products(
      first: $first
      after: $after
      query: $query
      sortKey: RELEVANCE
    ) {
      pageInfo {
        hasNextPage
        endCursor
      }

      nodes {
        id
        handle
        title
        vendor
        productType
        availableForSale

        featuredImage {
          id
          url
          altText
          width
          height
        }

        variants(first: 20) {
          nodes {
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
              productType
              availableForSale
            }
          }
        }
      }
    }
  }
`;

export const GIFT_BUILDER_PACKAGING_QUERY = `
  query GiftBuilderPackaging(
    $country: CountryCode
    $language: LanguageCode
  )
  @inContext(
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
                productType
                availableForSale
              }
            }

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
        }
      }
    }
  }
`;

export const GIFT_BUILDER_REVIEW_QUERY = `
  query GiftBuilderReview(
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
          productType
          availableForSale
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
          productType
          availableForSale
        }
      }
    }
  }
`;