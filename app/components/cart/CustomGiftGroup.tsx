// app/components/cart/CustomGiftGroup.tsx

import { Money } from '@shopify/hydrogen';
import type {
  CustomGiftGroupedItem,
} from '~/lib/cart/cart.types';
import { CustomGiftActions } from './CustomGiftActions';
import { RemoveCustomGiftButton } from './RemoveCustomGiftButton';

interface Props {
  item:
  CustomGiftGroupedItem;

  layout:
  'page' | 'aside';
}

export function CustomGiftGroup({
  item,
}: Props) {
  const total =
    [
      ...item.productLines,
      ...(item.packagingLine
        ? [
          item.packagingLine,
        ]
        : []),
    ].reduce(
      (
        sum,
        line,
      ) =>
        sum +
        Number(
          line.cost
            .totalAmount
            .amount,
        ),
      0,
    );

  const lineIds = [
    ...item.productLines.map(
      (l) => l.id,
    ),
    ...(item.packagingLine
      ? [
        item.packagingLine
          .id,
      ]
      : []),
  ];

  return (
    <div className="p-6 rounded-3xl border border-gold-500/10 bg-gradient-to-b from-navy-950 to-navy-900 text-ivory">
      <p className="text-gold-400 text-xs uppercase tracking-[0.2em]">
        Custom Gift
      </p>

      <h3 className="font-serif text-2xl mt-2">
        Custom Gift Box
      </h3>

      <p className="text-ivory/60 mt-4">
        {
          item
            .productLines
            .length
        }{' '}
        selected pieces
      </p>

      {item.recipient && (
        <p className="mt-2 text-ivory/50">
          For{' '}
          {
            item.recipient
          }
        </p>
      )}

      {item.message && (
        <p className="mt-2 italic text-ivory/40">
          Gift note included
        </p>
      )}

      <div className="mt-6 space-y-2">
        {item.productLines.map(
          (line) => (
            <div
              key={
                line.id
              }
              className="flex justify-between text-sm"
            >
              <span>
                {
                  line
                    .merchandise
                    .product
                    .title
                }
              </span>

              <Money
                data={
                  line
                    .cost
                    .totalAmount
                }
              />

              <CustomGiftActions
                lineIds={lineIds}
              />
              <RemoveCustomGiftButton
                lineIds={lineIds}
              />
            </div>
          ),
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        ₹
        {total.toFixed(
          2,
        )}
      </div>
    </div>
  );
}