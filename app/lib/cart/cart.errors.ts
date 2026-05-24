import type {
    CartOperationResult,
  } from './cart.types';
  
  export class CartBusinessError extends Error {
    constructor(
      public code: string,
      message: string,
    ) {
      super(message);
      this.name = 'CartBusinessError';
    }
  }
  
  export function throwIfCartErrors(
    result: CartOperationResult,
  ) {
    if (
      result.userErrors &&
      result.userErrors.length > 0
    ) {
      const first =
        result.userErrors[0];
  
      throw new CartBusinessError(
        'USER_ERROR',
        first.message,
      );
    }
  }
  
  export function throwIfCartWarnings(
    result: CartOperationResult,
  ) {
    if (
      result.warnings &&
      result.warnings.length > 0
    ) {
      const first =
        result.warnings[0];
  
      throw new CartBusinessError(
        first.code || 'WARNING',
        first.message,
      );
    }
  }