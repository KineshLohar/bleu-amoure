// app/lib/cart/cart.constants.ts

export const CART_ATTRIBUTE_KEYS = {
    GIFT_TYPE: '_gift_type',
    GIFT_GROUP_ID: '_gift_group_id',
    GIFT_OCCASION: '_gift_occasion',
    GIFT_RECIPIENT: '_gift_recipient',
    GIFT_SENDER: '_gift_sender',
    GIFT_MESSAGE: '_gift_message',
    GIFT_PACKAGING_ID: '_gift_packaging_id',
    GIFT_METAOBJECT_ID: '_gift_metaobject_id',
  } as const;
  
  export const GIFT_TYPES = {
    CUSTOM: 'custom',
    CURATED: 'curated',
  } as const;
  
  export const CART_LIMITS = {
    MAX_STANDARD_QTY: 10,
    MAX_CUSTOM_GIFT_PRODUCTS: 100,
    MAX_MESSAGE_LENGTH: 1000,
    MAX_NAME_LENGTH: 120,
  } as const;