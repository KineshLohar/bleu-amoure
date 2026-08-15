import type {
  GiftPackagingQuery,
} from 'storefrontapi.generated';

import type {
  GiftPackaging,
  GiftPackagingVariant,
} from './packaging.types';

function getField(
  fields: any[],
  key: string,
) {
  return fields.find(
    (f) => f.key === key,
  );
}

function getString(
  fields: any[],
  key: string,
  fallback = '',
) {
  return (
    getField(
      fields,
      key,
    )?.value ??
    fallback
  );
}

function getBoolean(
  fields: any[],
  key: string,
) {
  return (
    getString(
      fields,
      key,
    ) === 'true'
  );
}

function getNumber(
  fields: any[],
  key: string,
) {
  const value =
    Number(
      getString(
        fields,
        key,
        '0',
      ),
    );

  return Number.isNaN(
    value,
  )
    ? 0
    : value;
}

function mapVariant(
  fields: any[],
  key: string,
): GiftPackagingVariant | null {
  const field =
    getField(
      fields,
      key,
    );

  const variant =
    field?.reference;

  if (
    !variant ||
    !('price' in variant)
  ) {
    return null;
  }

  return {
    id:
      variant.id,

    title:
      variant.title,

    availableForSale:
      variant.availableForSale,

    quantityAvailable:
      variant.quantityAvailable ??
      0,

    currentlyNotInStock:
      variant.currentlyNotInStock ??
      false,

    requiresShipping:
      variant.requiresShipping ??
      false,

    image:
      variant.image
        ? {
            id:
              variant.image.id,
            url:
              variant.image.url,
            altText:
              variant.image
                .altText ??
              null,
            width:
              variant.image
                .width ??
              null,
            height:
              variant.image
                .height ??
              null,
          }
        : null,

    price:
      variant.price,

    compareAtPrice:
      variant.compareAtPrice ??
      null,

    product: {
      id:
        variant.product.id,

      title:
        variant.product.title,

      handle:
        variant.product.handle,

      availableForSale:
        variant.product
          .availableForSale,
    },
  };
}

function mapPackaging(
  node:
    GiftPackagingQuery['metaobjects']['nodes'][number],
): GiftPackaging | null {
  const fields =
    node.fields ?? [];

  const variant =
    mapVariant(
      fields,
      'packaging_variant',
    );

  if (
    !variant
  ) {
    return null;
  }

  return {
    id:
      node.id,

    handle:
      node.handle,

    name:
      getString(
        fields,
        'name',
      ),

    slug:
      getString(
        fields,
        'slug',
      ),

    description:
      getString(
        fields,
        'description',
      ),

    featured:
      getBoolean(
        fields,
        'featured',
      ),

    material:
      getString(
        fields,
        'material',
      ) || null,

    includes:
      getString(
        fields,
        'includes',
      )
        .split('\n')
        .filter(Boolean),

    variant,

    sortOrder:
      getNumber(
        fields,
        'sort_order',
      ),
  };
}

export function mapGiftPackaging(
  data: GiftPackagingQuery,
) {
  return data.metaobjects.nodes
    .map(
      mapPackaging,
    )
    .filter(
      (
        packaging,
      ): packaging is GiftPackaging =>
        !!packaging &&
        packaging.variant
          .availableForSale &&
        packaging.variant
          .product
          .availableForSale,
    )
    .sort(
      (
        a,
        b,
      ) =>
        a.sortOrder -
        b.sortOrder,
    );
}