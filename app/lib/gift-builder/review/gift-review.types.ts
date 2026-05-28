export interface GiftReviewRequest {
    selectedVariantIds: string[];
    packagingVariantId: string;
    occasionId: string;
    recipientName: string;
    senderName: string;
    message: string;
  }
  
  export interface GiftReviewVariant {
    variantId: string;
    productId: string;
    handle: string;
    productTitle: string;
    productType: string;
    variantTitle: string;
  
    image: {
      url: string;
      altText: string | null;
    } | null;
  
    price: {
      amount: number;
      currencyCode: string;
    };
  
    availableForSale: boolean;
    quantityAvailable: number | null;
  }
  
  export interface GiftReviewPackaging {
    variantId: string;
  
    title: string;
  
    image: {
      url: string;
      altText: string | null;
    } | null;
  
    price: {
      amount: number;
      currencyCode: string;
    };
  
    availableForSale: boolean;
  
    quantityAvailable:
      number | null;
  }
  
  export interface GiftReviewTotals {
    productsSubtotal: number;
    packagingPrice: number;
    grandTotal: number;
  }
  
  export interface GiftReviewResponse {
    variants: GiftReviewVariant[];
    packaging: GiftReviewPackaging | null;
  
    occasionId: string;
    recipientName: string;
    senderName: string;
    message: string;
  
    totals: GiftReviewTotals;
  }