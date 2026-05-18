// import {PRODUCT_CARD_FRAGMENT} from './product.fragments';

// export const HOMEPAGE_BESTSELLERS_QUERY = `#graphql
//   query HomepageBestsellers(
//     $country: CountryCode
//     $language: LanguageCode
//     $first: Int!
//     $query: String!
//   )
//   @inContext(
//     country: $country
//     language: $language
//   ) {
//     products(
//       first: $first
//       query: $query
//       sortKey: BEST_SELLING
//     ) {
//       nodes {
//         ...ProductCard
//       }
//     }
//   }

//   ${PRODUCT_CARD_FRAGMENT}
// ` as const;

// export const HOMEPAGE_BESTSELLERS_FALLBACK_QUERY = `#graphql
//   query HomepageBestsellersFallback(
//     $country: CountryCode
//     $language: LanguageCode
//     $first: Int!
//   )
//   @inContext(
//     country: $country
//     language: $language
//   ) {
//     products(
//       first: $first
//       sortKey: BEST_SELLING
//     ) {
//       nodes {
//         ...ProductCard
//       }
//     }
//   }

//   ${PRODUCT_CARD_FRAGMENT}
// ` as const;