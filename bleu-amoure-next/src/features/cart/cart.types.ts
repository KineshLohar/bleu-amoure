export type CartMoney = {
  amount: string;
  currencyCode: string;
};

export type CartImage = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

export type CartProduct = {
  id: string;
  title: string;
  handle: string;
  featuredImage: CartImage | null;
};

export type CartMerchandise = {
  id: string;
  title: string;
  product: CartProduct;
  availableForSale: boolean;
  currentlyNotInStock: boolean;
  quantityAvailable: number | null;
};

export type CartLineAttribute = {
  key: string;
  value: string;
};

export type CartWarning = {
  code: string;
  message: string;
  target: string;
};

export type CartLine = {
  id: string;
  quantity: number;
  merchandise: CartMerchandise;
  attributes: CartLineAttribute[];
  cost: {
    amountPerQuantity: CartMoney;
    subtotalAmount: CartMoney;
    totalAmount: CartMoney;
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  buyerIdentity: {
    countryCode: string | null;
  };
  cost: {
    subtotalAmount: CartMoney;
    totalAmount: CartMoney;
    totalDutyAmount: CartMoney;
    totalTaxAmount: CartMoney;
  };
  lines: CartLine[];
  warnings: CartWarning[];
};

export type AddCartItemInput = {
  merchandiseId: string;
  quantity?: number;
};

export type UpdateCartLineInput = {
  lineId: string;
  quantity: number;
};

export type UpdateCartLinesInput = {
  lineId: string;
  quantity: number;
};

export type AddCartLinesInput = {
  merchandiseId: string;
  quantity?: number;
  attributes?: CartLineAttribute[];
};