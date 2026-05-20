/**
 * PRODUCT DETAIL DOMAIN TYPES — Bleu Amoure
 *
 * Clean domain models for product detail page.
 * UI never consumes raw Shopify generated query types directly.
 */

import type { MoneyV2 } from "@shopify/hydrogen/storefront-api-types";


// ─────────────────────────────────────────────────────────────
// Shared
// ─────────────────────────────────────────────────────────────

export interface ProductMediaModel {
  id: string;
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface ProductSelectedOptionModel {
  name: string;
  value: string;
}

export interface ProductCollectionModel {
  id: string;
  title: string;
  handle: string;
}

export interface ProductOptionModel {
  name: string;
  values: string[];
}

// ─────────────────────────────────────────────────────────────
// Variant
// ─────────────────────────────────────────────────────────────

export interface ProductVariantModel {
  id: string;
  title: string;
  sku: string | null;

  availableForSale: boolean;
  quantityAvailable: number | null;

  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;

  selectedOptions: ProductSelectedOptionModel[];

  image: ProductMediaModel | null;
}

// ─────────────────────────────────────────────────────────────
// Metafields
// ─────────────────────────────────────────────────────────────

export interface ProductMetafieldsModel {
  origin: string | null;
  craftTime: string | null;
  materials: string | null;
  careInstructions: string | null;
  story: string | null;
  occasion: string | null;
  dimensions: string | null;
  weight: string | null;
}

// ─────────────────────────────────────────────────────────────
// SEO
// ─────────────────────────────────────────────────────────────

export interface ProductSeoModel {
  title: string | null;
  description: string | null;
}

// ─────────────────────────────────────────────────────────────
// Main Product Detail
// ─────────────────────────────────────────────────────────────

export interface ProductDetailModel {
  id: string;
  handle: string;

  title: string;
  vendor: string;
  productType: string;

  tags: string[];

  description: string;
  descriptionHtml: string;

  availableForSale: boolean;

  images: ProductMediaModel[];
  variants: ProductVariantModel[];
  options: ProductOptionModel[];
  collections: ProductCollectionModel[];

  selectedVariant: ProductVariantModel | null;

  metafields: ProductMetafieldsModel;
  seo: ProductSeoModel;
}

// ─────────────────────────────────────────────────────────────
// Related Products
// ─────────────────────────────────────────────────────────────

export interface RelatedProductModel {
  id: string;
  title: string;
  handle: string;

  availableForSale: boolean;

  featuredImage: ProductMediaModel | null;

  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;
}

// ─────────────────────────────────────────────────────────────
// URL Variant Resolution
// ─────────────────────────────────────────────────────────────

export interface SelectedOptionInput {
  name: string;
  value: string;
}