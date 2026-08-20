export type ProductDetailImage = {
    id: string;
    url: string;
    altText: string | null;
    width: number;
    height: number;
  };
  
  export type ProductDetailMoney = {
    amount: string;
    currencyCode: string;
  };
  
  export type ProductDetailOption = {
    name: string;
    values: string[];
  };
  
  export type ProductDetailSelectedOption = {
    name: string;
    value: string;
  };
  
  export type ProductDetailVariant = {
    id: string;
    title: string;
    availableForSale: boolean;
    quantityAvailable: number | null;
    price: ProductDetailMoney;
    compareAtPrice: ProductDetailMoney | null;
    image: ProductDetailImage | null;
    selectedOptions: ProductDetailSelectedOption[];
  };
  
  export type ProductDetailCollection = {
    id: string;
    title: string;
    handle: string;
  };
  
  export type ProductDetailMetafields = {
    origin: string | null;
    craftTime: string | null;
    materials: string | null;
    occasion: string | null;
    dimensions: string | null;
    weight: string | null;
    careInstructions: string | null;
    story: string | null;
  };
  
  export type ProductDetailModel = {
    id: string;
    handle: string;
    title: string;
    description: string;
    descriptionHtml: string;
    vendor: string;
    productType: string;
    availableForSale: boolean;
    seo: {
      title: string | null;
      description: string | null;
    };
    images: ProductDetailImage[];
    options: ProductDetailOption[];
    variants: ProductDetailVariant[];
    selectedVariant: ProductDetailVariant | null;
    collections: ProductDetailCollection[];
    metafields: ProductDetailMetafields;
  };
  
  export type ProductDetailSearchParams = Record<
    string,
    string | string[] | undefined
  >;