import type {
  GiftBoxesQuery,
} from 'storefrontapi.generated';

import type { MoneyV2 } from '@shopify/hydrogen/storefront-api-types';
import type {
  GiftBoxModel,
  GiftIncludedVariantModel,
  GiftMediaModel
} from './gift.types';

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

// function getNumber(
//   fields: any[],
//   key: string,
// ) {
//   const raw =
//     getField(
//       fields,
//       key,
//     )?.value;

//   return raw
//     ? Number(raw)
//     : 0;
// }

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

function mapVariant(
  variant: any,
): GiftIncludedVariantModel {
  return {
    id: variant.id,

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
      true,

    image:
      variant.image
        ? {
            id:
              variant.image.id,
            url:
              variant.image.url,
            altText:
              variant.image.altText ??
              null,
            width:
              variant.image.width ??
              null,
            height:
              variant.image.height ??
              null,
          }
        : null,

    price:
      variant.price,

    compareAtPrice:
      variant.compareAtPrice ??
      null,

    selectedOptions:
      variant.selectedOptions ??
      [],

    product: {
      id:
        variant.product.id,

      handle:
        variant.product.handle,

      title:
        variant.product.title,

      vendor:
        variant.product.vendor,

      availableForSale:
        variant.product
          .availableForSale,
    },
  };
}

function mapIncludedVariants(
  variants: any[],
): GiftIncludedVariantModel[] {
  return variants.map(
    (variant) => ({
      id: variant.id,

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
        true,

      image:
        variant.image
          ? {
            id:
              variant.image.id,
            url:
              variant.image.url,
            altText:
              variant.image.altText ??
              null,
            width:
              variant.image.width ??
              null,
            height:
              variant.image.height ??
              null,
          }
          : null,

      price:
        variant.price,

      compareAtPrice:
        variant.compareAtPrice ??
        null,

      selectedOptions:
        variant.selectedOptions ??
        [],

      product: {
        id:
          variant.product.id,
        handle:
          variant.product.handle,
        title:
          variant.product.title,
        vendor:
          variant.product.vendor,
        availableForSale:
          variant.product
            .availableForSale,
      },
    }),
  );
}

// function mapIncludedProducts1(
//   products: any[],
// ): GiftIncludedProductModel[] {
//   return products.map(
//     (product) => ({
//       id: product.id,
//       handle:
//         product.handle,
//       title:
//         product.title,

//       availableForSale:
//         product.availableForSale,

//       featuredImage:
//         product.featuredImage
//           ? {
//             id:
//               product
//                 .featuredImage
//                 .id,
//             url:
//               product
//                 .featuredImage
//                 .url,
//             altText:
//               product
//                 .featuredImage
//                 .altText ??
//               null,
//             width:
//               product
//                 .featuredImage
//                 .width ??
//               null,
//             height:
//               product
//                 .featuredImage
//                 .height ??
//               null,
//           }
//           : null,

//       price:
//         product
//           .priceRange
//           .minVariantPrice,
//     }),
//   );
// }

function calculateSubtotal(
  includedVariants: GiftIncludedVariantModel[],
  packagingVariant:
    GiftIncludedVariantModel | null,
): MoneyV2 {
  const includedTotal =
    includedVariants.reduce(
      (
        sum,
        variant,
      ) =>
        sum +
        Number(
          variant.price.amount,
        ),
      0,
    );

  const packagingTotal =
    packagingVariant
      ? Number(
        packagingVariant
          .price.amount,
      )
      : 0;

  const total =
    includedTotal +
    packagingTotal;
  return {
    amount:
      String(total),
    currencyCode:
      includedVariants[0]
        ?.price
        .currencyCode ??
      packagingVariant
        ?.price
        .currencyCode ??
      'INR',
  };
}

function isVariantAvailable(
  variant:
    GiftIncludedVariantModel,
) {
  return (
    variant.availableForSale &&
    !variant.currentlyNotInStock
  );
}

export function mapGiftBoxes(
  result: GiftBoxesQuery,
): GiftBoxModel[] {
  return result.metaobjects.nodes.map(
    mapGiftBox
    // (node) => {
    //   const fields =
    //     node.fields;

    //   const includedVariants =
    //     mapIncludedVariants(
    //       getReferences(
    //         fields,
    //         'included_variants',
    //       ),
    //     );

    //     const packagingRef =
    //     getReference(
    //       fields,
    //       'packaging_variant',
    //     );
      
    //   const packagingVariant =
    //     packagingRef
    //       ? mapVariant(
    //           packagingRef,
    //         )
    //       : null;

    //   const subtotal =
    //     calculateSubtotal(
    //       includedVariants,
    //       packagingVariant,
    //     );

    //   const availableForSale =
    //     includedVariants.length >
    //     0 &&
    //     includedVariants.every(
    //       (variant) =>
    //         variant.availableForSale &&
    //         !variant.currentlyNotInStock,
    //     );

    //   return {
    //     id: node.id,
    //     handle:
    //       node.handle,

    //     title:
    //       getString(
    //         fields,
    //         'title',
    //       ),

    //     slug:
    //       getString(
    //         fields,
    //         'slug',
    //       ),

    //     tagline:
    //       getString(
    //         fields,
    //         'tagline',
    //       ),

    //     description:
    //       parseRichText(
    //         getString(
    //           fields,
    //           'description',
    //         ),
    //       ),

    //     mood:
    //       getString(
    //         fields,
    //         'mood',
    //       ),

    //     occasion:
    //       getString(
    //         fields,
    //         'occasion',
    //       ),

    //     packagingType:
    //       getString(
    //         fields,
    //         'packaging_type',
    //       ),

    //     allowNote:
    //       getBoolean(
    //         fields,
    //         'allow_note',
    //       ),

    //     featured:
    //       getBoolean(
    //         fields,
    //         'featured',
    //       ),

    //     heroImage:
    //       mapMedia(
    //         getReference(
    //           fields,
    //           'hero_image',
    //         ),
    //       ),

    //     openImage:
    //       mapMedia(
    //         getReference(
    //           fields,
    //           'open_image',
    //         ),
    //       ),

    //     includedVariants,
    //     packagingVariant,
    //     availableForSale,

    //     subtotal,
    //     totalPrice:
    //       Number(
    //         subtotal.amount,
    //       ),
    //   };
    // },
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

export function mapGiftBox(
  node: any,
): GiftBoxModel {
  const fields =
    node.fields;

  const includedVariants =
    mapIncludedVariants(
      getReferences(
        fields,
        'included_variants',
      ),
    );

  const packagingRef =
    getReference(
      fields,
      'packaging_variant',
    );

  const packagingVariant =
    packagingRef
      ? mapVariant(
          packagingRef,
        )
      : null;

  const subtotal =
    calculateSubtotal(
      includedVariants,
      packagingVariant,
    );

  const availableForSale =
    includedVariants.length >
      0 &&
    includedVariants.every(
      isVariantAvailable,
    ) &&
    (
      !packagingVariant ||
      isVariantAvailable(
        packagingVariant,
      )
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

    includedVariants,

    packagingVariant,

    availableForSale,

    subtotal,

    totalPrice:
      Number(
        subtotal.amount,
      ),
  };
}