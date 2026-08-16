// features/collection/collection.action.ts

import {
  COLLECTION_SORT_OPTIONS,
  PRODUCT_CATEGORIES,
  PRODUCT_MATERIALS,
  PRODUCT_REGIONS,
  PRODUCT_SPECIALS,
  PRODUCT_THEMES,
  PRODUCT_TYPES,
  type CollectionListingFilters,
  type CollectionSortOption,
} from "./collection.types";

function parseCsv(value: string | null): string[] {
  if (!value) return [];

  return value
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function parseEnumArray<T extends readonly string[]>(
  value: string | null,
  allowed: T,
): T[number][] {
  return parseCsv(value).filter((value): value is T[number] =>
    allowed.includes(value as T[number]),
  );
}

function parseNumber(value: string | null): number | null {
  if (!value) return null;

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

function parseBoolean(value: string | null): boolean | null {
  return value === "true" ? true : null;
}

function parseSort(value: string | null): CollectionSortOption {
  if (
    value &&
    COLLECTION_SORT_OPTIONS.includes(value as CollectionSortOption)
  ) {
    return value as CollectionSortOption;
  }

  return "featured";
}

export function parseCollectionListingFilters(
  searchParams: URLSearchParams,
): CollectionListingFilters {
  const minPrice = parseNumber(searchParams.get("minPrice"));
  const maxPrice = parseNumber(searchParams.get("maxPrice"));

  return {
    type: parseEnumArray(searchParams.get("type"), PRODUCT_TYPES),
    category: parseEnumArray(searchParams.get("category"), PRODUCT_CATEGORIES),
    region: parseEnumArray(searchParams.get("region"), PRODUCT_REGIONS),
    theme: parseEnumArray(searchParams.get("theme"), PRODUCT_THEMES),
    material: parseEnumArray(searchParams.get("material"), PRODUCT_MATERIALS),
    special: parseEnumArray(searchParams.get("special"), PRODUCT_SPECIALS),
    minPrice,
    maxPrice:
      minPrice !== null && maxPrice !== null && maxPrice < minPrice
        ? null
        : maxPrice,
    available: parseBoolean(searchParams.get("available")),
    sort: parseSort(searchParams.get("sort")),
    after: searchParams.get("after"),
    before: searchParams.get("before"),
  };
}

export function buildCollectionUrl(
  pathname: string,
  filters: CollectionListingFilters,
  overrides: Partial<CollectionListingFilters> = {},
): string {
  const next = {
    ...filters,
    ...overrides,
  };

  const params = new URLSearchParams();

  if (next.type.length) {
    params.set("type", next.type.join(","));
  }

  if (next.category.length) {
    params.set("category", next.category.join(","));
  }

  if (next.region.length) {
    params.set("region", next.region.join(","));
  }

  if (next.theme.length) {
    params.set("theme", next.theme.join(","));
  }

  if (next.material.length) {
    params.set("material", next.material.join(","));
  }

  if (next.special.length) {
    params.set("special", next.special.join(","));
  }

  if (next.minPrice !== null) {
    params.set("minPrice", String(next.minPrice));
  }

  if (next.maxPrice !== null) {
    params.set("maxPrice", String(next.maxPrice));
  }

  if (next.available !== null) {
    params.set("available", String(next.available));
  }

  if (next.sort !== "featured") {
    params.set("sort", next.sort);
  }

  if (next.after) {
    params.set("after", next.after);
  }

  if (next.before) {
    params.set("before", next.before);
  }

  const query = params.toString();

  return query ? `${pathname}?${query}` : pathname;
}

export function buildNextPageUrl(
  pathname: string,
  filters: CollectionListingFilters,
  cursor: string,
): string {
  return buildCollectionUrl(
    pathname,
    {
      ...filters,
      after: null,
      before: null,
    },
    {
      after: cursor,
    },
  );
}

export function buildPreviousPageUrl(
  pathname: string,
  filters: CollectionListingFilters,
  cursor: string,
): string {
  return buildCollectionUrl(
    pathname,
    {
      ...filters,
      after: null,
      before: null,
    },
    {
      before: cursor,
    },
  );
}

function getValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function getCsv(value: string | string[] | undefined): string[] {
  const item = getValue(value);

  if (!item) {
    return [];
  }

  return item
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function getNumber(value: string | string[] | undefined): number | null {
  const item = getValue(value);

  if (!item) {
    return null;
  }

  const number = Number(item);

  return Number.isFinite(number) ? number : null;
}

export function parseCollectionSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): CollectionListingFilters {
  const available = getValue(searchParams.available);

  return {
    type: getCsv(searchParams.type) as CollectionListingFilters["type"],

    category: getCsv(
      searchParams.category,
    ) as CollectionListingFilters["category"],

    region: getCsv(searchParams.region) as CollectionListingFilters["region"],

    theme: getCsv(searchParams.theme) as CollectionListingFilters["theme"],

    material: getCsv(
      searchParams.material,
    ) as CollectionListingFilters["material"],

    special: getCsv(
      searchParams.special,
    ) as CollectionListingFilters["special"],

    minPrice: getNumber(searchParams.minPrice),

    maxPrice: getNumber(searchParams.maxPrice),

    available: available === "true" ? true : null,

    sort:
      (getValue(searchParams.sort) as CollectionListingFilters["sort"]) ??
      "featured",

    after: getValue(searchParams.after) ?? null,

    before: getValue(searchParams.before) ?? null,
  };
}
