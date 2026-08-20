import "server-only";

import { storefrontQuery } from "@/lib/shopify/storefront.server";

import type { WishlistProduct } from "./wishlist.types";

const WISHLIST_PRODUCTS_QUERY = `#graphql
  query WishlistProducts(
    $ids: [ID!]!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(
    country: $country
    language: $language
  )  {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        title
        availableForSale

        price {
          amount
          currencyCode
        }

        compareAtPrice {
          amount
          currencyCode
        }

        image {
          url
          altText
          width
          height
        }

        product {
          id
          handle
          title

          featuredImage {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`;

type WishlistProductsResponse = {
  nodes: Array<{
    id: string;
    title: string;
    availableForSale: boolean;
    price: {
      amount: string;
      currencyCode: string;
    };
    compareAtPrice: {
      amount: string;
      currencyCode: string;
    } | null;
    image: {
      url: string;
      altText: string | null;
      width: number;
      height: number;
    } | null;
    product: {
      id: string;
      handle: string;
      title: string;
      featuredImage: {
        url: string;
        altText: string | null;
        width: number;
        height: number;
      } | null;
    };
  } | null>;
};

export async function getWishlistProducts(
  variantIds: string[],
): Promise<WishlistProduct[]> {
  const ids = Array.from(new Set(variantIds.filter(Boolean)));

  if (!ids.length) {
    return [];
  }

  const data = await storefrontQuery<WishlistProductsResponse>(
    WISHLIST_PRODUCTS_QUERY,
    {
      ids,
    },
  );

  return data.nodes
    .filter(
      (node): node is NonNullable<WishlistProductsResponse["nodes"][number]> =>
        Boolean(node),
    )
    .map((variant) => ({
      variantId: variant.id,
      productId: variant.product.id,
      handle: variant.product.handle,
      title: variant.product.title,
      variantTitle: variant.title,
      availableForSale: variant.availableForSale,
      image: variant.image ?? variant.product.featuredImage,
      price: variant.price,
      compareAtPrice: variant.compareAtPrice,
    }));
}
