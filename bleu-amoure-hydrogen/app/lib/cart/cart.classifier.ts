// cart.classifier.ts
import type {
  CartApiQueryFragment,
} from 'storefrontapi.generated';

import type {
  ClassifiedCartItem,
  CuratedGiftCartItem,
  CustomGiftGroupedItem,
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
  return (
    getAttribute(
      line,
      '_bundle_type',
    ) ===
    'custom_gift'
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
    buildCustomGroups(
      customLines,
    );// keep your existing custom logic here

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

export function buildCustomGroups(
  lines: CartLine[],
): ClassifiedCartItem[] {
  const groups =
    new Map<
      string,
      CustomGiftGroupedItem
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

    const role =
      getAttribute(
        line,
        '_bundle_role',
      );

    const existing =
      groups.get(
        bundleId,
      );

    if (existing) {
      if (
        role ===
        'packaging'
      ) {
        existing.packagingLine =
          line;
      } else {
        existing.productLines.push(
          line,
        );
      }

      continue;
    }

    groups.set(
      bundleId,
      {
        type:
          'custom',

        groupId:
          bundleId,

        productLines:
          role ===
            'packaging'
            ? []
            : [line],

        packagingLine:
          role ===
            'packaging'
            ? line
            : null,

        recipient:
          getAttribute(
            line,
            '_recipient_name',
          ),

        sender:
          getAttribute(
            line,
            '_sender_name',
          ),

        message:
          getAttribute(
            line,
            '_gift_message',
          ),

        occasion:
          getAttribute(
            line,
            '_occasion_id',
          ),
      },
    );
  }

  return Array.from(
    groups.values(),
  );
}