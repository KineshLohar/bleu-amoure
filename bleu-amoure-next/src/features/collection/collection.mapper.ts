// features/collection/collection.mapper.ts

import type {
    AllProductsQuery,
    CollectionProductsQuery,
  } from "@/types/storefront.generated";
  
  import type { ProductCardModel } from "@/features/product/product-card.types";
  
  import type {
    CollectionListingFilters,
    CollectionModel,
    CollectionPageInfoModel,
  } from "./collection.types";
  
  function mapPageInfo(
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
      startCursor?: string | null;
      endCursor?: string | null;
    },
  ): CollectionPageInfoModel {
    return {
      hasNextPage: pageInfo.hasNextPage,
      hasPreviousPage: pageInfo.hasPreviousPage,
      startCursor: pageInfo.startCursor ?? null,
      endCursor: pageInfo.endCursor ?? null,
    };
  }
  
  function mapCollection(
    collection: NonNullable<
      CollectionProductsQuery["collection"] & {
        philosophy?: {value: string};
        subtitle?: {value: string};
      }
    >,
  ): CollectionModel {

    console.log("COLLECTION ", collection);
    
    return {
      id: collection.id,
      title: collection.title,
      handle: collection.handle,
      description: collection.description,
      image: collection.image
        ? {
            url: collection.image.url,
            altText: collection.image.altText ?? null,
            width: collection.image.width ?? null,
            height: collection.image.height ?? null,
          }
        : null,
      seo: {
        title: collection.seo.title ?? null,
        description: collection.seo.description ?? null,
      },
      philosophy: collection?.philosophy?.value ?? "",
      subtitle: collection?.subtitle?.value ?? ""
    };
  }
  
  export function mapAllProductsListing(
    data: AllProductsQuery,
    filters: CollectionListingFilters,
    mapProduct: (
      product: AllProductsQuery["products"]["nodes"][number],
    ) => ProductCardModel,
  ) {
    return {
      collection: null,
      products: data.products.nodes.map(mapProduct),
      pageInfo: mapPageInfo(data.products.pageInfo),
      filters,
    };
  }
  
  export function mapCollectionListing(
    data: CollectionProductsQuery,
    filters: CollectionListingFilters,
    mapProduct: (
      product: CollectionProductsQuery["collection"] extends infer T
        ? T extends { products: { nodes: infer N } }
          ? N extends Array<infer P>
            ? P
            : never
          : never
        : never,
    ) => ProductCardModel,
  ) {
    const collection = data.collection;
  
    if (!collection) {
      return {
        collection: null,
        products: [],
        pageInfo: {
          hasNextPage: false,
          hasPreviousPage: false,
          startCursor: null,
          endCursor: null,
        },
        filters,
      };
    }
  
    return {
      collection: mapCollection(collection),
      products: collection.products.nodes.map(mapProduct),
      pageInfo: mapPageInfo(collection.products.pageInfo),
      filters,
    };
  }