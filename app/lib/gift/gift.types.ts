import type { MoneyV2 } from "@shopify/hydrogen/storefront-api-types";

  
  export interface GiftMediaModel {
    id: string;
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  }
  
  // export interface GiftIncludedProductModel {
  //   id: string;
  //   handle: string;
  //   title: string;
  
  //   availableForSale: boolean;
  
  //   featuredImage:
  //     GiftMediaModel | null;
  
  //   price: MoneyV2;
  // }

  export interface GiftIncludedVariantModel {
    id: string;
  
    title: string;
  
    availableForSale: boolean;
  
    quantityAvailable: number;
  
    currentlyNotInStock: boolean;
  
    requiresShipping: boolean;
  
    image:
      GiftMediaModel | null;
  
    price: MoneyV2;
  
    compareAtPrice:
      MoneyV2 | null;
  
    selectedOptions: {
      name: string;
      value: string;
    }[];
  
    product: {
      id: string;
      handle: string;
      title: string;
      vendor: string;
      availableForSale: boolean;
    };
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
    featured: boolean;
  
    heroImage:
      GiftMediaModel | null;
  
    openImage:
      GiftMediaModel | null;
  
    // includedProducts: GiftIncludedProductModel[];
    
    includedVariants: GiftIncludedVariantModel[]
    packagingVariant: GiftIncludedVariantModel | null;

    availableForSale: boolean;
  
    subtotal: MoneyV2;
  
    totalPrice: number;
  }