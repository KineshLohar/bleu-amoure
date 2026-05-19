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

import { useMemo, useState } from 'react';
import { isRouteErrorResponse, Link, useLoaderData, useParams, useRouteError, useSearchParams } from 'react-router';
import {
  ALL_PRODUCTS,
  filterAndSort,
  CATEGORIES,
  type FilterState,
} from '~/data/mock-products';
import { COLLECTION_META, FALLBACK_COLLECTION } from '~/data/mock-collections';
import {
  PAGE_SIZE,
  readFiltersFromUrl,
  filtersToParams,
  Pagination,
  CollectionEndOrnament,
  EmptyState,
  buildNextPageUrl,
  buildPreviousPageUrl,
} from '~/lib/collection-utils';
import { cn } from '~/lib/utils';
import { CollectionHero } from '~/components/collection/CollectionHero';
import { FilterSidebar } from '~/components/collection/FilterSidebar';
import { SortBar } from '~/components/collection/Sortbar';
import { ProductCard } from '~/components/home/ProductCard';
import { RelatedCollections } from '~/components/collection/RelatedCollections';
import type { Route } from './+types/collections.$handle';
import { getCollectionListing } from '~/lib/product/product.service.server';
import { CategoryNav } from '~/components/collection/CategoryNav';

// ── Category sub-nav ──────────────────────────────────────────────────────────

export const meta: Route.MetaFunction = ({
  data,
}) => {
  return [
    {
      title:
        data?.collection
          ?.seo?.title ??
        `${data?.collection?.title ?? 'Collection'} | Bleu Amoure`,
    },
    {
      name: 'description',
      content:
        data?.collection
          ?.seo
          ?.description ??
        data?.collection
          ?.description ??
        '',
    },
  ];
};

export async function loader({
  context,
  request,
  params,
}: Route.LoaderArgs) {
  const handle =
    params.handle;

  if (!handle) {
    throw new Response(
      'Collection not found',
      {
        status: 404,
      },
    );
  }

  return getCollectionListing(
    context,
    request,
    handle,
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CollectionHandle() {

  const data =
    useLoaderData<
      typeof loader
    >();

  const {
    collection,
    products,
    filters,
    pageInfo,
    // availableFilters
  } = data;

  const pathname = `/collections/${collection.handle}`;

  const nextPageUrl =
    pageInfo.hasNextPage &&
      pageInfo.endCursor
      ? buildNextPageUrl(
        pathname,
        filters,
        pageInfo.endCursor,
      )
      : null;

  const previousPageUrl =
    pageInfo.hasPreviousPage &&
      pageInfo.startCursor
      ? buildPreviousPageUrl(
        pathname,
        filters,
        pageInfo.startCursor,
      )
      : null;

  return (
    <div className="min-h-screen bg-ivory">

      <CollectionHero
        collection={{
          title:
            collection.title,

          description:
            collection.description,

          subtitle:
            collection.subtitle,

          philosophy:
            collection.philosophy,

          image:
            collection.image,
        }}
        // productCount={
        //   products.length
        // }
      />

      {/* <div className="bg-white border-b border-pearl">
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
      </div> */}

      {/* <CategoryNav
        pathname={pathname}
        currentCategory={
          filters.category
        }
        availableFilters={
          availableFilters
        }
      /> */}

      <div className="container-bleu py-10 lg:py-12-">
        <div className="flex gap-10 lg:gap-12- items-start">

          <FilterSidebar
            filters={filters}
            isCollectionPage
            pathname={pathname}
          />

          {/* Main content */}
          <div className="flex-1 min-w-0">

            <SortBar
              filters={filters}
              pathname={pathname}
              // isCollectionPage
            />


            {products.length ===
              0 ? (
              <EmptyState
                clearUrl={
                  pathname
                }
              />
            ) : (
              <>
                <div
                  className={cn(
                    'grid gap-x-5 gap-y-12',
                    'grid-cols-2 lg:grid-cols-4',
                  )}
                >
                  {products.map((product, i) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={i}
                      loading={i < 8 ? 'eager' : 'lazy'}
                    />
                  ))}
                </div>

                {(previousPageUrl ||
                  nextPageUrl) && (
                    <div className="mt-16 flex items-center justify-center gap-4">
                      {previousPageUrl ? (
                        <Link
                          to={
                            previousPageUrl
                          }
                          prefetch="intent"
                          className="inline-flex items-center px-6 py-3 border border-black/10 text-sm uppercase tracking-[0.15em]"
                        >
                          Previous
                        </Link>
                      ) : null}

                      {nextPageUrl ? (
                        <Link
                          to={
                            nextPageUrl
                          }
                          prefetch="intent"
                          className="inline-flex items-center px-6 py-3 border border-black/10 text-sm uppercase tracking-[0.15em]"
                        >
                          Next
                        </Link>
                      ) : null}
                    </div>
                  )}
                {!pageInfo.hasNextPage && (
                  <CollectionEndOrnament
                    label={`${products.length} pieces in ${collection.title}`}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── 5. Related collections ────────────────────────────────────── */}
      {/* <RelatedCollections
        handles={collection.related}
        currentHandle={handle}
      /> */}
    </div>
  );
}

export function ErrorBoundary() {
  const error =
    useRouteError();

  if (
    isRouteErrorResponse(
      error,
    )
  ) {
    if (
      error.status === 404
    ) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-ivory px-6">
          <div className="text-center max-w-xl">
            <h1 className="font-serif text-5xl text-navy-900 mb-6">
              Collection Not Found
            </h1>

            <p className="text-ink-muted mb-10">
              The curation you’re seeking is unavailable.
            </p>

            <Link
              to="/collections/all"
              className="inline-flex items-center px-8 py-4 border border-black/10 text-sm uppercase tracking-[0.15em]"
            >
              View Collections
            </Link>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-6">
      <div className="text-center max-w-xl">
        <h1 className="font-serif text-5xl text-navy-900 mb-6">
          Something Went Wrong
        </h1>

        <p className="text-ink-muted mb-4">
          Please try again shortly.
        </p>

        <Link
          to="/collections/all"
          className="inline-flex items-center px-8 py-4 border border-black/10 text-sm uppercase tracking-[0.15em]"
        >
          View Collections
        </Link>
      </div>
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
