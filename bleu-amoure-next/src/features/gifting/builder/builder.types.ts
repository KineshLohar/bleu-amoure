export type GiftBuilderStep = 1 | 2 | 3 | 4 | 5;

export type GiftOccasion = {
  id: string;
  label: string;
};

export type GiftBuilderImage = {
  id?: string;
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
};

export type GiftBuilderMoney = {
  amount: string;
  currencyCode: string;
};

export type GiftBuilderVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable: number | null;
  currentlyNotInStock: boolean;
  requiresShipping: boolean;
  image: GiftBuilderImage | null;
  price: GiftBuilderMoney;
  compareAtPrice: GiftBuilderMoney | null;
  selectedOptions: Array<{
    name: string;
    value: string;
  }>;
  product: {
    id: string;
    handle: string;
    title: string;
    vendor: string;
    productType: string;
    availableForSale: boolean;
  };
};

export type GiftBuilderProduct = {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  availableForSale: boolean;
  featuredImage: GiftBuilderImage | null;
  variants: GiftBuilderVariant[];
};

export type GiftPackaging = {
  id: string;
  handle: string;
  title: string;
  description: string;
  material: string;
  featured: boolean;
  image: GiftBuilderImage | null;
  variant: GiftBuilderVariant | null;
};

export type GiftBuilderDraft = {
  step: GiftBuilderStep;
  occasionId: string | null;
  selectedVariantIds: string[];
  packagingVariantId: string | null;
  recipientName: string;
  senderName: string;
  message: string;
};

export type GiftReviewItem = {
  variant: GiftBuilderVariant;
};

export type GiftReview = {
  occasion: GiftOccasion | null;
  items: GiftReviewItem[];
  packaging: GiftPackaging | null;
  itemsSubtotal: GiftBuilderMoney;
  packagingPrice: GiftBuilderMoney | null;
  total: GiftBuilderMoney;
};

export type GiftBuilderContextValue = {
  state: GiftBuilderDraft;

  products: GiftBuilderProduct[];
  productLoading: boolean;
  productError: string | null;
  productSearch: string;
  setProductSearch: (value: string) => void;

  packaging: GiftPackaging[];
  packagingLoading: boolean;
  packagingError: string | null;

  setStep: (step: GiftBuilderStep) => void;
  nextStep: () => void;
  previousStep: () => void;

  setOccasion: (occasionId: string) => void;

  toggleVariant: (variantId: string) => void;
  isVariantSelected: (variantId: string) => boolean;

  setPackaging: (variantId: string) => void;

  setRecipientName: (value: string) => void;
  setSenderName: (value: string) => void;
  setMessage: (value: string) => void;

  resetBuilder: () => void;
};