import "server-only";

import { storefrontQuery } from "@/lib/shopify/storefront.server";

import { PRODUCT_DETAIL_QUERY } from "./product-detail.query";
import type {
  ProductDetailModel,
  ProductDetailSearchParams,
  ProductDetailVariant,
} from "./product-detail.types";

type ProductDetailResponse = {
  product: {
    id: string;
    handle: string;
    title: string;
    description: string;
    descriptionHtml: string;
    vendor: string;
    productType: string;
    availableForSale: boolean;
    seo: {
      title: string | null;
      description: string | null;
    };
    images: {
      nodes: ProductDetailModel["images"];
    };
    options: ProductDetailModel["options"];
    variants: {
      nodes: ProductDetailVariant[];
    };
    collections: {
      nodes: ProductDetailModel["collections"];
    };
    metafields: Array<{
      key: string;
      value: string | null;
    } | null>;
  } | null;
};

function getOptionValue(
  searchParams: ProductDetailSearchParams,
  optionName: string,
) {
  const value = searchParams[optionName];

  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

function findSelectedVariant(
  variants: ProductDetailVariant[],
  options: ProductDetailModel["options"],
  searchParams: ProductDetailSearchParams,
) {
  if (!variants.length) {
    return null;
  }

  const hasSelection = options.some((option) =>
    getOptionValue(searchParams, option.name),
  );

  if (!hasSelection) {
    return variants[0] ?? null;
  }

  const selected = variants.find((variant) =>
    options.every((option) => {
      const requested = getOptionValue(searchParams, option.name);

      if (!requested) {
        return true;
      }

      return variant.selectedOptions.some(
        (selectedOption) =>
          selectedOption.name === option.name &&
          selectedOption.value === requested,
      );
    }),
  );

  return selected ?? variants[0] ?? null;
}

export async function getProductDetail(
  handle: string,
  searchParams: ProductDetailSearchParams = {},
): Promise<ProductDetailModel | null> {
  const data = await storefrontQuery<ProductDetailResponse>(
    PRODUCT_DETAIL_QUERY,
    {
      handle,
    },
  );

  if (!data.product) {
    return null;
  }

  const product = data.product;

  const metafields = Object.fromEntries(
    product.metafields
      .filter(
        (
          metafield,
        ): metafield is {
          key: string;
          value: string;
        } => Boolean(metafield?.value),
      )
      .map((metafield) => [metafield.key, metafield.value]),
  );

  const selectedVariant = findSelectedVariant(
    product.variants.nodes,
    product.options,
    searchParams,
  );

  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    description: product.description,
    descriptionHtml: product.descriptionHtml,
    vendor: product.vendor,
    productType: product.productType,
    availableForSale: product.availableForSale,
    seo: product.seo,
    images: product.images.nodes,
    options: product.options,
    variants: product.variants.nodes,
    selectedVariant,
    collections: product.collections.nodes,
    metafields: {
      origin: metafields.origin ?? null,
      craftTime: metafields.craft_time ?? null,
      materials: metafields.materials ?? null,
      occasion: metafields.occasion ?? null,
      dimensions: metafields.dimensions ?? null,
      weight: metafields.weight ?? null,
      careInstructions: metafields.care_instructions ?? null,
      story: metafields.story ?? null,
    },
  };
}