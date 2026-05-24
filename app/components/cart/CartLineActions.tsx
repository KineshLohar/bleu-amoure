import {CartForm} from '@shopify/hydrogen';

interface Props {
  lineId: string;
  quantity: number;
}

export function CartLineActions({
  lineId,
  quantity,
}: Props) {
  return (
    <div className="flex items-center gap-3 mt-4">
      {/* decrease */}
      <CartForm
        route="/cart"
        action={
          CartForm.ACTIONS
            .LinesUpdate
        }
        inputs={{
          lines: [
            {
              id: lineId,
              quantity:
                quantity - 1,
            },
          ],
        }}
      >
        <button
          type="submit"
          disabled={
            quantity <= 1
          }
          className="w-9 h-9 rounded-xl border border-pearl"
        >
          −
        </button>
      </CartForm>

      <span className="min-w-[24px] text-center">
        {quantity}
      </span>

      {/* increase */}
      <CartForm
        route="/cart"
        action={
          CartForm.ACTIONS
            .LinesUpdate
        }
        inputs={{
          lines: [
            {
              id: lineId,
              quantity:
                quantity + 1,
            },
          ],
        }}
      >
        <button
          type="submit"
          className="w-9 h-9 rounded-xl border border-pearl"
        >
          +
        </button>
      </CartForm>

      {/* remove */}
      <CartForm
        route="/cart"
        action={
          CartForm.ACTIONS
            .LinesRemove
        }
        inputs={{
          lineIds: [lineId],
        }}
      >
        <button
          type="submit"
          className="text-sm text-red-500 ml-3"
        >
          Remove
        </button>
      </CartForm>
    </div>
  );
}