/**
 * ERROR MAPPER — Bleu Amoure
 *
 * Infrastructure error normalization layer.
 * Converts raw infrastructure failures into typed application errors.
 */

import {
    AppError,
    AuthenticationError,
    InvalidCredentialsError,
    SessionExpiredError,
  } from '~/lib/auth/auth.errors';
import { CustomerNotFoundError } from '../customer/customer.errors';
  
  
  export class ExternalServiceError extends AppError {
    constructor(
      message = 'External service failure',
      metadata?: Record<string, unknown>,
    ) {
      super(message, 502, {
        details: metadata,
      });
    }
  }
  
  export class ShopifyApiError extends ExternalServiceError {
    constructor(
      message = 'Shopify API request failed',
      metadata?: Record<string, unknown>,
    ) {
      super(message, metadata);
    }
  }
  
  export class ShopifyRateLimitError extends ShopifyApiError {
    constructor(metadata?: Record<string, unknown>) {
      super('Shopify API rate limit exceeded', metadata);
    }
  }
  
  export class ShopifyTimeoutError extends ShopifyApiError {
    constructor(metadata?: Record<string, unknown>) {
      super('Shopify API timeout', metadata);
    }
  }
  
  export class NetworkError extends ExternalServiceError {
    constructor(metadata?: Record<string, unknown>) {
      super('Network communication failure', metadata);
    }
  }
  
  interface ShopifyUserError {
    code?: string;
    message: string;
    field?: string[];
  }
  
  export function mapShopifyUserErrors(
    errors?: ShopifyUserError[],
  ): never | void {
    if (!errors?.length) return;
  
    const firstError = errors[0];
    const code = firstError.code?.toUpperCase();
  
    switch (code) {
      case 'UNIDENTIFIED_CUSTOMER':
        throw new InvalidCredentialsError({
          details: {shopifyErrors: errors},
        });
  
      case 'TOKEN_INVALID':
        throw new SessionExpiredError({
          details: {shopifyErrors: errors},
        });
  
      case 'CUSTOMER_NOT_FOUND':
        throw new CustomerNotFoundError({
          details: {shopifyErrors: errors},
        });
  
      default:
        throw new AuthenticationError(firstError.message, {
          details: {shopifyErrors: errors},
        });
    }
  }
  
  export function mapInfrastructureError(
    error: unknown,
  ): never {
    if (error instanceof AppError) {
      throw error;
    }
  
    if (error instanceof Error) {
      const message = error.message.toLowerCase();
  
      if (
        message.includes('timeout') ||
        message.includes('timed out')
      ) {
        throw new ShopifyTimeoutError({
          originalMessage: error.message,
        });
      }
  
      if (
        message.includes('rate limit') ||
        message.includes('throttle')
      ) {
        throw new ShopifyRateLimitError({
          originalMessage: error.message,
        });
      }
  
      if (
        message.includes('network') ||
        message.includes('fetch failed') ||
        message.includes('econnreset')
      ) {
        throw new NetworkError({
          originalMessage: error.message,
        });
      }
  
      if (
        message.includes('shopify')
      ) {
        throw new ShopifyApiError(error.message);
      }
    }
  
    throw new ExternalServiceError('Unexpected infrastructure failure');
  }