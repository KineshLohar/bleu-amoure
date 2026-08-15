/**
 * PRODUCT DETAIL GRAPHQL QUERIES — Bleu Amoure
 */

import {PRODUCT_CARD_FRAGMENT} from '../product';

// ─────────────────────────────────────────────────────────────
// Product detail
// ─────────────────────────────────────────────────────────────

export const PRODUCT_DETAIL_QUERY = `#graphql
  fragment ProductDetailMedia on MediaImage {
  id
  image {
    id
    url
    altText
    width
    height
  }
}

  fragment ProductDetailVariant on ProductVariant {
    id
    title
    sku

    availableForSale
    quantityAvailable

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

    image {
      id
      url
      altText
      width
      height
    }
  }

  query ProductDetail(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
  )
  @inContext(
    country: $country
    language: $language
  ) {
    product(handle: $handle) {
      id
      handle
      title
      vendor
      productType
      tags

      description
      descriptionHtml

      availableForSale

      seo {
        title
        description
      }

      media(first: 20) {
        nodes {
          ... on MediaImage {
            ...ProductDetailMedia
          }
        }
      }

      options {
        name
        optionValues {
          name
        }
      }

      variants(first: 100) {
        nodes {
          ...ProductDetailVariant
        }
      }

      collections(first: 10) {
        nodes {
          id
          title
          handle
        }
      }

      origin: metafield(
        namespace: "custom"
        key: "origin"
      ) {
        value
      }

      craftTime: metafield(
        namespace: "custom"
        key: "craft_time"
      ) {
        value
      }

      materials: metafield(
        namespace: "custom"
        key: "materials"
      ) {
        value
      }

      careInstructions: metafield(
        namespace: "custom"
        key: "care_instructions"
      ) {
        value
      }

      story: metafield(
        namespace: "custom"
        key: "story"
      ) {
        value
      }

      occasion: metafield(
        namespace: "custom"
        key: "occasion"
      ) {
        value
      }

      dimensions: metafield(
        namespace: "custom"
        key: "dimensions"
      ) {
        value
      }

      weight: metafield(
        namespace: "custom"
        key: "weight"
      ) {
        value
      }
    }
  }
` as const;

// ─────────────────────────────────────────────────────────────
// Related products
// ─────────────────────────────────────────────────────────────

export const RELATED_PRODUCTS_QUERY = `#graphql
  query RelatedProducts(
    $country: CountryCode
    $language: LanguageCode
    $collectionHandle: String!
    $first: Int!
  )
  @inContext(
    country: $country
    language: $language
  ) {
    collection(
      handle: $collectionHandle
    ) {
      products(
        first: $first
      ) {
        nodes {
          ...ProductCard
        }
      }
    }
  }

  ${PRODUCT_CARD_FRAGMENT}
` as const;