// app/components/cart/CuratedGiftLine.tsx

import { Money } from '@shopify/hydrogen';
import type {
  CuratedGiftCartItem,
} from '~/lib/cart/cart.types';
import { CartLineActions } from './CartLineActions';
import { RemoveCartLineButton } from './RemoveCartLineButton';

interface Props {
  item:
  CuratedGiftCartItem;

  layout:
  'page' | 'aside';
}

export function CuratedGiftLine({
  item,
}: Props) {
  const line =
    item.line;

  const merchandise =
    line.merchandise;

  return (
    <div className="p-6 rounded-3xl bg-navy-950 text-ivory border border-gold-500/10">
      <div className="flex gap-5">
        <img
          src={
            merchandise
              .image
              ?.url ??
            ''
          }
          alt={
            merchandise
              .product
              .title
          }
          className="w-28 h-28 rounded-2xl object-cover"
        />

        <div className="flex-1">
          <p className="text-gold-400 text-xs uppercase tracking-[0.2em]">
            Curated Gift
          </p>

          <h3 className="font-serif text-xl mt-2">
            {
              merchandise
                .product
                .title
            }
          </h3>

          <p className="text-ivory/50 mt-3">
            Gift-ready curated presentation.
          </p>

          <div className="mt-4">
            <Money
              data={
                line.cost
                  .totalAmount
              }
            />
            <CartLineActions
              lineId={line.id}
              quantity={line.quantity}
            />

            <RemoveCartLineButton
              lineId={line.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}