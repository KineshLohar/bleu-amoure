// features/collection/collection.repo.ts

import "server-only";

import { storefrontQuery } from "@/lib/shopify/storefront.server";

import {
  ALL_PRODUCTS_QUERY,
  COLLECTION_PRODUCTS_QUERY,
} from "./collection.query";

import type {
  AllProductsQuery,
  CollectionProductsQuery,
} from "@/types/storefront.generated";

import type {
  CollectionQueryInput,
} from "./collection.types";

export async function getAllProducts(
  input: CollectionQueryInput,
): Promise<AllProductsQuery> {
  return storefrontQuery<AllProductsQuery>(
    ALL_PRODUCTS_QUERY,
    {
      query: input.query,
      sortKey: input.sortKey,
      reverse: input.reverse,
      first: input.first,
      last: input.last,
      after: input.after,
      before: input.before,
    },
  );
}

export async function getCollectionProducts(
  input: CollectionQueryInput & {
    handle: string;
  },
): Promise<CollectionProductsQuery> {
  return storefrontQuery<CollectionProductsQuery>(
    COLLECTION_PRODUCTS_QUERY,
    {
      handle: input.handle,
      filters: input.filters,
      sortKey: input.sortKey,
      reverse: input.reverse,
      first: input.first,
      last: input.last,
      after: input.after,
      before: input.before,
    },
  );
}