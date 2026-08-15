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
  result: CollectionProductsQuery,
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

      title:
        collection.title,

      handle:
        collection.handle,

      description:
        collection.description ??
        '',

      image:
        collection.image
          ? {
              url:
                collection.image.url,

              altText:
                collection.image
                  .altText ??
                null,

              width:
                collection.image
                  .width ??
                null,

              height:
                collection.image
                  .height ??
                null,
            }
          : null,

      seo: {
        title:
          collection.seo
            ?.title ??
          null,

        description:
          collection.seo
            ?.description ??
          null,
      },

      philosophy:
        collection
          .philosophy
          ?.value ??
        null,

      subtitle:
        collection
          .subtitle
          ?.value ??
        null,
    },

    products:
      collection.products.nodes.map(
        mapProductCard,
      ),

    pageInfo:
      collection.products
        .pageInfo,

    filters,

    availableFilters:
  collection.products.filters.map(
    (filter) => ({
      id: filter.id,
      label: filter.label,
      type: filter.type,

      values:
        filter.values.map(
          (value) => ({
            id: value.id,
            label:
              value.label,
            count:
              value.count,
          }),
        ),
    }),
  ),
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
        description:
        'A curated presentation of every Bleu Amoure creation.',

      image: null,

      seo: {
        title:
          'All Collections',

        description:
          'Explore the complete Bleu Amoure jewellery collection.',
      },

      philosophy:
        null,

      subtitle:
        null,
      },
  
      products:
        result.products.nodes.map(
          mapProductCard,
        ),
  
      pageInfo:
        result.products.pageInfo,
  
      filters,
      availableFilters: []
    };
  }