// features/collection/collection.types.ts

import {
  ProductCollectionSortKeys,
  ProductFilter,
  ProductSortKeys,
} from "@/types/storefront.types";

export const PRODUCT_TYPES = [
  "kundan",
  "polki",
  "temple",
  "navratna",
  "silver",
  "modern",
  "meenakari",
  "pearl",
] as const;

export const PRODUCT_CATEGORIES = [
  "earrings",
  "necklace",
  "choker",
  "pendant",
  "ring",
  "bracelet",
  "set",
  "maang-tikka",
  "matha-patti",
  "nose-ring",
  "anklet",
] as const;

export const PRODUCT_REGIONS = [
  "rajasthani",
  "jodhpuri",
  "jaipuri",
  "udaipuri",
  "kashmiri",
  "maharashtrian",
  "mughal",
  "south-indian",
] as const;

export const PRODUCT_THEMES = [
  "royal",
  "heritage",
  "bridal",
  "modern",
  "ethnic",
  "festive",
  "minimal",
  "statement",
] as const;

export const PRODUCT_MATERIALS = [
  "imitation",
  "silver",
  "gold-plated",
  "oxidised",
  "rose-gold",
  "rhodium",
] as const;

export const PRODUCT_SPECIALS = [
  "bestseller",
  "new-arrival",
  "sale",
  "exclusive",
  "limited-edition",
  "giftable",
] as const;

export const COLLECTION_SORT_OPTIONS = [
  "featured",
  "price-asc",
  "price-desc",
  "newest",
  "name-asc",
  "name-desc",
] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
export type ProductRegion = (typeof PRODUCT_REGIONS)[number];
export type ProductTheme = (typeof PRODUCT_THEMES)[number];
export type ProductMaterial = (typeof PRODUCT_MATERIALS)[number];
export type ProductSpecial = (typeof PRODUCT_SPECIALS)[number];

export type CollectionSortOption = (typeof COLLECTION_SORT_OPTIONS)[number];

export type CollectionListingFilters = {
  type: ProductType[];
  category: ProductCategory[];
  region: ProductRegion[];
  theme: ProductTheme[];
  material: ProductMaterial[];
  special: ProductSpecial[];
  minPrice: number | null;
  maxPrice: number | null;
  available: boolean | null;
  sort: CollectionSortOption;
  after: string | null;
  before: string | null;
};

export type CollectionSortConfig = {
  collectionSortKey: ProductCollectionSortKeys;
  allProductsSortKey: ProductSortKeys;
  reverse: boolean;
};

export type CollectionPagination = {
  first?: number;
  last?: number;
  after?: string;
  before?: string;
};

export type CollectionQueryInput = {
  handle?: string;
  query?: string;
  filters?: ProductFilter[];
  sortKey: ProductCollectionSortKeys | ProductSortKeys;
  reverse: boolean;
  first?: number;
  last?: number;
  after?: string;
  before?: string;
};

export type CollectionPageInfoModel = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
  endCursor: string | null;
};

export type CollectionModel = {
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
  philosophy: string;
  subtitle: string;
};

export type CollectionListingModel = {
  collection: CollectionModel | null;
  products: import("@/features/product/product-card.types").ProductCardModel[];
  pageInfo: CollectionPageInfoModel;
  filters: CollectionListingFilters;
};
