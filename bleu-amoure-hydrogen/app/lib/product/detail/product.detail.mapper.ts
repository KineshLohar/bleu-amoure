/**
 * PRODUCT DETAIL MAPPER — Bleu Amoure
 *
 * Shopify raw response -> clean domain models
 */

import type {
    ProductDetailQuery,
    RelatedProductsQuery,
} from 'storefrontapi.generated';

import type {
    ProductCollectionModel,
    ProductDetailModel,
    ProductMediaModel,
    ProductVariantModel,
    RelatedProductModel,
    SelectedOptionInput,
} from './product.detail.types';

type ProductNode =
  NonNullable<
    ProductDetailQuery['product']
  >;

type ProductVariantNode =
  ProductNode['variants']['nodes'][number];

type ProductCollectionNode =
  ProductNode['collections']['nodes'];

// ─────────────────────────────────────────────────────────────
// Shared
// ─────────────────────────────────────────────────────────────

function mapMedia(
    image:
        | {
            id?: string | null;
            url: string;
            altText?: string | null;
            width?: number | null;
            height?: number | null;
        }
        | null
        | undefined,
): ProductMediaModel | null {
    if (!image?.id) {
        return null;
    }

    return {
        id: image.id,
        url: image.url,
        altText:
            image.altText ??
            null,
        width:
            image.width ??
            null,
        height:
            image.height ??
            null,
    };
}

function mapVariant(
    variant: ProductVariantNode,
): ProductVariantModel {
    return {
        id: variant.id,
        title: variant.title,
        sku:
            variant.sku ?? null,

        availableForSale:
            variant.availableForSale,

        quantityAvailable:
            variant.quantityAvailable ??
            null,

        price:
            variant.price,

        compareAtPrice:
            variant.compareAtPrice ??
            null,

        selectedOptions:
            variant.selectedOptions.map(
                (option) => ({
                    name:
                        option.name,
                    value:
                        option.value,
                }),
            ),

        image:
            mapMedia(
                variant.image,
            ),
    };
}

function mapCollections(
    collections:ProductCollectionNode,
): ProductCollectionModel[] {
    return collections.map(
        (collection) => ({
            id: collection.id,
            title:
                collection.title,
            handle:
                collection.handle,
        }),
    );
}

// ─────────────────────────────────────────────────────────────
// Variant resolution
// ─────────────────────────────────────────────────────────────

function matchesSelectedOptions(
    variant: ProductVariantModel,
    selectedOptions:
        SelectedOptionInput[],
) {
    if (
        !selectedOptions.length
    ) {
        return false;
    }

    return selectedOptions.every(
        (selected) =>
            variant.selectedOptions.some(
                (option) =>
                    option.name ===
                    selected.name &&
                    option.value ===
                    selected.value,
            ),
    );
}

function resolveSelectedVariant(
    variants:
        ProductVariantModel[],
    selectedOptions:
        SelectedOptionInput[],
) {
    const matched =
        variants.find(
            (variant) =>
                matchesSelectedOptions(
                    variant,
                    selectedOptions,
                ),
        );

    if (matched) {
        return matched;
    }

    const firstAvailable =
        variants.find(
            (variant) =>
                variant.availableForSale,
        );

    if (firstAvailable) {
        return firstAvailable;
    }

    return variants[0] ?? null;
}

// ─────────────────────────────────────────────────────────────
// Product detail
// ─────────────────────────────────────────────────────────────

export function mapProductDetail(
    result: ProductDetailQuery,
    selectedOptions:
        SelectedOptionInput[],
): ProductDetailModel {
    const product =
        result.product;

    if (!product) {
        throw new Error(
            'Product not found',
        );
    }

    const variants =
        product.variants?.nodes.map(
            mapVariant,
        ) ?? [];

        const galleryImages =
    product.media.nodes
      .map((node) =>
        'image' in node
          ? mapMedia(
              node.image,
            )
          : null,
      )
      .filter(
        Boolean,
      ) as ProductMediaModel[];

    return {
        id: product.id,
        handle:
            product.handle,

        title:
            product.title,

        vendor:
            product.vendor,

        productType:
            product.productType,

        tags:
            product.tags,

        description:
            product.description,

        descriptionHtml:
            product.descriptionHtml,

        availableForSale:
            product.availableForSale,

        images: galleryImages,

        variants,

        options:
            product.options.map(
                (option) => ({
                    name:
                        option.name,
                    values:
                        option.optionValues.map(
                            (
                                value,
                            ) =>
                                value.name,
                        ),
                }),
            ),

        collections:
            mapCollections(
                product.collections
                    ?.nodes ?? [],
            ),

        selectedVariant:
            resolveSelectedVariant(
                variants,
                selectedOptions,
            ),

        metafields: {
            origin:
                product.origin
                    ?.value ??
                null,

            craftTime:
                product.craftTime
                    ?.value ??
                null,

            materials:
                product.materials
                    ?.value ??
                null,

            careInstructions:
                product
                    .careInstructions
                    ?.value ??
                null,

            story:
                product.story
                    ?.value ??
                null,

            occasion:
                product.occasion
                    ?.value ??
                null,

            dimensions:
                product.dimensions
                    ?.value ??
                null,

            weight:
                product.weight
                    ?.value ??
                null,
        },

        seo: {
            title:
                product.seo
                    ?.title ??
                null,

            description:
                product.seo
                    ?.description ??
                null,
        },
    };
}

// ─────────────────────────────────────────────────────────────
// Related products
// ─────────────────────────────────────────────────────────────

export function mapRelatedProducts(
    result: RelatedProductsQuery,
    excludeHandle: string,
): RelatedProductModel[] {
    const products =
        result.collection
            ?.products.nodes ??
        [];

    return products
        .filter(
            (product) =>
                product.handle !==
                excludeHandle,
        )
        .map((product) => ({
            id: product.id,
            title:
                product.title,
            handle:
                product.handle,

            availableForSale:
                product.availableForSale,

            featuredImage:
                mapMedia(
                    product.featuredImage,
                ),

            price:
                product.priceRange
                    .minVariantPrice,

            compareAtPrice:
                product
                    .compareAtPriceRange
                    ?.minVariantPrice ??
                null,
        }));
}