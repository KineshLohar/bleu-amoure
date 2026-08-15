import { PRODUCT_CARD_FRAGMENT } from "./product-card.fragment";

  
  export const BESTSELLING_PRODUCTS_QUERY = `#graphql
    query BestsellingProducts(
      $first: Int!
      $country: CountryCode!
      $language: LanguageCode!
    ) @inContext(country: $country, language: $language) {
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
  `;