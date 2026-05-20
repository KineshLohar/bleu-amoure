import { Link, useLoaderData } from 'react-router';
import type { Route } from './+types/collections.all';

import { FilterSidebar } from '~/components/collection/FilterSidebar';
import { SortBar } from '~/components/collection/Sortbar';
import { ProductCard } from '~/components/home/ProductCard';

import {
  buildNextPageUrl,
  buildPreviousPageUrl,
  CollectionEndOrnament,
  EmptyState,
} from '~/lib/collection-utils';

import { cn } from '~/lib/utils';

import { getCollectionListing } from '~/lib/product/product.service.server';


export const meta: Route.MetaFunction =
  () => {
    return [
      {
        title:
          'Bleu Amoure | Collections',
      },
    ];
  };

export async function loader({
  context,
  request,
}: Route.LoaderArgs) {
  return getCollectionListing(
    context,
    request,
    'all',
  );
}

function CollectionPagination({
  previousUrl,
  nextUrl,
}: {
  previousUrl: string | null;
  nextUrl: string | null;
}) {
  if (!previousUrl && !nextUrl) return null;

  return (
    <div className="flex items-center justify-end gap-3 mt-16 pt-10 border-t border-pearl">
      <Link
        to={previousUrl ?? '#'}
        prefetch="intent"
        aria-disabled={!previousUrl}
        className={cn(
          'flex items-center gap-2 px-6 py-3 rounded-md border font-sans transition-all duration-200',
          previousUrl
            ? 'border-pearl hover:border-navy-900/30 text-ink-soft hover:text-navy-900'
            : 'border-pearl/40 text-ink-muted/30 pointer-events-none cursor-not-allowed',
        )}
        style={{ fontSize: '0.775rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}
      >
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M14 4H2M5.5 1L1 4L5.5 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Previous
      </Link>

      {/* End ornament between */}
      {/* <div className="flex items-center gap-2 px-3 opacity-20">
        <div className="h-px w-5 bg-gold-500" />
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M5 1L6 3.5H9L7 5.5L8 8L5 6.5L2 8L3 5.5L1 3.5H4L5 1Z" stroke="#C9A84C" strokeWidth="0.75" fill="none" />
        </svg>
        <div className="h-px w-5 bg-gold-500" />
      </div> */}

      <Link
        to={nextUrl ?? '#'}
        prefetch="intent"
        aria-disabled={!nextUrl}
        className={cn(
          'flex items-center gap-2 px-6 py-3 rounded-md border font-sans transition-all duration-200',
          nextUrl
            ? 'border-pearl hover:border-navy-900/30 text-ink-soft hover:text-navy-900'
            : 'border-pearl/40 text-ink-muted/30 pointer-events-none cursor-not-allowed',
        )}
        style={{ fontSize: '0.775rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}
      >
        Next
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M0 4H12M8.5 1L13 4L8.5 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}

export default function CollectionsAll() {
  const data =
    useLoaderData<
      typeof loader
    >();

  const {
    products,
    filters,
    pageInfo,
  } = data;

  const pathname =
    '/collections/all';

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

  // const activeCategory = filters.category[0];
  // const activeSpecial = filters.special[0];
  // const heading =
  //   activeSpecial === 'bestseller' ? 'Best Sellers' :
  //     // activeSpecial === 'new-arrival' ? 'New Arrivals' :
  //       activeSpecial === 'sale' ? 'On Sale' :
  //         activeCategory ? activeCategory.replace(/-/g, ' ') :
  //           'All Jewelry';


  return (
    <div className="min-h-screen bg-ivory">
      <div className="container-bleu py-6 lg:py-14-">
        <div className="flex gap-10 lg:gap-14- items-start">
          <FilterSidebar
            filters={filters}
            pathname={pathname}
          />

          <div className="flex-1 min-w-0">
            <SortBar
              filters={filters}
              totalResults={products.length}
              pathname={pathname}
            />

            {products.length ===
              0 ? (
              <EmptyState />
            ) : (
              <>
                <div
                  className={cn(
                    'grid gap-x-5 gap-y-12',
                    'grid-cols-2 lg:grid-cols-4',
                  )}
                >
                  {products.map(
                    (
                      product,
                      i,
                    ) => (
                      <ProductCard
                        key={
                          product.id
                        }
                        product={
                          product
                        }
                        index={i}
                        loading={
                          i < 8
                            ? 'eager'
                            : 'lazy'
                        }
                      />
                    ),
                  )}
                </div>

                <CollectionPagination
                  previousUrl={previousPageUrl}
                  nextUrl={nextPageUrl}
                />

                {!pageInfo.hasNextPage && products.length > 0 && (
                  <div className="text-center mt-10">
                    <div className="flex items-center justify-center gap-4 opacity-20">
                      <div className="h-px w-14 bg-gold-500" />
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1L7 4.5H11L8 6.5L9 10L6 8L3 10L4 6.5L1 4.5H5L6 1Z"
                          stroke="#C9A84C" strokeWidth="0.75" fill="none" />
                      </svg>
                      <div className="h-px w-14 bg-gold-500" />
                    </div>
                    <p className="mt-3 font-sans text-ink-muted" style={{ fontSize: '0.8rem' }}>
                      {products.length} {products.length === 1 ? 'piece' : 'pieces'}
                    </p>
                  </div>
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
