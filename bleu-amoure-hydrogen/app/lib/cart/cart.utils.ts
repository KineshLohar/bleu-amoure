import type {
    AddCustomGiftPayload,
  } from './cart.types';
  
  export function serializeCustomGiftAttributes(
    payload: AddCustomGiftPayload,
  ) {
    return [
      {
        key: '_item_type',
        value: 'custom_gift',
      },
      {
        key: '_recipient_name',
        value: payload.recipientName,
      },
      {
        key: '_sender_name',
        value: payload.senderName,
      },
      {
        key: '_message',
        value: payload.message,
      },
      {
        key: '_occasion_id',
        value: payload.occasionId,
      },
      {
        key: '_selected_variant_ids',
        value: JSON.stringify(
          payload.selectedVariantIds,
        ),
      },
    ];
  }
  
  export function serializePrebuiltGiftAttributes(
    giftId: string,
    giftSlug: string,
  ) {
    return [
      {
        key: '_item_type',
        value: 'prebuilt_gift',
      },
      {
        key: '_gift_id',
        value: giftId,
      },
      {
        key: '_gift_slug',
        value: giftSlug,
      },
    ];
  }