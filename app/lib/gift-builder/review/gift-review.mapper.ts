import type {
  GiftReviewQuery,
} from 'storefrontapi.generated';

import type {
  GiftReviewPackaging,
  GiftReviewResponse,
  GiftReviewVariant,
} from './gift-review.types';

// type PackagingFields =
//   NonNullable<
//     Extract<
//       NonNullable<
//         GiftReviewQuery['packaging']
//       >,
//       { fields: unknown }
//     >['fields']
//   >;

// function parsePackagingFields(
//   fields: PackagingFields,
// ): GiftReviewPackaging | null {
//   if (!fields.length) {
//     return null;
//   }

//   const get = (
//     key: string,
//   ) =>
//     fields.find(
//       (
//         field,
//       ) =>
//         field.key ===
//         key,
//     );

//   const name =
//     get('name')
//       ?.value ??
//     'Gift Packaging';

//   const description =
//     get(
//       'description',
//     )?.value ??
//     '';

//   const price =
//     Number(
//       get(
//         'priceUplift',
//       )?.value ??
//         0,
//     );

//   const imageRef =
//     get(
//       'previewImage',
//     )?.reference;

//   return {
//     id: '',
//     name,
//     description,
//     price,

//     image:
//       imageRef?.image
//         ? {
//             url:
//               imageRef
//                 .image
//                 .url,
//             altText:
//               imageRef
//                 .image
//                 .altText ??
//               null,
//           }
//         : null,
//   };
// }

export function mapGiftReviewResponse(
  data: GiftReviewQuery,
  request: {
    occasionId: string;
    recipientName: string;
    senderName: string;
    message: string;
  },
): GiftReviewResponse {
  const variants: GiftReviewVariant[] =
    (
      data.nodes ??
      []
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
              node
                .product
                .id,

            handle:
              node
                .product
                .handle,

            productTitle:
              node
                .product
                .title,

            productType:
              node
                .product
                .productType ??
              '',

            variantTitle:
              node.title,

            image:
              node.image
                ? {
                  url:
                    node
                      .image
                      .url,
                  altText:
                    node
                      .image
                      .altText ??
                    null,
                }
                : null,

            price: {
              amount:
                Number(
                  node
                    .price
                    .amount,
                ),
              currencyCode:
                node
                  .price
                  .currencyCode,
            },

            availableForSale:
              node.availableForSale,

            quantityAvailable:
              node.quantityAvailable ??
              null,
          };
        },
      )
      .filter(
        Boolean,
      ) as GiftReviewVariant[];

  let packaging: GiftReviewPackaging | null =
    null;

  if (
    data.packaging &&
    'price' in data.packaging
  ) {
    packaging = {
      variantId:
        data.packaging.id,

      title:
        data.packaging.title,

      image:
        data.packaging.image
          ? {
            url:
              data.packaging
                .image.url,
            altText:
              data.packaging
                .image.altText ??
              null,
          }
          : null,

      price: {
        amount:
          Number(
            data.packaging
              .price.amount,
          ),

        currencyCode:
          data.packaging
            .price
            .currencyCode,
      },

      availableForSale:
        data.packaging
          .availableForSale,

      quantityAvailable:
        data.packaging
          .quantityAvailable ??
        null,
    };
  }
  const productsSubtotal =
    variants.reduce(
      (
        sum,
        variant,
      ) =>
        sum +
        variant
          .price
          .amount,
      0,
    );

    const packagingPrice =
    packaging
      ? packaging.price.amount
      : 0;

  return {
    variants,
    packaging,

    occasionId:
      request.occasionId,

    recipientName:
      request.recipientName,

    senderName:
      request.senderName,

    message:
      request.message,

    totals: {
      productsSubtotal,
      packagingPrice,

      grandTotal:
        productsSubtotal +
        packagingPrice,
    },
  };
}