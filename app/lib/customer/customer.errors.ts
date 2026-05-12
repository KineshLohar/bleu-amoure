/**
 * CUSTOMER ERRORS — Bleu Amoure
 *
 * Customer domain error hierarchy.
 */

import {AppError, type ErrorMetadata} from '~/lib/auth/auth.errors';

/**
 * Generic customer domain failure
 */
export class CustomerError extends AppError {
  constructor(
    message = 'Customer operation failed',
    statusCode = 500,
    metadata?: ErrorMetadata,
  ) {
    super(message, statusCode, metadata);
  }
}

/**
 * Customer record missing
 */
export class CustomerNotFoundError extends CustomerError {
  constructor(metadata?: ErrorMetadata) {
    super('Customer not found', 404, metadata);
  }
}

/**
 * Customer not allowed to access resource
 */
export class CustomerAuthorizationError extends CustomerError {
  constructor(metadata?: ErrorMetadata) {
    super('Customer authorization failed', 403, metadata);
  }
}

/**
 * Customer profile update failure
 */
export class CustomerUpdateError extends CustomerError {
  constructor(
    message = 'Customer update failed',
    metadata?: ErrorMetadata,
  ) {
    super(message, 400, metadata);
  }
}

/**
 * Address domain failure
 */
export class AddressOperationError extends CustomerError {
  constructor(
    message = 'Address operation failed',
    metadata?: ErrorMetadata,
  ) {
    super(message, 400, metadata);
  }
}

/**
 * Orders retrieval failure
 */
export class CustomerOrdersError extends CustomerError {
  constructor(metadata?: ErrorMetadata) {
    super('Failed to retrieve customer orders', 500, metadata);
  }
}