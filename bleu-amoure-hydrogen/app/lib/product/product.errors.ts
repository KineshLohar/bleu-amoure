/**
 * STOREFRONT PRODUCT ERRORS — Bleu Amoure
 *
 * Typed domain errors for storefront product operations.
 * Extends AppError so infrastructure errors never leak to routes.
 */

import {AppError, type ErrorMetadata} from '~/lib/auth/auth.errors';

/**
 * Generic storefront fetch failure
 */
export class StorefrontFetchError extends AppError {
  constructor(
    message  = 'Storefront data fetch failed',
    metadata?: ErrorMetadata,
  ) {
    super(message, 502, metadata);
  }
}

/**
 * Product query returned no results — not an error per se,
 * but useful to distinguish "empty" from "failed"
 */
export class ProductsEmptyError extends AppError {
  constructor(metadata?: ErrorMetadata) {
    super('No products found', 404, metadata);
  }
}

/**
 * Collection not found by handle
 */
export class CollectionNotFoundError extends AppError {
  constructor(
    handle:   string,
    metadata?: ErrorMetadata,
  ) {
    super(`Collection "${handle}" not found`, 404, metadata);
  }
}

/**
 * Invalid query options passed to service
 */
export class ProductQueryValidationError extends AppError {
  constructor(
    message  = 'Invalid product query options',
    metadata?: ErrorMetadata,
  ) {
    super(message, 400, metadata);
  }
}