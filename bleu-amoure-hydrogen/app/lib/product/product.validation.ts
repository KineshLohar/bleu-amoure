/**
 * STOREFRONT PRODUCT VALIDATION — Bleu Amoure
 *
 * Validates and normalises query options before they reach the repository.
 * Prevents invalid variables from reaching Shopify's API.
 */

import {z} from 'zod';
import {ProductQueryValidationError} from './product.errors';
// import type {BestsellerQueryOptions} from './product.types';

// ── Schemas ───────────────────────────────────────────────────────────────────

export const bestsellerOptionsSchema = z.object({
  /**
   * How many products to fetch.
   * Capped at 50 — Shopify's per-request limit for product queries.
   * Homepage uses 8. Avoid fetching more than needed.
   */
  first: z
    .number()
    .int('first must be a whole number')
    .min(1,  'first must be at least 1')
    .max(50, 'first cannot exceed 50 (Shopify limit)')
    .default(8),

  /**
   * Shopify product tag that marks a product as a bestseller.
   * Must be a non-empty string matching a real tag in your Shopify store.
   * Go to Shopify Admin → Products → select a product → Tags to add it.
   */
  tag: z
    .string()
    .trim()
    .min(1,   'tag cannot be empty')
    .max(255, 'tag is too long')
    .default('bestseller'),
});

// ── Parsers ───────────────────────────────────────────────────────────────────

/**
 * Validates bestseller query options and applies defaults.
 * Throws ProductQueryValidationError on invalid input.
 */
export function parseBestsellerOptions(
  input?: any,
){
  const result = bestsellerOptionsSchema.safeParse(input ?? {});

  if (!result.success) {
    const firstIssue = result.error.issues[0];
    throw new ProductQueryValidationError(firstIssue.message, {
      details: result.error.flatten().fieldErrors,
    });
  }

  return result.data;
}

/**
 * Safe version — returns defaults on invalid input instead of throwing.
 * Use when you want the page to render regardless of bad config.
 */
export function parseBestsellerOptionsSafe(
  input?: any,
){
  const result = bestsellerOptionsSchema.safeParse(input ?? {});

  if (!result.success) {
    // Return safe defaults rather than crashing the page
    return {first: 8, tag: 'bestseller'};
  }

  return result.data;
}