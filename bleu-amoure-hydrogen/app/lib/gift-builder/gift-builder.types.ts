export interface GiftBuilderProductVariant {
    id: string;
    title: string;
    availableForSale: boolean;
    quantityAvailable: number | null;
    price: {
      amount: string;
      currencyCode: string;
    };
    selectedOptions: {
      name: string;
      value: string;
    }[];
  }
  
  export interface GiftBuilderProduct {
    id: string;
    handle: string;
    title: string;
    vendor: string;
    productType: string;
    tags: string[];
    availableForSale: boolean;
    featuredImage: {
      id: string;
      url: string;
      altText: string | null;
      width: number | null;
      height: number | null;
    } | null;
    variants: GiftBuilderProductVariant[];
    minPrice: {
      amount: string;
      currencyCode: string;
    };
  }
  
  export interface GiftBuilderProductsResult {
    products: GiftBuilderProduct[];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string | null;
    };
  }