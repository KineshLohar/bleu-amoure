import {captureException} from '~/lib/infrastructure/monitoring.server';
import type {RouteContext} from '~/lib/types/route-context';


import {parseBestsellerOptionsSafe} from './product.validation';
import { fetchAllProducts, fetchBestsellersByTag, fetchBestsellersFallback, fetchCollectionProducts } from './product.repository.service';
import { mapAllProductsListing, mapCollectionListing, mapProductCard } from './product.mapper';
import { parseCollectionListingFilters } from './product.schemas';
import { buildCollectionFilters, buildCollectionSort, buildPagination, buildShopifySearchQuery } from './product.query-builder';

export async function getHomepageBestsellers(
  context: RouteContext,
) {
  const {first, tag} =
    parseBestsellerOptionsSafe({
      first: 8,
      tag: 'bestseller',
    });

  try {
    const tagged =
      await fetchBestsellersByTag(
        context,
        first,
        tag,
      );

    const products =
      tagged.length > 0
        ? tagged
        : await fetchBestsellersFallback(
            context,
            first,
          );

    return products.map(
      mapProductCard,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation:
          'homepage_bestsellers',
      },
    });

    return [];
  }
}

export async function getCollectionListing(
  context: RouteContext,
  request: Request,
  handle = 'all',
) {
  try {
    const url = new URL(request.url);

    const parsedFilters =
      parseCollectionListingFilters(
        url.searchParams,
      );

    const filters =
      buildCollectionFilters(
        parsedFilters,
      );

    const sort =
      buildCollectionSort(
        parsedFilters.sort,
      );

    const pagination =
      buildPagination(
        parsedFilters,
      );

      let result;

      if (handle === 'all') {
        result =
          await fetchAllProducts(
            context,
            {
              query:
  buildShopifySearchQuery(
    parsedFilters,
  ),
              sortKey:
                sort.sortKey as any,
              reverse:
                sort.reverse,
              ...pagination,
            },
          );
      
        return mapAllProductsListing(
          result,
          parsedFilters,
        );
      }
      
      result =
        await fetchCollectionProducts(
          context,
          {
            handle,
            filters,
            sortKey:
              sort.sortKey,
            reverse:
              sort.reverse,
            ...pagination,
          },
        );
      
      if (!result?.collection) {
        throw new Response(null, {
          status: 404,
        });
      }
      
      return mapCollectionListing(
        result,
        parsedFilters,
      );
   
  } catch (error) {

    console.log("ERR", JSON.stringify(error));
    
    if (error instanceof Response) {
      throw error;
    }

    captureException(error, {
      metadata: {
        operation:
          'collection_listing',
      },
    });

    return {
      collection: {
        id: '',
        title: '',
        handle,
      },

      products: [],

      pageInfo: {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null,
      },

      filters: {
        type: [],
        category: [],
        region: [],
        theme: [],
        material: [],
        special: [],

        minPrice: null,
        maxPrice: null,

        available: null,

        sort: 'featured' as const,

        after: null,
        before: null,
      },
    };
  }
}