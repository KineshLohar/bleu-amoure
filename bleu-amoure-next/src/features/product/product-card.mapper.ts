import { BestsellingProductsQuery } from "@/types/storefront.generated";
import { ProductCardModel } from "./product-card.types";

type ShopifyBestsellingProduct =
  BestsellingProductsQuery["products"]["nodes"][number];

export function mapBestsellingProduct(
  product: ShopifyBestsellingProduct,
): ProductCardModel {
  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    availableForSale: product.availableForSale,

    image: product.featuredImage
      ? {
          url: product.featuredImage.url,
          altText: product.featuredImage.altText ?? null,
          width: product.featuredImage.width ?? null,
          height: product.featuredImage.height ?? null,
        }
      : null,

    price: {
      amount: product.priceRange.minVariantPrice.amount,
      currencyCode: product.priceRange.minVariantPrice.currencyCode,
    },

    compareAtPrice: product.compareAtPriceRange?.minVariantPrice
      ? {
          amount: product.compareAtPriceRange.minVariantPrice.amount,
          currencyCode:
            product.compareAtPriceRange.minVariantPrice.currencyCode,
        }
      : null,
  };
}
