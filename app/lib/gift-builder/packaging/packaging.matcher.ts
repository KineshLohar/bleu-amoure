import type {
    GiftPackaging,
  } from './packaging.types';
  
  export function findPackagingByVariantId(
    packaging:
      GiftPackaging[],
  
    variantId:
      string,
  ) {
  
    return (
      packaging.find(
        (
          item,
        ) =>
          item.variant
            .id ===
          variantId,
      ) ?? null
    );
  }