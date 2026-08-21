export type GiftMedia = {
    id: string;
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  };
  
  export type GiftMoney = {
    amount: string;
    currencyCode: string;
  };
  
  export type GiftVariant = {
    id: string;
    title: string;
    availableForSale: boolean;
    quantityAvailable: number;
    currentlyNotInStock: boolean;
    requiresShipping: boolean;
    image: GiftMedia | null;
    price: GiftMoney;
    compareAtPrice: GiftMoney | null;
    selectedOptions: Array<{
      name: string;
      value: string;
    }>;
    product: {
      id: string;
      handle: string;
      title: string;
      vendor: string;
      availableForSale: boolean;
    };
  };
  
  export type GiftBox = {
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
    heroImage: GiftMedia | null;
    openImage: GiftMedia | null;
    includedVariants: GiftVariant[];
    packagingVariant: GiftVariant | null;
    availableForSale: boolean;
    subtotal: GiftMoney;
    totalPrice: number;
  };
  