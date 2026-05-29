import type {
    WishlistProductsQuery,
  } from 'storefrontapi.generated';
  
  import type {
    WishlistProduct,
  } from './wishlist.types';
  
  export function mapWishlistProducts(
    data:
      WishlistProductsQuery,
  ): WishlistProduct[] {
  
    return (
      data.nodes ?? []
    )
      .filter(
        Boolean,
      )
      .map(
        (
          node,
        ) => {
  
          if (
            !node ||
            !(
              'product' in
              node
            )
          ) {
            return null;
          }
  
          return {
            variantId:
              node.id,
  
            productId:
              node.product.id,
  
            handle:
              node.product.handle,
  
            title:
              node.product.title,
  
            variantTitle:
              node.title,
  
            availableForSale:
              node.availableForSale,
  
            quantityAvailable:
              node.quantityAvailable ??
              null,
  
            image:
              node.image
                ? {
                    url:
                      node.image.url,
  
                    altText:
                      node.image.altText ??
                      null,
                  }
                : null,
  
            price:
              node.price,
          };
        },
      )
      .filter(
        Boolean,
      ) as WishlistProduct[];
  }