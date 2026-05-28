import type {
    CustomGiftGroupedItem,
  } from './cart.types';
  
  interface MatchCustomGiftInput {
    bundles:
      CustomGiftGroupedItem[];
  
    selectedVariantIds:
      string[];
  
    packagingVariantId:
      string;
  
    recipientName:
      string;
  
    senderName:
      string;
  
    message:
      string;
  }
  
  export function findMatchingCustomGift(
    input:
      MatchCustomGiftInput,
  ) {
  
    const normalizedVariants =
      [...input.selectedVariantIds]
        .sort();
  
    return input.bundles.find(
      (
        bundle,
      ) => {
  
        const bundleVariants =
          bundle.productLines
            .map(
              (
                line,
              ) =>
                line
                  .merchandise
                  .id,
            )
            .sort();
  
        const sameVariants =
          JSON.stringify(
            normalizedVariants,
          ) ===
          JSON.stringify(
            bundleVariants,
          );
  
        const samePackaging =
          bundle
            .packagingLine
            ?.merchandise
            .id ===
          input
            .packagingVariantId;
  
        const sameRecipient =
          (
            bundle.recipient ??
            ''
          ).trim() ===
          input
            .recipientName
            .trim();
  
        const sameSender =
          (
            bundle.sender ??
            ''
          ).trim() ===
          input
            .senderName
            .trim();
  
        const sameMessage =
          (
            bundle.message ??
            ''
          ).trim() ===
          input
            .message
            .trim();
  
        return (
          sameVariants &&
          samePackaging &&
          sameRecipient &&
          sameSender &&
          sameMessage
        );
      },
    );
  }