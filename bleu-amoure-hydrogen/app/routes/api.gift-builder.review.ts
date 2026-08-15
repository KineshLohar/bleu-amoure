

  import type { ActionFunctionArgs } from 'react-router';
import {
    getGiftReview,
  } from '~/lib/gift-builder/review/gift-review.service.server';
  
  import type {
    GiftReviewRequest,
  } from '~/lib/gift-builder/review/gift-review.types';
  
  export async function action({
    request,
    context,
  }: ActionFunctionArgs) {
    try {
      const payload =
        (await request.json()) as GiftReviewRequest;
  
      const review =
        await getGiftReview(
          context,
          payload,
        );
  
      return Response.json({
        success: true,
        review,
      });
    } catch (
      error
    ) {
      return Response.json(
        {
          success:
            false,
          error:
            error instanceof
            Error
              ? error.message
              : 'Failed to generate review',
        },
        {
          status: 400,
        },
      );
    }
  }