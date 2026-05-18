import type {ProductCardFragment, CollectionProductsQuery, AllProductsQuery} from 'storefrontapi.generated';
import type {CollectionListingModel, ProductCardModel} from './product.types';

export function mapProductCard(
  product: ProductCardFragment,
): ProductCardModel {
  return {
    id: product.id,
    title: product.title,
    handle: product.handle,
    availableForSale:
      product.availableForSale,

    featuredImage:
      product.featuredImage
        ? {
            url:
              product.featuredImage.url,

            altText:
              product.featuredImage.altText ??
              null,

            width:
              product.featuredImage.width ??
              null,

            height:
              product.featuredImage.height ??
              null,
          }
        : null,

    price:
      product.priceRange
        .minVariantPrice,

    compareAtPrice:
      product.compareAtPriceRange
        ?.minVariantPrice ?? null,
  };
}

export function mapCollectionListing(
    result:
      CollectionProductsQuery,
    filters:
      CollectionListingModel['filters'],
  ): CollectionListingModel {
    const collection =
      result.collection;
  
    if (!collection) {
      throw new Error(
        'Collection not found',
      );
    }
  
    return {
      collection: {
        id: collection.id,
        title: collection.title,
        handle:
          collection.handle,
      },
  
      products:
        collection.products.nodes.map(
          mapProductCard,
        ),
  
      pageInfo:
        collection.products
          .pageInfo,
  
      filters,
    };
  }

  export function mapAllProductsListing(
    result: AllProductsQuery,
    filters: CollectionListingModel['filters'],
  ): CollectionListingModel {
    return {
      collection: {
        id: 'all',
        title: 'All Products',
        handle: 'all',
      },
  
      products:
        result.products.nodes.map(
          mapProductCard,
        ),
  
      pageInfo:
        result.products.pageInfo,
  
      filters,
    };
  }