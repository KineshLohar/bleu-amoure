import type {
  GiftBoxesQuery,
} from 'storefrontapi.generated';

import type {
  GiftBoxModel,
  GiftIncludedProductModel,
  GiftMediaModel,
} from './gift.types';
import type { MoneyV2 } from '@shopify/hydrogen/storefront-api-types';

function mapMedia(
  ref: any,
): GiftMediaModel | null {
  const image =
    ref?.image;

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

function getField(
  fields: any[],
  key: string,
) {
  return fields.find(
    (field) =>
      field.key === key,
  );
}

function getString(
  fields: any[],
  key: string,
) {
  return (
    getField(
      fields,
      key,
    )?.value ?? ''
  );
}

function getBoolean(
  fields: any[],
  key: string,
) {
  return (
    getField(
      fields,
      key,
    )?.value === 'true'
  );
}

function getNumber(
  fields: any[],
  key: string,
) {
  const raw =
    getField(
      fields,
      key,
    )?.value;

  return raw
    ? Number(raw)
    : 0;
}

function getReference(
  fields: any[],
  key: string,
) {
  return getField(
    fields,
    key,
  )?.reference;
}

function getReferences(
  fields: any[],
  key: string,
) {
  return (
    getField(
      fields,
      key,
    )?.references?.nodes ??
    []
  );
}

function mapIncludedProducts(
  products: any[],
): GiftIncludedProductModel[] {
  return products.map(
    (product) => ({
      id: product.id,
      handle:
        product.handle,
      title:
        product.title,

      availableForSale:
        product.availableForSale,

      featuredImage:
        product.featuredImage
          ? {
            id:
              product
                .featuredImage
                .id,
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

      price:
        product
          .priceRange
          .minVariantPrice,
    }),
  );
}

function calculateSubtotal(
  products:
    GiftIncludedProductModel[],
): MoneyV2 {
  const amount =
    products.reduce(
      (
        sum,
        product,
      ) =>
        sum +
        Number(
          product.price
            .amount,
        ),
      0,
    );

  return {
    amount:
      String(amount),
    currencyCode:
      products[0]?.price
        .currencyCode ??
      'INR',
  };
}

export function mapGiftBoxes(
  result: GiftBoxesQuery,
): GiftBoxModel[] {
  return result.metaobjects.nodes.map(
    (node) => {
      const fields =
        node.fields;

      const includedProducts =
        mapIncludedProducts(
          getReferences(
            fields,
            'included_products',
          ),
        );

      const subtotal =
        calculateSubtotal(
          includedProducts,
        );

      const priceUplift =
        getNumber(
          fields,
          'price_uplift',
        );

      const totalPrice =
        Number(
          subtotal.amount,
        ) + priceUplift;

      const availableForSale =
        includedProducts.length >
        0 &&
        includedProducts.every(
          (product) =>
            product.availableForSale,
        );

      return {
        id: node.id,
        handle:
          node.handle,

        title:
          getString(
            fields,
            'title',
          ),

        slug:
          getString(
            fields,
            'slug',
          ),

        tagline:
          getString(
            fields,
            'tagline',
          ),

        description:
          parseRichText(
            getString(
              fields,
              'description',
            ),
          ),

        mood:
          getString(
            fields,
            'mood',
          ),

        occasion:
          getString(
            fields,
            'occasion',
          ),

        packagingType:
          getString(
            fields,
            'packaging_type',
          ),

        allowNote:
          getBoolean(
            fields,
            'allow_note',
          ),

        priceUplift,

        featured:
          getBoolean(
            fields,
            'featured',
          ),

        heroImage:
          mapMedia(
            getReference(
              fields,
              'hero_image',
            ),
          ),

        openImage:
          mapMedia(
            getReference(
              fields,
              'open_image',
            ),
          ),

        includedProducts,

        availableForSale,

        subtotal,

        totalPrice,
      };
    },
  );
}

export function parseRichText(
  value?: string,
) {
  if (!value) {
    return '';
  }

  try {
    const parsed =
      JSON.parse(value);

    const extractText = (
      node: any,
    ): string => {
      if (!node) {
        return '';
      }

      if (
        node.type === 'text'
      ) {
        return (
          node.value ?? ''
        );
      }

      if (
        Array.isArray(
          node.children,
        )
      ) {
        return node.children
          .map(
            extractText,
          )
          .join(' ');
      }

      return '';
    };

    return extractText(
      parsed,
    ).trim();
  } catch {
    return value;
  }
}