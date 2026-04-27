/**
 * /collections/all — Bleu Amoure
 *
 * URL is the single source of truth. No useState for filters.
 * Every filter read comes from useSearchParams.
 * Every filter write calls setSearchParams.
 *
 * URL params:
 *   ?category=earrings
 *   ?collection=kundan          (multi: ?collection=kundan&collection=polki)
 *   ?price=under-10k|10k-25k|25k-50k|above-50k
 *   ?special=new|bestseller|sale
 *   ?sort=featured|price-asc|price-desc|newest|name-asc
 *   ?page=1
 */

import {useMemo, useState} from 'react';
import {useSearchParams} from 'react-router';
import { FilterSidebar } from '~/components/collection/FilterSidebar';
import { SortBar } from '~/components/collection/Sortbar';
import { ProductCard } from '~/components/home/ProductCard';
import {
  ALL_PRODUCTS,
  filterAndSort,
  CATEGORIES,
  type FilterState,
} from '~/data/mock-products';
import {
  PAGE_SIZE,
  readFiltersFromUrl,
  filtersToParams,
  Pagination,
  CollectionEndOrnament,
  EmptyState,
} from '~/lib/collection-utils';
import {cn} from '~/lib/utils';

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CollectionsAll() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  // ── Filters — read directly from URL ────────────────────────────────────
  const filters = useMemo(
    () => readFiltersFromUrl(searchParams),
    [searchParams],
  );

  const currentPage = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));

  // ── Write filters to URL (replace so back button works at page level) ───
  const setFilters = (next: Partial<FilterState>, resetPage = true) => {
    const merged: FilterState = {...filters, ...next};
    const page = resetPage ? 1 : currentPage;
    setSearchParams(filtersToParams(merged, page), {replace: true});
  };

  const clearFilters = () => setSearchParams({}, {replace: true});

  // removeFilter is called by SortBar pills
  // key is already 'category' | 'priceRange' | 'special' | 'sort'
  // because SortBar never passes 'collections' directly on the all page —
  // it passes individual collection values via the value param
  const removeFilter = (key: keyof FilterState, value?: string) => {
    if (key === 'collections') {
      // Remove one collection from the multi-select array
      const next = value
        ? filters.collections.filter((c) => c !== value)
        : [];
      setFilters({collections: next});
    } else {
      // category, priceRange, special, sort — just null them out
      setFilters({[key]: null} as Partial<FilterState>);
    }
  };

  // ── Computed results ─────────────────────────────────────────────────────
  const allResults = useMemo(
    () => filterAndSort(ALL_PRODUCTS, filters),
    [filters],
  );

  const totalPages = Math.max(1, Math.ceil(allResults.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const pageResults = useMemo(
    () => allResults.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [allResults, safePage],
  );

  const setPage = (page: number) => {
    // Push so back button steps through pages
    setSearchParams(filtersToParams(filters, page), {replace: false});
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  // ── Hero heading ─────────────────────────────────────────────────────────
  const headingLabel = filters.category
    ? (CATEGORIES.find((c) => c.id === filters.category)?.label ?? 'All Jewelry')
    : 'All Jewelry';

  const eyebrow =
    filters.special === 'new'        ? 'New Arrivals' :
    filters.special === 'bestseller' ? 'The Edit'     :
    filters.collections.length === 1
      ? filters.collections[0].charAt(0).toUpperCase() + filters.collections[0].slice(1)
      : 'The Collection';

  return (
    <div className="min-h-screen bg-ivory">

      {/* ── Page hero ──────────────────────────────────────────────── */}
      {/* <div className="bg-ivory-dark border-b border-pearl">
        <div className="container-bleu py-16 lg:py-20">
          <div className="max-w-2xl">
            <span
              className="block font-sans text-gold-600 mb-4"
              style={{fontSize: '0.625rem', letterSpacing: '0.25em', textTransform: 'uppercase'}}
            >
              {eyebrow}
            </span>
            <h1
              className="font-serif text-navy-900 font-light tracking-tight"
              style={{fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.05}}
            >
              {headingLabel}
            </h1>
            <p className="mt-4 font-sans text-ink-muted" style={{fontSize: '0.875rem'}}>
              {allResults.length} {allResults.length === 1 ? 'piece' : 'pieces'}
              {totalPages > 1 && (
                <span className="ml-2 text-ink-muted/60">
                  — page {safePage} of {totalPages}
                </span>
              )}
            </p>
          </div>
        </div>
      </div> */}

      {/* ── Body ───────────────────────────────────────────────────── */}
      <div className="container-bleu py-6 lg:py-14-">
        <div className="flex gap-10 lg:gap-14 items-start">

          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onChange={(next) => setFilters(next)}
            onClear={clearFilters}
            totalResults={allResults.length}
            open={mobileFilterOpen}
            onClose={() => setMobileFilterOpen(false)}
          />

          {/* Main */}
          <div className="flex-1 min-w-0">

            <SortBar
              filters={filters}
              onSortChange={(sort) => setFilters({sort})}
              onRemoveFilter={removeFilter}
              totalResults={allResults.length}
              gridCols={gridCols}
              onGridToggle={() => setGridCols((v) => (v === 4 ? 3 : 4))}
              onFilterOpen={() => setMobileFilterOpen(true)}
            />

            {pageResults.length === 0 ? (
              <EmptyState onClear={clearFilters} />
            ) : (
              <>
                <div
                  className={cn(
                    'grid gap-x-5 gap-y-12',
                    gridCols === 4
                      ? 'grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-2 lg:grid-cols-3',
                  )}
                >
                  {pageResults.map((product, i) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={i}
                      loading={i < 8 ? 'eager' : 'lazy'}
                    />
                  ))}
                </div>

                <Pagination
                  current={safePage}
                  total={totalPages}
                  onChange={setPage}
                />

                {safePage === totalPages && (
                  <CollectionEndOrnament
                    label={`${allResults.length} pieces in the collection`}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}








// import type {Route} from './+types/collections.all';
// import {useLoaderData} from 'react-router';
// import {getPaginationVariables, Image, Money} from '@shopify/hydrogen';
// import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
// import {ProductItem} from '~/components/ProductItem';
// import type {CollectionItemFragment} from 'storefrontapi.generated';

// export const meta: Route.MetaFunction = () => {
//   return [{title: `Hydrogen | Products`}];
// };

// export async function loader(args: Route.LoaderArgs) {
//   // Start fetching non-critical data without blocking time to first byte
//   const deferredData = loadDeferredData(args);

//   // Await the critical data required to render initial state of the page
//   const criticalData = await loadCriticalData(args);

//   return {...deferredData, ...criticalData};
// }

// /**
//  * Load data necessary for rendering content above the fold. This is the critical data
//  * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
//  */
// async function loadCriticalData({context, request}: Route.LoaderArgs) {
//   const {storefront} = context;
//   const paginationVariables = getPaginationVariables(request, {
//     pageBy: 8,
//   });

//   const [{products}] = await Promise.all([
//     storefront.query(CATALOG_QUERY, {
//       variables: {...paginationVariables},
//     }),
//     // Add other queries here, so that they are loaded in parallel
//   ]);
//   return {products};
// }

// /**
//  * Load data for rendering content below the fold. This data is deferred and will be
//  * fetched after the initial page load. If it's unavailable, the page should still 200.
//  * Make sure to not throw any errors here, as it will cause the page to 500.
//  */
// function loadDeferredData({context}: Route.LoaderArgs) {
//   return {};
// }

// export default function Collection() {
//   const {products} = useLoaderData<typeof loader>();

//   return (
//     <div className="collection">
//       <h1>Products</h1>
//       <PaginatedResourceSection<CollectionItemFragment>
//         connection={products}
//         resourcesClassName="products-grid"
//       >
//         {({node: product, index}) => (
//           <ProductItem
//             key={product.id}
//             product={product}
//             loading={index < 8 ? 'eager' : undefined}
//           />
//         )}
//       </PaginatedResourceSection>
//     </div>
//   );
// }

// const COLLECTION_ITEM_FRAGMENT = `#graphql
//   fragment MoneyCollectionItem on MoneyV2 {
//     amount
//     currencyCode
//   }
//   fragment CollectionItem on Product {
//     id
//     handle
//     title
//     featuredImage {
//       id
//       altText
//       url
//       width
//       height
//     }
//     priceRange {
//       minVariantPrice {
//         ...MoneyCollectionItem
//       }
//       maxVariantPrice {
//         ...MoneyCollectionItem
//       }
//     }
//   }
// ` as const;

// // NOTE: https://shopify.dev/docs/api/storefront/latest/objects/product
// const CATALOG_QUERY = `#graphql
//   query Catalog(
//     $country: CountryCode
//     $language: LanguageCode
//     $first: Int
//     $last: Int
//     $startCursor: String
//     $endCursor: String
//   ) @inContext(country: $country, language: $language) {
//     products(first: $first, last: $last, before: $startCursor, after: $endCursor) {
//       nodes {
//         ...CollectionItem
//       }
//       pageInfo {
//         hasPreviousPage
//         hasNextPage
//         startCursor
//         endCursor
//       }
//     }
//   }
//   ${COLLECTION_ITEM_FRAGMENT}
// ` as const;
