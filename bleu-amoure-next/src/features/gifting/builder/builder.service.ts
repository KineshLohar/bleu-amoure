import "server-only";

import {
  storefrontQuery,
} from "@/lib/shopify/storefront.server";

import {
  GIFT_BUILDER_PACKAGING_QUERY,
  GIFT_BUILDER_PRODUCTS_QUERY,
  GIFT_BUILDER_REVIEW_QUERY,
} from "./builder.query";

import type {
  GiftBuilderProduct,
  GiftBuilderVariant,
  GiftBuilderImage,
  GiftBuilderMoney,
  GiftPackaging,
  GiftReview,
  GiftOccasion,
} from "./builder.types";

type ShopifyImage = {
  id?: string;
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
};

type ShopifyMoney = {
  amount: string;
  currencyCode: string;
};

type ShopifyVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable: number | null;
  currentlyNotInStock: boolean;
  requiresShipping: boolean;
  image: ShopifyImage | null;
  price: ShopifyMoney;
  compareAtPrice: ShopifyMoney | null;
  selectedOptions: Array<{
    name: string;
    value: string;
  }>;
  product: {
    id: string;
    handle: string;
    title: string;
    vendor: string;
    productType: string;
    availableForSale: boolean;
  };
};

function mapImage(
  image: ShopifyImage | null | undefined,
): GiftBuilderImage | null {
  if (!image) {
    return null;
  }

  return {
    id: image.id,
    url: image.url,
    altText: image.altText,
    width: image.width,
    height: image.height,
  };
}

function mapMoney(
  money: ShopifyMoney,
): GiftBuilderMoney {
  return {
    amount: money.amount,
    currencyCode: money.currencyCode,
  };
}

function mapVariant(
  variant: ShopifyVariant,
): GiftBuilderVariant {
  return {
    id: variant.id,
    title: variant.title,
    availableForSale: variant.availableForSale,
    quantityAvailable: variant.quantityAvailable,
    currentlyNotInStock: variant.currentlyNotInStock,
    requiresShipping: variant.requiresShipping,
    image: mapImage(variant.image),
    price: mapMoney(variant.price),
    compareAtPrice: variant.compareAtPrice
      ? mapMoney(variant.compareAtPrice)
      : null,
    selectedOptions: variant.selectedOptions,
    product: {
      id: variant.product.id,
      handle: variant.product.handle,
      title: variant.product.title,
      vendor: variant.product.vendor,
      productType: variant.product.productType,
      availableForSale:
        variant.product.availableForSale,
    },
  };
}

type ProductsResponse = {
  products: {
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string | null;
    };
    nodes: Array<{
      id: string;
      handle: string;
      title: string;
      vendor: string;
      productType: string;
      availableForSale: boolean;
      featuredImage: ShopifyImage | null;
      variants: {
        nodes: ShopifyVariant[];
      };
    }>;
  };
};

export async function getGiftBuilderProducts(
  search = "",
): Promise<GiftBuilderProduct[]> {
  const result =
    await storefrontQuery<ProductsResponse>(
      GIFT_BUILDER_PRODUCTS_QUERY,
      {
        first: 24,
        after: null,
        query: search.trim()
          ? search.trim()
          : "status:active",
      },
    );

  return result.products.nodes.map(
    (product) => ({
      id: product.id,
      handle: product.handle,
      title: product.title,
      vendor: product.vendor,
      productType: product.productType,
      availableForSale:
        product.availableForSale,
      featuredImage:
        mapImage(product.featuredImage),
      variants:
        product.variants.nodes.map(mapVariant),
    }),
  );
}

type PackagingResponse = {
  metaobjects: {
    nodes: Array<{
      id: string;
      handle: string;
      fields: Array<{
        key: string;
        value: string | null;
        reference:
          | ShopifyVariant
          | {
              id: string;
              image: ShopifyImage;
            }
          | null;
      }>;
    }>;
  };
};

function getField(
  fields: PackagingResponse["metaobjects"]["nodes"][number]["fields"],
  key: string,
) {
  return fields.find(
    (field) => field.key === key,
  );
}

export async function getGiftBuilderPackaging(): Promise<
  GiftPackaging[]
> {
  const result =
    await storefrontQuery<PackagingResponse>(
      GIFT_BUILDER_PACKAGING_QUERY,
    );

  return result.metaobjects.nodes
    .map((node) => {
      const title =
        getField(node.fields, "title")
          ?.value ??
        node.handle;

      const description =
        getField(node.fields, "description")
          ?.value ??
        "";

      const material =
        getField(node.fields, "material")
          ?.value ??
        "";

      const featured =
        getField(node.fields, "featured")
          ?.value === "true";

      const variantField =
        getField(
          node.fields,
          "variant",
        ) ??
        getField(
          node.fields,
          "product_variant",
        );

      const imageField =
        getField(
          node.fields,
          "image",
        );

      const variant =
        variantField?.reference &&
        "product" in variantField.reference
          ? mapVariant(
              variantField.reference as ShopifyVariant,
            )
          : null;

      let image: GiftBuilderImage | null =
        null;

      if (
        imageField?.reference &&
        "image" in imageField.reference
      ) {
        image = mapImage(
          imageField.reference.image,
        );
      }

      if (!image && variant?.image) {
        image = variant.image;
      }

      return {
        id: node.id,
        handle: node.handle,
        title,
        description,
        material,
        featured,
        image,
        variant,
      };
    })
    .filter(
      (
        packaging,
      ): packaging is GiftPackaging =>
        Boolean(packaging.variant),
    );
}

type ReviewResponse = {
  nodes: Array<ShopifyVariant | null>;
  packaging: ShopifyVariant | null;
};

export type GetGiftReviewInput = {
  selectedVariantIds: string[];
  packagingVariantId: string;
  occasionId: string | null;
};

const OCCASIONS: GiftOccasion[] = [
  {
    id: "birthday",
    label: "Birthday",
  },
  {
    id: "anniversary",
    label: "Anniversary",
  },
  {
    id: "wedding",
    label: "Wedding",
  },
  {
    id: "thank-you",
    label: "Thank You",
  },
  {
    id: "just-because",
    label: "Just Because",
  },
];

export async function getGiftReview(
  input: GetGiftReviewInput,
): Promise<GiftReview> {
  if (!input.selectedVariantIds.length) {
    throw new Error(
      "Please select at least one piece.",
    );
  }

  if (!input.packagingVariantId) {
    throw new Error(
      "Please select your gift packaging.",
    );
  }

  const result =
    await storefrontQuery<ReviewResponse>(
      GIFT_BUILDER_REVIEW_QUERY,
      {
        variantIds:
          input.selectedVariantIds,
        packagingVariantId:
          input.packagingVariantId,
      },
    );

  const variants =
    result.nodes.filter(
      (
        variant,
      ): variant is ShopifyVariant =>
        Boolean(variant),
    );

  if (
    variants.length !==
    input.selectedVariantIds.length
  ) {
    throw new Error(
      "One or more selected pieces could not be found.",
    );
  }

  for (const variant of variants) {
    if (
      !variant.availableForSale ||
      variant.currentlyNotInStock ||
      (variant.quantityAvailable !== null &&
        variant.quantityAvailable <= 0)
    ) {
      throw new Error(
        `${variant.product.title} is no longer available.`,
      );
    }
  }

  if (!result.packaging) {
    throw new Error(
      "Gift packaging could not be found.",
    );
  }

  if (
    !result.packaging.availableForSale ||
    result.packaging.currentlyNotInStock ||
    (result.packaging.quantityAvailable !== null &&
      result.packaging.quantityAvailable <= 0)
  ) {
    throw new Error(
      "Gift packaging is no longer available.",
    );
  }

  const mappedVariants =
    variants.map(mapVariant);

  const packagingVariant =
    mapVariant(result.packaging);

  const currencyCode =
    mappedVariants[0]?.price.currencyCode ??
    packagingVariant.price.currencyCode;

  const itemsSubtotal =
    mappedVariants.reduce(
      (total, variant) =>
        total +
        Number(variant.price.amount),
      0,
    );

  const packagingPrice =
    Number(packagingVariant.price.amount);

  const occasion =
    OCCASIONS.find(
      (item) =>
        item.id === input.occasionId,
    ) ?? null;

  return {
    occasion,
    items: mappedVariants.map(
      (variant) => ({
        variant,
      }),
    ),
    packaging: {
      id: `packaging-${packagingVariant.id}`,
      handle:
        packagingVariant.product.handle,
      title:
        packagingVariant.product.title,
      description: "",
      material: "",
      featured: false,
      image: packagingVariant.image,
      variant: packagingVariant,
    },
    itemsSubtotal: {
      amount: itemsSubtotal.toFixed(2),
      currencyCode,
    },
    packagingPrice: {
      amount: packagingPrice.toFixed(2),
      currencyCode,
    },
    total: {
      amount:
        (
          itemsSubtotal +
          packagingPrice
        ).toFixed(2),
      currencyCode,
    },
  };
}