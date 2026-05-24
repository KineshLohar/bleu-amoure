// app/components/cart/StandardCartLine.tsx

import { Money } from '@shopify/hydrogen';
import type {
  CartLineNode,
} from '~/lib/cart/cart.types';
import { CartLineActions } from './CartLineActions';
import { RemoveCartLineButton } from './RemoveCartLineButton';

interface Props {
  line: CartLineNode;
  layout:
  'page' | 'aside';
}

export function StandardCartLine({
  line,
}: Props) {
  const merchandise =
    line.merchandise;

  return (
    <div className="flex gap-4 p-5 border border-pearl rounded-2xl bg-white">
      <img
        src={
          merchandise
            .image
            ?.url ??
          ''
        }
        alt={
          merchandise
            .image
            ?.altText ??
          merchandise
            .product
            .title
        }
        className="w-24 h-24 rounded-xl object-cover"
      />

      <div className="flex-1">
        <h3 className="font-serif text-navy-900">
          {
            merchandise
              .product
              .title
          }
        </h3>

        <p className="text-sm text-ink-muted">
          {
            merchandise.title
          }
        </p>

        <div className="mt-3">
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
          <RemoveCartLineButton lineId={line.id} />
        </div>
      </div>
    </div>
  );
}