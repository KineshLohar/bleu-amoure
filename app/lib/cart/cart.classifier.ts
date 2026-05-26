import type {
  CartApiQueryFragment,
} from 'storefrontapi.generated';

import type {
  ClassifiedCartItem,
  CuratedGiftCartItem,
} from './cart.types';

type CartLine =
  CartApiQueryFragment['lines']['nodes'][number];

function getAttribute(
  line: CartLine,
  key: string,
) {
  return (
    line.attributes?.find(
      (attr) =>
        attr.key === key,
    )?.value ?? null
  );
}

function isCuratedGift(
  line: CartLine,
) {
  return (
    getAttribute(
      line,
      '_bundle_type',
    ) ===
    'curated_gift'
  );
}

function isCustomGift(
  line: CartLine,
) {
  return !!getAttribute(
    line,
    '_custom_gift_group',
  );
}

function buildCuratedGroups(
  lines: CartLine[],
): CuratedGiftCartItem[] {
  const groups =
    new Map<
      string,
      CuratedGiftCartItem
    >();

  for (const line of lines) {
    const bundleId =
      getAttribute(
        line,
        '_bundle_id',
      );

    if (!bundleId) {
      continue;
    }

    const existing =
      groups.get(
        bundleId,
      );

    if (existing) {
      existing.lines.push(
        line,
      );

      continue;
    }

    groups.set(
      bundleId,
      {
        type: 'curated',
        bundleId,

        title:
          getAttribute(
            line,
            '_bundle_title',
          ) ??
          'Curated Gift Box',

        image:
          getAttribute(
            line,
            '_bundle_image',
          ),

        note:
          getAttribute(
            line,
            '_bundle_note',
          ),

        quantity:
          line.quantity,

        lines: [line],
      },
    );
  }

  return Array.from(
    groups.values(),
  );
}

export function classifyCartLines(
  lines: CartLine[],
): ClassifiedCartItem[] {
  const curatedLines =
    lines.filter(
      isCuratedGift,
    );

  const customLines =
    lines.filter(
      isCustomGift,
    );

  const standardLines =
    lines.filter(
      (line) =>
        !isCuratedGift(
          line,
        ) &&
        !isCustomGift(
          line,
        ),
    );

  const curatedGroups =
    buildCuratedGroups(
      curatedLines,
    );

  const customGroups =
    []; // keep your existing custom logic here

  const standardItems =
    standardLines.map(
      (line) => ({
        type: 'standard' as const,
        line,
      }),
    );

  return [
    ...curatedGroups,
    ...customGroups,
    ...standardItems,
  ];
}

// // app/lib/cart/cart.classifier.ts

// import {
//     CART_ATTRIBUTE_KEYS,
//   } from './cart.constants';
  
//   import {
//     getLineAttribute,
//     isCuratedGiftLine,
//     isCustomGiftLine,
//   } from './cart.helpers';
  
//   import type {
//     CartLineNode,
//     ClassifiedCartItem,
//   } from './cart.types';
  
//   export function classifyCartLines(
//     lines: CartLineNode[],
//   ): ClassifiedCartItem[] {
//     const result: ClassifiedCartItem[] =
//       [];
  
//     const customGroups =
//       new Map<
//         string,
//         {
//           productLines: CartLineNode[];
//           packagingLine: CartLineNode | null;
//           recipient: string | null;
//           sender: string | null;
//           message: string | null;
//           occasion: string | null;
//         }
//       >();
  
//     for (const line of lines) {
//       if (isCuratedGiftLine(line)) {
//         result.push({
//           type: 'curated',
//           line,
//           giftMetaobjectId:
//             getLineAttribute(
//               line,
//               CART_ATTRIBUTE_KEYS.GIFT_METAOBJECT_ID,
//             ) ?? '',
//         });
  
//         continue;
//       }
  
//       if (isCustomGiftLine(line)) {
//         const groupId =
//           getLineAttribute(
//             line,
//             CART_ATTRIBUTE_KEYS.GIFT_GROUP_ID,
//           );
  
//         if (!groupId) {
//           continue;
//         }
  
//         if (!customGroups.has(groupId)) {
//           customGroups.set(
//             groupId,
//             {
//               productLines: [],
//               packagingLine:
//                 null,
//               recipient:
//                 getLineAttribute(
//                   line,
//                   CART_ATTRIBUTE_KEYS.GIFT_RECIPIENT,
//                 ),
//               sender:
//                 getLineAttribute(
//                   line,
//                   CART_ATTRIBUTE_KEYS.GIFT_SENDER,
//                 ),
//               message:
//                 getLineAttribute(
//                   line,
//                   CART_ATTRIBUTE_KEYS.GIFT_MESSAGE,
//                 ),
//               occasion:
//                 getLineAttribute(
//                   line,
//                   CART_ATTRIBUTE_KEYS.GIFT_OCCASION,
//                 ),
//             },
//           );
//         }
  
//         const group =
//           customGroups.get(
//             groupId,
//           )!;
  
//         const title =
//           line.merchandise.product
//             .title
//             .toLowerCase();
  
//         if (
//           title.includes(
//             'packaging',
//           )
//         ) {
//           group.packagingLine =
//             line;
//         } else {
//           group.productLines.push(
//             line,
//           );
//         }
  
//         continue;
//       }
  
//       result.push({
//         type: 'standard',
//         line,
//       });
//     }
  
//     for (const [
//       groupId,
//       group,
//     ] of customGroups) {
//       result.push({
//         type: 'custom',
//         groupId,
//         ...group,
//       });
//     }
  
//     return result;
//   }