// app/lib/cart/cart-merge.service.server.ts

import type {
  CartApiQueryFragment,
} from 'storefrontapi.generated';

import type {
  ClassifiedCartItem,
  CustomGiftGroupedItem,
  CuratedGiftCartItem,
} from './cart.types';

import {
  classifyCartLines,
} from './cart.classifier';
import type { CartMergePlan } from './cart-merge.types';
import { findMatchingCustomGift } from './cart.custom-gift.matcher';


export function createCartMergePlan(
  anonymousCart: CartApiQueryFragment,
  customerCart: CartApiQueryFragment,
): CartMergePlan {
  const plan: CartMergePlan = {
    additions: [],
    updates: [],
    warnings: [],
  };

  const anonymousItems =
    classifyCartLines(
      anonymousCart.lines.nodes,
    );

  const customerItems =
    classifyCartLines(
      customerCart.lines.nodes,
    );

  for (const item of anonymousItems) {
    switch (item.type) {
      case 'standard':
        mergeStandardItem(
          item,
          customerItems,
          plan,
        );
        break;

      case 'curated':
        mergeCuratedGift(
          item,
          customerItems,
          plan,
        );
        break;

      case 'custom':
        mergeCustomGift(
          item,
          customerItems,
          plan,
        );
        break;
    }
  }

  return plan;
}

function mergeStandardItem(
  item: Extract<
    ClassifiedCartItem,
    { type: 'standard' }
  >,
  customerItems: ClassifiedCartItem[],
  plan: CartMergePlan,
) {
  const matching =
    customerItems.find(
      (customerItem) =>
        customerItem.type ===
        'standard' &&
        customerItem.line
          .merchandise.id ===
        item.line.merchandise.id,
    );

  if (
    matching &&
    matching.type ===
    'standard'
  ) {
    plan.updates.push({
      lineId:
        matching.line.id,

      quantity:
        matching.line.quantity +
        item.line.quantity,
    });

    return;
  }

  plan.additions.push({
    merchandiseId:
      item.line.merchandise.id,

    quantity:
      item.line.quantity,

    attributes:
      item.line.attributes.map(
        (attribute) => ({
          key: attribute.key,
          value:
            attribute.value,
        }),
      ),
  });
}

function mergeCuratedGift(
  gift: CuratedGiftCartItem,
  customerItems: ClassifiedCartItem[],
  plan: CartMergePlan,
) {

  console.log(
    'GUEST CURATED',
    JSON.stringify(gift, null, 2),
  );

  console.log(
    'CUSTOMER CURATED',
    JSON.stringify(
      customerItems.filter(
        (item) =>
          item.type === 'curated',
      ),
      null,
      2,
    ),
  );

  for (const line of gift.lines) {
    console.log(
      'CURATED ATTRIBUTES',
      JSON.stringify(line.attributes),
    );
  }

  const guestMetaobjectId =
    gift.lines[0]?.attributes.find(
      (attr) =>
        attr.key ===
        '_bundle_metaobject_id',
    )?.value;

  const matching =
    customerItems.find(
      (item) => {
        if (
          item.type !==
          'curated'
        ) {
          return false;
        }

        const customerMetaobjectId =
          item.lines[0]?.attributes.find(
            (attr) =>
              attr.key ===
              '_bundle_metaobject_id',
          )?.value;

        return (
          customerMetaobjectId ===
          guestMetaobjectId
        );
      },
    );
  if (
    matching &&
    matching.type ===
    'curated'
  ) {
    for (const line of matching.lines) {
      plan.updates.push({
        lineId: line.id,

        quantity:
          line.quantity +
          gift.quantity,
      });
    }

    return;
  }

  for (const line of gift.lines) {
    plan.additions.push({
      merchandiseId:
        line.merchandise.id,

      quantity:
        line.quantity,

      attributes:
        line.attributes.map(
          (attribute) => ({
            key: attribute.key,
            value:
              attribute.value,
          }),
        ),
    });
  }
}

function mergeCustomGift(
  gift: CustomGiftGroupedItem,
  customerItems: ClassifiedCartItem[],
  plan: CartMergePlan,
) {
  const customerBundles =
    customerItems.filter(
      (
        item,
      ): item is CustomGiftGroupedItem =>
        item.type ===
        'custom',
    );

  const matching =
    findMatchingCustomGift({
      bundles:
        customerBundles,

      selectedVariantIds:
        gift.productLines.map(
          (line) =>
            line.merchandise.id,
        ),

      packagingVariantId:
        gift.packagingLine
          ?.merchandise.id ?? '',

      recipientName:
        gift.recipient ??
        '',

      senderName:
        gift.sender ??
        '',

      message:
        gift.message ??
        '',
    });

  if (matching) {
    const lines = [
      ...matching.productLines,

      ...(matching.packagingLine
        ? [
          matching.packagingLine,
        ]
        : []),
    ];

    for (const line of lines) {
      plan.updates.push({
        lineId:
          line.id,

        quantity:
          line.quantity + 1,
      });
    }

    return;
  }

  const lines = [
    ...gift.productLines,

    ...(gift.packagingLine
      ? [gift.packagingLine]
      : []),
  ];

  for (const line of lines) {
    plan.additions.push({
      merchandiseId:
        line.merchandise.id,

      quantity:
        line.quantity,

      attributes:
        line.attributes.map(
          (attribute) => ({
            key: attribute.key,
            value:
              attribute.value,
          }),
        ),
    });
  }
}