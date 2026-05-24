
import {
  validateAddProductPayload,
} from '../cart.validation';

import type {
  AddProductPayload,
} from '../cart.types';
import type { AppLoadContext } from 'react-router';

export async function addProductToCart(
  context: AppLoadContext,
  payload: AddProductPayload,
) {
  validateAddProductPayload(
    payload,
  );

  return context.cart.addLines([
    {
      merchandiseId:
        payload.variantId,
      quantity:
        Number(payload.quantity),
    },
  ]);
}