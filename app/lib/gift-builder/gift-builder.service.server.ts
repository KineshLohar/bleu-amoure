import type {
    RouteContext,
  } from '../types/route-context';
  
  import {
    mapGiftBuilderProducts,
  } from './gift-builder.mapper';
  
  import {
    fetchGiftBuilderProducts,
  } from './gift-builder.repository';
  
  interface GetGiftBuilderProductsArgs {
    first?: number;
    after?: string | null;
    query?: string;
  }
  
  export async function getGiftBuilderProducts(
    context: RouteContext,
    args: GetGiftBuilderProductsArgs = {},
  ) {
    const data =
      await fetchGiftBuilderProducts(
        context,
        {
          first:
            args.first ??
            24,
  
          after:
            args.after ??
            null,
  
          query:
            args.query ??
            'status:active',
        },
      );
  
    return mapGiftBuilderProducts(
      data,
    );
  }