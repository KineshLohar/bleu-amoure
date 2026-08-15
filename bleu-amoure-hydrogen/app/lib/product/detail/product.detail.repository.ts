/**
 * PRODUCT DETAIL REPOSITORY — Bleu Amoure
 *
 * Raw Shopify Storefront API access layer.
 * Server-only.
 *
 * Responsibilities:
 *   - execute GraphQL queries
 *   - return raw typed Shopify responses
 *   - NO business logic
 *   - NO mapping
 *   - NO validation
 */

import type {RouteContext} from '~/lib/types/route-context';

import {
  executeShopifyQuery,
} from '~/lib/infrastructure/shopify-client.server';

import type {
  ProductDetailQuery,
  RelatedProductsQuery,
  RelatedProductsQueryVariables,
} from 'storefrontapi.generated';

import {
  PRODUCT_DETAIL_QUERY,
  RELATED_PRODUCTS_QUERY,
} from './product.detail.query';

// ─────────────────────────────────────────────────────────────
// Product detail
// ─────────────────────────────────────────────────────────────

export async function fetchProductDetail(
  context: RouteContext,
  handle: string,
) {
  return executeShopifyQuery<ProductDetailQuery>(
    context,
    PRODUCT_DETAIL_QUERY,
    {
      country:
        context.storefront.i18n.country,

      language:
        context.storefront.i18n.language,

      handle,
    },
    {
      operation:
        'product_detail_fetch',
    },
  );
}

// ─────────────────────────────────────────────────────────────
// Related products
// ─────────────────────────────────────────────────────────────

interface FetchRelatedProductsInput {
  collectionHandle: string;
  excludeHandle: string;
  first?: number;
}

export async function fetchRelatedProducts(
  context: RouteContext,
  input: FetchRelatedProductsInput,
) {
  return executeShopifyQuery<RelatedProductsQuery>(
    context,
    RELATED_PRODUCTS_QUERY,
    {
      country:
        context.storefront.i18n.country,

      language:
        context.storefront.i18n.language,

      collectionHandle:
        input.collectionHandle,

      excludeHandle:
        input.excludeHandle,

      first:
        input.first ?? 4,
    } satisfies RelatedProductsQueryVariables,
    {
      operation:
        'related_products_fetch',
    },
  );
}