
import type {
  MoneyV2,
} from '@shopify/hydrogen/storefront-api-types';

export type WishlistItem =
  | {
    type: 'variant';

    variantId: string;
  }

  | {
    type: 'curated_gift';

    giftMetaobjectId: string;
  };


export interface WishlistProduct {
  variantId: string;

  productId: string;

  handle: string;

  title: string;

  variantTitle: string;

  availableForSale: boolean;

  quantityAvailable: number | null;

  image: {
    url: string;
    altText: string | null;
  } | null;

  price: MoneyV2;
}

export interface CustomerWishlist {
  customerId: string;
  items: WishlistItem[];
}
