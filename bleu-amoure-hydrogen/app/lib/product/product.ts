export const PRODUCT_CARD_FRAGMENT = `#graphql
  fragment ProductCard on Product {
    id
    title
    handle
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
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
  }
` as const;

export const HOMEPAGE_BESTSELLERS_QUERY = `#graphql
  query HomepageBestsellers(
    $country: CountryCode
    $language: LanguageCode
    $first: Int!
    $query: String!
  )
  @inContext(
    country: $country
    language: $language
  ) {
    products(
      first: $first
      query: $query
      sortKey: BEST_SELLING
    ) {
      nodes {
        ...ProductCard
      }
    }
  }

  ${PRODUCT_CARD_FRAGMENT}
` as const;

export const HOMEPAGE_BESTSELLERS_FALLBACK_QUERY = `#graphql
  query HomepageBestsellersFallback(
    $country: CountryCode
    $language: LanguageCode
    $first: Int!
  )
  @inContext(
    country: $country
    language: $language
  ) {
    products(
      first: $first
      sortKey: BEST_SELLING
    ) {
      nodes {
        ...ProductCard
      }
    }
  }

  ${PRODUCT_CARD_FRAGMENT}
` as const;


// /**
//  * STOREFRONT PRODUCT QUERIES — Bleu Amoure
//  *
//  * GraphQL fragments and queries for Shopify Storefront API.
//  * Fetch exactly what ProductCard needs. Nothing more.
//  *
//  * SETUP IN SHOPIFY ADMIN:
//  *   To use tag-based bestsellers:
//  *   1. Go to Shopify Admin → Products
//  *   2. Select any product you want to feature
//  *   3. In the Tags field, add: bestseller
//  *   4. Save
//  *   The query will automatically pick them up.
//  */

// // ── Reusable fragment ─────────────────────────────────────────────────────────
// // Shared across all product queries — only fields ProductCard uses

// export const PRODUCT_CARD_FRAGMENT = `#graphql
//   fragment ProductCard on Product {
//     id
//     title
//     handle
//     vendor
//     productType
//     tags
//     availableForSale
//     priceRange {
//       minVariantPrice {
//         amount
//         currencyCode
//       }
//     }
//     compareAtPriceRange {
//       minVariantPrice {
//         amount
//         currencyCode
//       }
//     }
//     images(first: 2) {
//       nodes {
//         id
//         url
//         altText
//         width
//         height
//       }
//     }
//   }
// `;

// // ── Bestsellers by tag (primary strategy) ─────────────────────────────────────
// //
// // Products tagged with a specific Shopify product tag.
// // Tag products in: Shopify Admin → Products → [product] → Tags
// //
// // Variable $query uses Shopify's product query syntax:
// //   "tag:bestseller" → products with the "bestseller" tag

// export const BESTSELLERS_BY_TAG_QUERY = `#graphql
//   ${PRODUCT_CARD_FRAGMENT}

//   query BestsellersByTag(
//     $first:    Int!
//     $query:    String!
//     $country:  CountryCode
//     $language: LanguageCode
//   ) @inContext(country: $country, language: $language) {
//     products(
//       first:   $first
//       query:   $query
//       sortKey: BEST_SELLING
//     ) {
//       nodes {
//         ...ProductCard
//       }
//     }
//   }
// `;

// // ── Fallback: BEST_SELLING sort (no tag needed) ───────────────────────────────
// //
// // Used when tag query returns 0 results.
// // Fully algorithmic — Shopify determines order by sales velocity.
// // No Shopify Admin setup required.

// export const BESTSELLERS_FALLBACK_QUERY = `#graphql
//   ${PRODUCT_CARD_FRAGMENT}

//   query BestsellersFallback(
//     $first:    Int!
//     $country:  CountryCode
//     $language: LanguageCode
//   ) @inContext(country: $country, language: $language) {
//     products(
//       first:   $first
//       sortKey: BEST_SELLING
//     ) {
//       nodes {
//         ...ProductCard
//       }
//     }
//   }
// `;