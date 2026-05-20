import type { MoneyV2 } from "@shopify/hydrogen/storefront-api-types";

  
  export interface GiftMediaModel {
    id: string;
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  }
  
  export interface GiftIncludedProductModel {
    id: string;
    handle: string;
    title: string;
  
    availableForSale: boolean;
  
    featuredImage:
      GiftMediaModel | null;
  
    price: MoneyV2;
  }
  
  export interface GiftBoxModel {
    id: string;
    handle: string;
  
    title: string;
    slug: string;
  
    tagline: string;
    description: string;
  
    mood: string;
    occasion: string;
  
    packagingType: string;
  
    allowNote: boolean;
  
    priceUplift: number;
  
    featured: boolean;
  
    heroImage:
      GiftMediaModel | null;
  
    openImage:
      GiftMediaModel | null;
  
    includedProducts:
      GiftIncludedProductModel[];
  
    availableForSale: boolean;
  
    subtotal: MoneyV2;
  
    totalPrice: number;
  }