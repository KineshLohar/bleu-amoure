/**
 * SHARED COLLECTION UTILITIES — Bleu Amoure
 * Pagination component + URL read/write helpers
 * Used by both /collections/all and /collections/$handle
 */

import {cn} from '~/lib/utils';
import type {FilterState} from '~/data/mock-products';
import type { CollectionListingFilters } from './product/product.types';
import { Link } from 'react-router';

// ── Constants ─────────────────────────────────────────────────────────────────

export const PAGE_SIZE = 10;

// ── URL helpers ───────────────────────────────────────────────────────────────

/**
 * Read FilterState from URLSearchParams.
 * `lockedCollection` — when set (handle page), always forces collections: [handle]
 */
export function readFiltersFromUrl(
  sp: URLSearchParams,
  lockedCollection?: string,
): FilterState {
  return {
    category:    sp.get('category'),
    collections: lockedCollection
      ? [lockedCollection]
      : sp.getAll('collection'),          // /all supports ?collection=kundan&collection=polki
    priceRange:  sp.get('price'),
    special:     sp.get('special'),
    sort:        sp.get('sort') ?? 'featured',
  };
}

/**
 * Serialise FilterState back to URLSearchParams record.
 * Omits defaults to keep URLs clean and shareable.
 */
export function filtersToParams(
  f: FilterState,
  page: number,
  lockedCollection?: string,
): Record<string, string | string[]> {
  const p: Record<string, string | string[]> = {};

  if (f.category)              p.category   = f.category;
  if (f.priceRange)            p.price      = f.priceRange;
  if (f.special)               p.special    = f.special;
  if (f.sort !== 'featured')   p.sort       = f.sort;
  if (page > 1)                p.page       = String(page);

  // Only write collections on /all page (handle page locks it via the route itself)
  if (!lockedCollection && f.collections.length > 0) {
    p.collection = f.collections;         // array → multiple ?collection= params
  }

  return p;
}

// ── Pagination ────────────────────────────────────────────────────────────────

interface PaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

export function Pagination({current, total, onChange}: PaginationProps) {
  if (total <= 1) return null;

  // Page range with ellipsis: 1 … 4 5 6 … 10
  const pages: (number | '…')[] = [];

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    pages.push(1);
    if (current > 3) pages.push('…');
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      pages.push(i);
    }
    if (current < total - 2) pages.push('…');
    pages.push(total);
  }

  return (
    <div className="flex items-center justify-end gap-1.5 mt-16 pt-10 border-t border-pearl">
      {/* Prev */}
      <button
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        aria-label="Previous page"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-pearl hover:border-gold-600/30 text-ink-soft hover:text-gold-700 disabled:opacity-25 disabled:cursor-not-allowed transition-all"
      >
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M14 4H2M5.5 1L1 4L5.5 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Page numbers */}
      {pages.map((p, i) =>
        p === '…' ? (
          <span
            key={`ellipsis-${i}`}
            className="w-9 h-9 flex items-center justify-center text-ink-muted font-sans"
            style={{fontSize: '0.8rem'}}
          >
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p as number)}
            aria-current={p === current ? 'page' : undefined}
            className={cn(
              'w-9 h-9 flex items-center justify-center rounded-lg font-sans transition-all duration-200 cursor-pointer',
              p === current
                ? 'bg-gold-600 text-ivory'
                : 'border border-pearl hover:border-gold-500/30 text-ink-soft hover:text-gold-700',
            )}
            style={{fontSize: '0.8rem'}}
          >
            {p}
          </button>
        ),
      )}

      {/* Next */}
      <button
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        aria-label="Next page"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-pearl hover:border-gold-600/30 text-ink-soft hover:text-gold-700 disabled:opacity-25 disabled:cursor-not-allowed transition-all"
      >
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M0 4H12M8.5 1L13 4L8.5 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

// ── End ornament ──────────────────────────────────────────────────────────────

export function CollectionEndOrnament({label}: {label: string}) {
  return (
    <div className="text-center mt-10">
      <div className="flex items-center justify-center gap-4 opacity-20">
        <div className="h-px w-16 bg-gold-500" />
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
            stroke="#C9A84C"
            strokeWidth="0.75"
            fill="none"
          />
        </svg>
        <div className="h-px w-16 bg-gold-500" />
      </div>
      <p className="mt-3 font-sans text-ink-muted" style={{fontSize: '0.8rem'}}>
        {label}
      </p>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────

interface EmptyStateProps {
  clearUrl?: string;
}

export function EmptyState({
  clearUrl = '/collections/all',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-36 text-center">
      <div className="mb-8 opacity-10">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <path
            d="M28 4L33 20H50L36.5 30L42 46L28 37L14 46L19.5 30L6 20H23L28 4Z"
            stroke="#0A1628"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>
      <h3
        className="font-serif text-navy-900 font-light mb-3"
        style={{fontSize: '1.875rem'}}
      >
        No pieces found.
      </h3>
      <p className="text-ink-muted font-sans mb-8" style={{fontSize: '0.9rem'}}>
        Try a different filter or browse the full collection.
      </p>
      <Link
        to={clearUrl}
        prefetch="intent"
        className="font-sans text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
        style={{
          fontSize: '0.75rem',
          letterSpacing:
            '0.12em',
          textTransform:
            'uppercase',
        }}
      >
        Clear All Filters
      </Link>
    </div>
  );
}


function setCsvParam(
  params: URLSearchParams,
  key: string,
  values: string[],
) {
  if (!values.length) {
    return;
  }

  params.set(key, values.join(','));
}

export function buildCollectionUrl(
  pathname: string,
  filters: CollectionListingFilters,
  overrides?: Partial<CollectionListingFilters>,
) {
  const next = {
    ...filters,
    ...overrides,
  };

  const params = new URLSearchParams();

  setCsvParam(params, 'type', next.type);
  setCsvParam(
    params,
    'category',
    next.category,
  );
  setCsvParam(
    params,
    'region',
    next.region,
  );
  setCsvParam(
    params,
    'theme',
    next.theme,
  );
  setCsvParam(
    params,
    'material',
    next.material,
  );
  setCsvParam(
    params,
    'special',
    next.special,
  );

  if (
    next.minPrice !== null
  ) {
    params.set(
      'minPrice',
      String(next.minPrice),
    );
  }

  if (
    next.maxPrice !== null
  ) {
    params.set(
      'maxPrice',
      String(next.maxPrice),
    );
  }

  if (
    next.available !== null
  ) {
    params.set(
      'available',
      String(next.available),
    );
  }

  if (next.sort) {
    params.set('sort', next.sort);
  }

  if (next.after) {
    params.set('after', next.after);
  }

  if (next.before) {
    params.set(
      'before',
      next.before,
    );
  }

  const query =
    params.toString();

  return query
    ? `${pathname}?${query}`
    : pathname;
}

export function buildNextPageUrl(
  pathname: string,
  filters: CollectionListingFilters,
  cursor: string,
) {
  return buildCollectionUrl(
    pathname,
    {
      ...filters,
      after: null,
      before: null,
    },
    {
      after: cursor,
      before: null,
    },
  );
}

export function buildPreviousPageUrl(
  pathname: string,
  filters: CollectionListingFilters,
  cursor: string,
) {
  return buildCollectionUrl(
    pathname,
    {
      ...filters,
      after: null,
      before: null,
    },
    {
      before: cursor,
      after: null,
    },
  );
}