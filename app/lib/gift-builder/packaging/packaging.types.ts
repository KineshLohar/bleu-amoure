import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';

export interface GiftPackagingVariant {
  id: string;

  title: string;

  availableForSale: boolean;

  quantityAvailable: number;

  currentlyNotInStock: boolean;

  requiresShipping: boolean;

  image: {
    id: string;
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  } | null;

  price: MoneyV2;

  compareAtPrice: MoneyV2 | null;

  product: {
    id: string;
    title: string;
    handle: string;
    availableForSale: boolean;
  };
}

export interface GiftPackaging {
  id: string;
  handle: string;

  name: string;
  slug: string;
  description: string;

  featured: boolean;

  material: string | null;
  includes: string[];

  variant: GiftPackagingVariant;

  sortOrder: number;
}