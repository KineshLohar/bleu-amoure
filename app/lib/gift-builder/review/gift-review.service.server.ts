import type {
    RouteContext,
  } from '../../types/route-context';
  
  import {
    fetchGiftReviewData,
  } from './gift-review.repository';
  
  import {
    mapGiftReviewResponse,
  } from './gift-review.mapper';
  
  import type {
    GiftReviewRequest,
  } from './gift-review.types';
  
  export async function getGiftReview(
    context: RouteContext,
    payload: GiftReviewRequest,
  ) {
    if (
      !payload
        .selectedVariantIds
        .length
    ) {
      throw new Error(
        'No products selected',
      );
    }
  
    if (
      !payload
        .packagingVariantId
    ) {
      throw new Error(
        'Packaging not selected',
      );
    }
  
    const data =
      await fetchGiftReviewData(
        context,
        payload
          .selectedVariantIds,
        payload
          .packagingVariantId,
      );
  
    return mapGiftReviewResponse(
      data,
      {
        occasionId:
          payload
            .occasionId,
        recipientName:
          payload
            .recipientName,
        senderName:
          payload
            .senderName,
        message:
          payload
            .message,
      },
    );
  }