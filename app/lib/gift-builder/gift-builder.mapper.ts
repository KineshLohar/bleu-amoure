import type {
    GiftBuilderProductsQuery,
  } from 'storefrontapi.generated';
  
  import type {
    GiftBuilderProduct,
    GiftBuilderProductsResult,
  } from './gift-builder.types';
  
  function mapVariant(
    variant: NonNullable<
      GiftBuilderProductsQuery['products']
    >['nodes'][number]['variants']['nodes'][number],
  ) {
    return {
      id:
        variant.id,
  
      title:
        variant.title,
  
      availableForSale:
        variant.availableForSale,
  
      quantityAvailable:
        variant.quantityAvailable ??
        null,
  
      price: {
        amount:
          variant.price.amount,
  
        currencyCode:
          variant.price.currencyCode,
      },
  
      selectedOptions:
        variant.selectedOptions.map(
          (
            option,
          ) => ({
            name:
              option.name,
  
            value:
              option.value,
          }),
        ),
    };
  }
  
  function mapProduct(
    product: NonNullable<
      GiftBuilderProductsQuery['products']
    >['nodes'][number],
  ): GiftBuilderProduct {
    return {
      id:
        product.id,
  
      handle:
        product.handle,
  
      title:
        product.title,
  
      vendor:
        product.vendor,
  
      productType:
        product.productType,
  
      tags:
        product.tags ?? [],
  
      availableForSale:
        product.availableForSale,
  
      featuredImage:
        product.featuredImage
          ? {
              id:
                product
                  .featuredImage
                  .id ?? "",
  
              url:
                product
                  .featuredImage
                  .url,
  
              altText:
                product
                  .featuredImage
                  .altText ??
                null,
  
              width:
                product
                  .featuredImage
                  .width ??
                null,
  
              height:
                product
                  .featuredImage
                  .height ??
                null,
            }
          : null,
  
      minPrice: {
        amount:
          product.priceRange
            .minVariantPrice
            .amount,
  
        currencyCode:
          product.priceRange
            .minVariantPrice
            .currencyCode,
      },
  
      variants:
        product.variants.nodes.map(
          mapVariant,
        ),
    };
  }
  
  export function mapGiftBuilderProducts(
    data: GiftBuilderProductsQuery,
  ): GiftBuilderProductsResult {
    return {
      products:
        data.products.nodes.map(
          mapProduct,
        ),
  
      pageInfo: {
        hasNextPage:
          data.products.pageInfo
            .hasNextPage,
  
        endCursor:
          data.products.pageInfo
            .endCursor ??
          null,
      },
    };
  }