export type WishlistItem = {
    type: "variant";
    variantId: string;
  };
  
  export type WishlistProduct = {
    variantId: string;
    productId: string;
    handle: string;
    title: string;
    variantTitle: string;
    
    availableForSale: boolean;
    image: {
      url: string;
      altText: string | null;
      width: number;
      height: number;
    } | null;
    price: {
      amount: string;
      currencyCode: string;
    };
    compareAtPrice: {
      amount: string;
      currencyCode: string;
    } | null;
  };