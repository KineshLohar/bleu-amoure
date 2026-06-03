// app/lib/cart/cart-merge.types.ts

import type { CartApiQueryFragment } from "storefrontapi.generated";

export type CartLine =
  CartApiQueryFragment['lines']['nodes'][number];

export type MergeWarningCode =
  | 'OUT_OF_STOCK'
  | 'INSUFFICIENT_STOCK'
  | 'PRODUCT_UNAVAILABLE'
  | 'INVALID_BUNDLE'
  | 'INVALID_LINE';

export interface MergeWarning {
  code: MergeWarningCode;
  message: string;
  merchandiseId?: string;
}

export interface CartLineAddOperation {
  merchandiseId: string;
  quantity: number;
  attributes?: Array<{
    key: string;
    value: string;
  }>;
}

export interface CartLineUpdateOperation {
  lineId: string;
  quantity: number;
}

export interface CartMergePlan {
  additions: CartLineAddOperation[];
  updates: CartLineUpdateOperation[];
  warnings: MergeWarning[];
}

export interface StandardMergeItem {
  type: 'standard';

  line: CartLine;
}

export interface CuratedMergeGroup {
  type: 'curated';

  bundleId: string;

  quantity: number;

  lines: CartLine[];
}

export interface CustomMergeGroup {
  type: 'custom';

  bundleId: string;

  productLines: CartLine[];

  packagingLine: CartLine | null;

  recipient: string | null;

  sender: string | null;

  message: string | null;

  occasion: string | null;
}

export type MergeItem =
  | StandardMergeItem
  | CuratedMergeGroup
  | CustomMergeGroup;