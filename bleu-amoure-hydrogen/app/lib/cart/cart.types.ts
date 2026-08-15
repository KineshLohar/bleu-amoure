// app/lib/cart/cart.types.ts

import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {GIFT_TYPES} from './cart.constants';
import type { CountryCode } from '@shopify/hydrogen/storefront-api-types';

export type CartLineNode =
  CartApiQueryFragment['lines']['nodes'][number];

export type GiftType =
  (typeof GIFT_TYPES)[keyof typeof GIFT_TYPES];

export interface StandardCartItem {
  type: 'standard';
  line: CartLineNode;
}

// export interface CuratedGiftCartItem {
//   type: 'curated';
//   line: CartLineNode;
//   giftMetaobjectId: string;
// }

export interface CuratedGiftCartItem {
  type: 'curated';
  bundleId: string;
  title: string;
  image: string | null;
  note: string | null;
  quantity: number;
  lines: CartLineNode[];
}


export interface CustomGiftGroupedItem {
  type: 'custom';
  groupId: string;
  productLines: CartLineNode[];
  packagingLine: CartLineNode | null;
  recipient: string | null;
  sender: string | null;
  message: string | null;
  occasion: string | null;
}

export type ClassifiedCartItem =
  | StandardCartItem
  | CuratedGiftCartItem
  | CustomGiftGroupedItem;

export interface AddProductPayload {
  variantId: string;
  quantity: number;
}

export interface AddCuratedGiftPayload {
  giftMetaobjectId: string;
}

export interface AddCustomGiftPayload {
  selectedVariantIds: string[];
  packagingId: string;
  recipientName: string;
  senderName: string;
  message: string;
  occasionId: string;
}

export interface UpdateLinePayload {
  lineId: string;
  quantity: number;
}

export interface RemoveLinePayload {
  lineIds: string[];
}

export interface DiscountPayload {
  discountCodes: string[];
}

/* =========================================================
   BUYER / MARKET TYPES
========================================================= */

export interface BuyerIdentityInput {
  countryCode: CountryCode;
  email?: string;
  phone?: string;
  customerAccessToken?: string;
}

/* =========================================================
   INTERNAL STOREFRONT CART INPUT TYPES
========================================================= */

export interface CartLineAttribute {
  key: string;
  value: string;
}

export interface InternalCartLineInput {
  merchandiseId: string;
  quantity: number;
  attributes?: CartLineAttribute[];
}

/* =========================================================
   STOREFRONT OPERATION RESPONSES
========================================================= */

export interface CartOperationError {
  field?: string[];
  message: string;
}

export interface CartOperationWarning {
  code?: string;
  message: string;
}

export interface CartOperationResult {
  cart: CartApiQueryFragment | null;

  userErrors?: CartOperationError[];

  warnings?: CartOperationWarning[];
}

/* =========================================================
   STOCK VALIDATION
========================================================= */

export interface VariantStockInfo {
  id: string;
  availableForSale: boolean;
  quantityAvailable: number | null;
  currentlyNotInStock: boolean;
  requiresShipping: boolean;
}