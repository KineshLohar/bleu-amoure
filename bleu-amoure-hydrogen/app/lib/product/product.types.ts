import type { PageInfo } from "@shopify/hydrogen/storefront-api-types";

export interface ProductCardModel {
  id: string;
  title: string;
  handle: string;
  availableForSale: boolean;
  featuredImage: {
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  } | null;
  price: {
    amount: string;
    currencyCode: string;
  };
  compareAtPrice: {
    amount: string;
    currencyCode: string;
  } | null;
}

export type CollectionSortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'name-asc'
  | 'name-desc';

export interface CollectionListingFilters {
  type: string[];
  category: string[];
  region: string[];
  theme: string[];
  material: string[];
  special: string[];

  minPrice: number | null;
  maxPrice: number | null;

  available: boolean | null;

  sort: CollectionSortOption;

  after: string | null;
  before: string | null;
}

export interface CollectionListingModel {
  collection: {
    id: string;
    title: string;
    handle: string;
    description: string;

  image: {
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  } | null;

  seo: {
    title: string | null;
    description: string | null;
  };

  philosophy: string | null;
  subtitle: string | null;
  };

  products: ProductCardModel[];

  pageInfo: Pick<
    PageInfo,
    | 'hasNextPage'
    | 'hasPreviousPage'
    | 'startCursor'
    | 'endCursor'
  >;

  filters: CollectionListingFilters;

  availableFilters: {
    id: string;
    label: string;
    type: string;
  
    values: {
      id: string;
      label: string;
      count: number;
    }[];
  }[];
}

// /**
//  * STOREFRONT PRODUCT TYPES — Bleu Amoure
//  *
//  * Domain contracts for storefront product data.
//  * Mirrors Shopify Storefront API shapes exactly.
//  * Used across service, repository, components.
//  */

// // ── Primitives ────────────────────────────────────────────────────────────────

// export interface StorefrontMoney {
//     amount:       string;
//     currencyCode: string;
//   }
  
//   export interface StorefrontImage {
//     id:      string;
//     url:     string;
//     altText: string | null;
//     width:   number | null;
//     height:  number | null;
//   }
  
//   // ── Product ───────────────────────────────────────────────────────────────────
  
//   export interface StorefrontProduct {
//     id:              string;
//     title:           string;
//     handle:          string;
//     vendor:          string;
//     productType:     string;
//     tags:            string[];
//     availableForSale: boolean;
//     priceRange: {
//       minVariantPrice: StorefrontMoney;
//     };
//     compareAtPriceRange: {
//       minVariantPrice: StorefrontMoney;
//     } | null;
//     images: {
//       nodes: StorefrontImage[];
//     };
//   }
  
//   // ── Collection ────────────────────────────────────────────────────────────────
  
//   export interface StorefrontCollection {
//     id:          string;
//     title:       string;
//     handle:      string;
//     description: string;
//     image:       StorefrontImage | null;
//   }
  
//   // ── Query options ─────────────────────────────────────────────────────────────
  
//   export interface BestsellerQueryOptions {
//     /** Number of products to fetch. Default: 8. Max: 50. */
//     first?: number;
//     /**
//      * Shopify product tag used to identify bestsellers.
//      * Products must have this tag in Shopify Admin → Products → Tags.
//      * Default: 'bestseller'
//      */
//     tag?: string;
//   }
  
//   export interface BestsellerQueryResult {
//     products:   StorefrontProduct[];
//     totalCount: number;
//     source:     'tag' | 'fallback'; // tells you whether tag matched or fell back
//   }
  
//   // ── Raw Shopify response shapes ───────────────────────────────────────────────
  
//   export interface ShopifyBestsellerByTagResponse {
//     products: {
//       nodes: StorefrontProduct[];
//     };
//   }
  
//   export interface ShopifyBestsellerFallbackResponse {
//     products: {
//       nodes: StorefrontProduct[];
//     };
//   }

//   export interface ProductCardModel {
//     id: string;
//     title: string;
//     handle: string;
//     availableForSale: boolean;
//     featuredImage: {
//       url: string;
//       altText: string | null;
//       width: number | null;
//       height: number | null;
//     } | null;
//     price: {
//       amount: string;
//       currencyCode: string;
//     };
//     compareAtPrice: {
//       amount: string;
//       currencyCode: string;
//     } | null;
//   }