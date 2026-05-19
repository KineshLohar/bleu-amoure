/**
 * PRODUCT REPOSITORY — Bleu Amoure
 *
 * Raw Shopify Storefront API access layer.
 * Server-only.
 *
 * Responsibilities:
 *   - Execute GraphQL queries against Shopify Storefront API
 *   - Return raw typed responses
 *   - NO business logic, NO validation, NO error mapping
 *
 * Each function maps 1:1 to a GraphQL query.
 */

import type {RouteContext} from '~/lib/types/route-context';

import {
  executeShopifyQuery,
} from '~/lib/infrastructure/shopify-client.server';
import { HOMEPAGE_BESTSELLERS_FALLBACK_QUERY, HOMEPAGE_BESTSELLERS_QUERY, PRODUCT_CARD_FRAGMENT } from './product';
import type {
  HomepageBestsellersFallbackQuery,
  HomepageBestsellersQuery,
  CollectionProductsQuery,
  CollectionProductsQueryVariables,
  AllProductsQuery
} from 'storefrontapi.generated';
import { ALL_PRODUCTS_QUERY, COLLECTION_PRODUCTS_QUERY } from './product.collection.query';
import type { ProductCollectionSortKeys, ProductFilter, ProductSortKeys } from '@shopify/hydrogen/storefront-api-types';

// ── Bestsellers by tag ────────────────────────────────────────────────────────

interface FetchCollectionProductsInput {
  handle: string;
  filters?: ProductFilter[];
  sortKey?: ProductCollectionSortKeys;
  reverse?: boolean;

  first?: number;
  last?: number;
  after?: string;
  before?: string;
}

interface FetchAllProductsInput {
  query?: string;
  sortKey?: ProductSortKeys;
  reverse?: boolean;

  first?: number;
  last?: number;
  after?: string;
  before?: string;
}

/**
 * Fetches products matching a Shopify tag, sorted by sales velocity.
 * Returns empty array if no products match — never throws on empty.
 */
export async function fetchBestsellersByTag(
  context:  RouteContext,
  first:    number,
  tag:      string,
){
  const result = await executeShopifyQuery<HomepageBestsellersQuery>(
    context,
    HOMEPAGE_BESTSELLERS_QUERY,
    {
      first,
      query:    `tag:${tag}`,
      country:  context.storefront.i18n.country,
      language: context.storefront.i18n.language,
    },
    {operation: 'bestsellers_by_tag_fetch'},
  );

  return result?.products?.nodes ?? [];
}

// ── Bestsellers fallback ──────────────────────────────────────────────────────

/**
 * Fetches products sorted algorithmically by Shopify's BEST_SELLING metric.
 * Used when tag query returns empty results.
 * No Shopify Admin configuration required.
 */
export async function fetchBestsellersFallback(
  context: RouteContext,
  first:   number,
){
  const result = await executeShopifyQuery<HomepageBestsellersFallbackQuery>(
    context,
    HOMEPAGE_BESTSELLERS_FALLBACK_QUERY,
    {
      first,
      country:  context.storefront.i18n.country,
      language: context.storefront.i18n.language,
    },
    {operation: 'bestsellers_fallback_fetch'},
  );

  return result?.products?.nodes ?? [];
}

export async function fetchCollectionProducts(
  context: RouteContext,
  input: FetchCollectionProductsInput,
) {
  return executeShopifyQuery<CollectionProductsQuery>(
    context,
    COLLECTION_PRODUCTS_QUERY,
    {
      country:
        context.storefront.i18n.country,

      language:
        context.storefront.i18n.language,

      handle: input.handle,

      filters: input.filters,

      sortKey: input.sortKey,
      reverse: input.reverse,

      first: input.first,
      last: input.last,
      after: input.after,
      before: input.before,
    },
    {
      operation:
        'collection_products_fetch',
    },
  );
}

export async function fetchAllProducts(
  context: RouteContext,
  input: FetchAllProductsInput,
) {
  console.log("INPUT", JSON.stringify(input));
  
  return executeShopifyQuery<AllProductsQuery>(
    context,
    ALL_PRODUCTS_QUERY,
    {
      country:
        context.storefront.i18n.country,

      language:
        context.storefront.i18n.language,

      query: input.query,

      sortKey: input.sortKey,
      reverse: input.reverse,

      first: input.first,
      last: input.last,
      after: input.after,
      before: input.before,
    },
    {
      operation:
        'all_products_fetch',
    },
  );
}