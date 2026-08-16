// features/collection/collection.service.ts

import "server-only";

import { getAllProducts, getCollectionProducts } from "./collection.repo";

import {
  mapAllProductsListing,
  mapCollectionListing,
} from "./collection.mapper";

import {
  type CollectionListingFilters,
  type CollectionListingModel,
  type CollectionPagination,
  type CollectionSortConfig,
} from "./collection.types";

import { mapBestsellingProduct } from "@/features/product/product-card.mapper";
import type {
  ProductCollectionSortKeys,
  ProductSortKeys,
  ProductFilter,
} from "@/types/storefront.types";

function buildPagination(
  filters: CollectionListingFilters,
): CollectionPagination {
  const PAGE_SIZE = 24;

  if (filters.before) {
    return {
      last: PAGE_SIZE,
      before: filters.before,
    };
  }

  return {
    first: PAGE_SIZE,
    after: filters.after ?? undefined,
  };
}

export function buildSort(
  sort: CollectionListingFilters["sort"],
): CollectionSortConfig {
  switch (sort) {
    case "price-asc":
      return {
        collectionSortKey: "PRICE" as ProductCollectionSortKeys,
        allProductsSortKey: "PRICE" as ProductSortKeys,
        reverse: false,
      };

    case "price-desc":
      return {
        collectionSortKey: "PRICE" as ProductCollectionSortKeys,
        allProductsSortKey: "PRICE" as ProductSortKeys,
        reverse: true,
      };

    case "newest":
      return {
        collectionSortKey: "CREATED" as ProductCollectionSortKeys,
        allProductsSortKey: "CREATED_AT" as ProductSortKeys,
        reverse: true,
      };

    case "name-asc":
      return {
        collectionSortKey: "TITLE" as ProductCollectionSortKeys,
        allProductsSortKey: "TITLE" as ProductSortKeys,
        reverse: false,
      };

    case "name-desc":
      return {
        collectionSortKey: "TITLE" as ProductCollectionSortKeys,
        allProductsSortKey: "TITLE" as ProductSortKeys,
        reverse: true,
      };

    case "featured":
    default:
      return {
        collectionSortKey: "BEST_SELLING" as ProductCollectionSortKeys,
        allProductsSortKey: "BEST_SELLING" as ProductSortKeys,
        reverse: false,
      };
  }
}
function quote(value: string): string {
  return `"${value}"`;
}

function buildOrGroup(field: string, values: string[]): string | null {
  if (!values.length) {
    return null;
  }

  if (values.length === 1) {
    return `${field}:${quote(values[0])}`;
  }

  return `(${values.map((value) => `${field}:${quote(value)}`).join(" OR ")})`;
}

function buildSearchQuery(filters: CollectionListingFilters): string {
  const clauses: string[] = [];

  const groups = [
    ["product_type", filters.type],
    ["tag", filters.category],
    ["tag", filters.region],
    ["tag", filters.theme],
    ["tag", filters.material],
    ["tag", filters.special],
  ] as const;

  for (const [field, values] of groups) {
    const clause = buildOrGroup(field, values);

    if (clause) {
      clauses.push(clause);
    }
  }

  if (filters.available === true) {
    clauses.push("available_for_sale:true");
  }

  if (filters.minPrice !== null) {
    clauses.push(`variants.price:>=${filters.minPrice}`);
  }

  if (filters.maxPrice !== null) {
    clauses.push(`variants.price:<=${filters.maxPrice}`);
  }

  clauses.push("-tag:hidden");

  return clauses.join(" AND ");
}

function buildCollectionFilters(
  filters: CollectionListingFilters,
): ProductFilter[] {
  const productFilters: ProductFilter[] = [];

  for (const category of filters.category) {
    productFilters.push({
      productType: category.charAt(0).toUpperCase() + category.slice(1),
    });
  }

  for (const theme of filters.theme) {
    productFilters.push({
      tag: theme,
    });
  }

  for (const region of filters.region) {
    productFilters.push({
      tag: region,
    });
  }

  for (const material of filters.material) {
    productFilters.push({
      tag: material,
    });
  }

  for (const special of filters.special) {
    productFilters.push({
      tag: special,
    });
  }

  if (filters.available === true) {
    productFilters.push({
      available: true,
    });
  }

  if (filters.minPrice !== null || filters.maxPrice !== null) {
    productFilters.push({
      price: {
        min: filters.minPrice ?? undefined,
        max: filters.maxPrice ?? undefined,
      },
    });
  }

  return productFilters;
}

export async function getCollectionListing(
  filters: CollectionListingFilters,
  handle = "all",
): Promise<CollectionListingModel> {
  const sort = buildSort(filters.sort);
  const pagination = buildPagination(filters);

  if (handle === "all") {
    const data = await getAllProducts({
      query: buildSearchQuery(filters),
      sortKey: sort.allProductsSortKey,
      reverse: sort.reverse,
      ...pagination,
    });

    return mapAllProductsListing(data, filters, mapBestsellingProduct);
  }

  const data = await getCollectionProducts({
    handle,
    filters: buildCollectionFilters(filters),
    sortKey: sort.collectionSortKey,
    reverse: sort.reverse,
    ...pagination,
  });

  return mapCollectionListing(data, filters, mapBestsellingProduct);
}
