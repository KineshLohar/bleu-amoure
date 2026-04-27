/**
 * /collections/$handle — Bleu Amoure
 *
 * URL is the single source of truth. No useState for filters.
 * Collection is locked to the route handle — never in the URL.
 *
 * URL params (only these — no ?collection= since the route IS the collection):
 *   ?category=earrings
 *   ?price=under-10k|10k-25k|25k-50k|above-50k
 *   ?special=new|bestseller|sale
 *   ?sort=featured|price-asc|price-desc|newest|name-asc
 *   ?page=2
 *
 * Sections:
 *   1. Cinematic hero
 *   2. Philosophy strip
 *   3. Category sub-nav (URL-driven, only this collection's categories)
 *   4. Sidebar + grid (price, special, sort — all URL-driven, no collection picker)
 *   5. Pagination (24 per page)
 *   6. Related collections
 */

import {useMemo, useState} from 'react';
import {Link, useParams, useSearchParams} from 'react-router';
import {
  ALL_PRODUCTS,
  filterAndSort,
  CATEGORIES,
  type FilterState,
} from '~/data/mock-products';
import {COLLECTION_META, FALLBACK_COLLECTION} from '~/data/mock-collections';
import {
  PAGE_SIZE,
  readFiltersFromUrl,
  filtersToParams,
  Pagination,
  CollectionEndOrnament,
  EmptyState,
} from '~/lib/collection-utils';
import {cn} from '~/lib/utils';
import { CollectionHero } from '~/components/collection/CollectionHero';
import { FilterSidebar } from '~/components/collection/FilterSidebar';
import { SortBar } from '~/components/collection/Sortbar';
import { ProductCard } from '~/components/home/ProductCard';
import { RelatedCollections } from '~/components/collection/RelatedCollections';

// ── Category sub-nav ──────────────────────────────────────────────────────────

function CategoryNav({
  activeCategory,
  availableCategories,
  onSelect,
}: {
  activeCategory: string | null;
  availableCategories: string[];
  onSelect: (cat: string | null) => void;
}) {
  const cats = CATEGORIES.filter((c) => availableCategories.includes(c.id));
  if (cats.length < 2) return null;

  return (
    <div className="bg-ivory border-b border-pearl sticky top-[72px] z-20">
      <div className="container-bleu">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-3">
          <button
            onClick={() => onSelect(null)}
            className={cn(
              'flex-shrink-0 px-4 py-2 rounded-full font-sans text-xs tracking-wide transition-all duration-200',
              !activeCategory
                ? 'bg-navy-900 text-ivory'
                : 'text-ink-soft hover:text-navy-900 hover:bg-navy-900/6',
            )}
          >
            All
          </button>
          {cats.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelect(activeCategory === cat.id ? null : cat.id)}
              className={cn(
                'flex-shrink-0 px-4 py-2 rounded-full font-sans text-xs tracking-wide transition-all duration-200',
                activeCategory === cat.id
                  ? 'bg-navy-900 text-ivory'
                  : 'text-ink-soft hover:text-navy-900 hover:bg-navy-900/6',
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CollectionHandle() {
  const {handle = ''} = useParams<{handle: string}>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  // ── Resolve collection metadata ──────────────────────────────────────────
  const collection = useMemo(
    () =>
      COLLECTION_META[handle] ?? {
        ...FALLBACK_COLLECTION,
        handle,
        title: handle
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' '),
      },
    [handle],
  );

  // ── Products in this collection ──────────────────────────────────────────
  const collectionProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.tags.includes(handle)),
    [handle],
  );

  // Categories that actually exist in this collection
  const availableCategories = useMemo(
    () => [...new Set(collectionProducts.map((p) => p.productType))],
    [collectionProducts],
  );

  // ── Filters — read from URL, locked collection ───────────────────────────
  const filters = useMemo(
    () => readFiltersFromUrl(searchParams, handle),
    [searchParams, handle],
  );

  const currentPage = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));

  // ── Write filters back to URL ────────────────────────────────────────────
  const setFilters = (next: Partial<FilterState>, resetPage = true) => {
    // Always keep collections locked to this handle
    const merged: FilterState = {...filters, ...next, collections: [handle]};
    const page = resetPage ? 1 : currentPage;
    setSearchParams(filtersToParams(merged, page, handle), {replace: true});
  };

  const clearFilters = () => setSearchParams({}, {replace: true});

  /**
   * removeFilter — called by SortBar when user clicks × on a filter pill.
   *
   * key is keyof FilterState: 'category' | 'collections' | 'priceRange' | 'special' | 'sort'
   *
   * On the handle page, 'collections' is locked — we silently ignore it.
   * TypeScript correctly narrows that after the `if (key === 'collections') return`
   * guard, key can only be 'category' | 'priceRange' | 'special' | 'sort',
   * so the `setFilters({[key]: null})` call is safe.
   */
  const removeFilter = (key: keyof FilterState, _value?: string) => {
    // Collections are locked to this route — cannot be removed
    if (key === 'collections') return;

    // For all other keys, null them out
    setFilters({[key]: null} as Partial<FilterState>);
  };

  const setPage = (page: number) => {
    setSearchParams(filtersToParams(filters, page, handle), {replace: false});
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  // ── Computed results ─────────────────────────────────────────────────────
  const allResults = useMemo(
    () => filterAndSort(collectionProducts, filters),
    [collectionProducts, filters],
  );

  const totalPages = Math.max(1, Math.ceil(allResults.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const pageResults = useMemo(
    () => allResults.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [allResults, safePage],
  );

  return (
    <div className="min-h-screen bg-ivory">

      {/* ── 1. Cinematic hero ────────────────────────────────────────── */}
      <CollectionHero
        collection={collection}
        productCount={collectionProducts.length}
      />

      {/* ── 2. Philosophy strip ──────────────────────────────────────── */}
      <div className="bg-white border-b border-pearl">
        <div className="container-bleu py-7 lg:py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <p
              className="font-serif text-navy-900/55 font-light italic leading-relaxed"
              style={{fontSize: 'clamp(1rem, 2vw, 1.2rem)', maxWidth: '65ch'}}
            >
              &ldquo;{collection.philosophy}&rdquo;
            </p>
            <Link
              to="/collections"
              className="flex-shrink-0 flex items-center gap-2 group"
            >
              <span
                className="font-sans text-ink-muted group-hover:text-gold-700 border-b border-ink-muted/30 group-hover:border-gold-500/40 pb-px transition-all"
                style={{fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
              >
                All Collections
              </span>
              <svg
                width="14" height="7" viewBox="0 0 14 7" fill="none"
                className="text-ink-muted group-hover:text-gold-600 group-hover:translate-x-1 transition-all duration-300"
              >
                <path d="M0 3.5H12M8.5 1L12.5 3.5L8.5 6" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* ── 3. Category sub-nav (sticky) ─────────────────────────────── */}
      <CategoryNav
        activeCategory={filters.category}
        availableCategories={availableCategories}
        onSelect={(cat) => setFilters({category: cat})}
      />

      {/* ── 4. Sidebar + grid ────────────────────────────────────────── */}
      <div className="container-bleu py-10 lg:py-12">
        <div className="flex gap-10 lg:gap-12 items-start">

          {/* Sidebar — hideCollections + only show categories in this collection */}
          <FilterSidebar
            filters={filters}
            onChange={(next) => setFilters(next)}
            onClear={clearFilters}
            totalResults={allResults.length}
            hideCollections={true}
            availableCategories={availableCategories}
            open={mobileFilterOpen}
            onClose={() => setMobileFilterOpen(false)}
          />

          {/* Main content */}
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

            {/* Pagination context */}
            {allResults.length > PAGE_SIZE && (
              <p
                className="font-sans text-ink-muted mb-6 -mt-2"
                style={{fontSize: '0.8rem'}}
              >
                Page {safePage} of {totalPages} · {allResults.length} pieces
              </p>
            )}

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
                    label={`${allResults.length} pieces in ${collection.title}`}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── 5. Related collections ────────────────────────────────────── */}
      <RelatedCollections
        handles={collection.related}
        currentHandle={handle}
      />
    </div>
  );
}







// import {redirect, useLoaderData} from 'react-router';
// import type {Route} from './+types/collections.$handle';
// import {getPaginationVariables, Analytics} from '@shopify/hydrogen';
// import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
// import {redirectIfHandleIsLocalized} from '~/lib/redirect';
// import {ProductItem} from '~/components/ProductItem';
// import type {ProductItemFragment} from 'storefrontapi.generated';

// export const meta: Route.MetaFunction = ({data}) => {
//   return [{title: `Hydrogen | ${data?.collection.title ?? ''} Collection`}];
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
// async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
//   const {handle} = params;
//   const {storefront} = context;
//   const paginationVariables = getPaginationVariables(request, {
//     pageBy: 8,
//   });

//   if (!handle) {
//     throw redirect('/collections');
//   }

//   const [{collection}] = await Promise.all([
//     storefront.query(COLLECTION_QUERY, {
//       variables: {handle, ...paginationVariables},
//       // Add other queries here, so that they are loaded in parallel
//     }),
//   ]);

//   if (!collection) {
//     throw new Response(`Collection ${handle} not found`, {
//       status: 404,
//     });
//   }

//   // The API handle might be localized, so redirect to the localized handle
//   redirectIfHandleIsLocalized(request, {handle, data: collection});

//   return {
//     collection,
//   };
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
//   const {collection} = useLoaderData<typeof loader>();

//   return (
//     <div className="collection">
//       <h1>{collection.title}</h1>
//       <p className="collection-description">{collection.description}</p>
//       <PaginatedResourceSection<ProductItemFragment>
//         connection={collection.products}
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
//       <Analytics.CollectionView
//         data={{
//           collection: {
//             id: collection.id,
//             handle: collection.handle,
//           },
//         }}
//       />
//     </div>
//   );
// }

// const PRODUCT_ITEM_FRAGMENT = `#graphql
//   fragment MoneyProductItem on MoneyV2 {
//     amount
//     currencyCode
//   }
//   fragment ProductItem on Product {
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
//         ...MoneyProductItem
//       }
//       maxVariantPrice {
//         ...MoneyProductItem
//       }
//     }
//   }
// ` as const;

// // NOTE: https://shopify.dev/docs/api/storefront/2022-04/objects/collection
// const COLLECTION_QUERY = `#graphql
//   ${PRODUCT_ITEM_FRAGMENT}
//   query Collection(
//     $handle: String!
//     $country: CountryCode
//     $language: LanguageCode
//     $first: Int
//     $last: Int
//     $startCursor: String
//     $endCursor: String
//   ) @inContext(country: $country, language: $language) {
//     collection(handle: $handle) {
//       id
//       handle
//       title
//       description
//       products(
//         first: $first,
//         last: $last,
//         before: $startCursor,
//         after: $endCursor
//       ) {
//         nodes {
//           ...ProductItem
//         }
//         pageInfo {
//           hasPreviousPage
//           hasNextPage
//           endCursor
//           startCursor
//         }
//       }
//     }
//   }
// ` as const;
