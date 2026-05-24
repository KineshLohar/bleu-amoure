import {useFetcher} from 'react-router';

interface Props {
  lineId: string;
  quantity: number;
}

export function CartLineQuantityControls({
  lineId,
  quantity,
}: Props) {
  const fetcher =
    useFetcher();

  const loading =
    fetcher.state !==
    'idle';

  function updateQuantity(
    nextQuantity: number,
  ) {
    fetcher.submit(
      {
        lineId,
        quantity:
          String(
            nextQuantity,
          ),
      },
      {
        method: 'post',
        action:
          '/api/cart/update-line',
      },
    );
  }

  return (
    <div className="flex items-center gap-3 mt-4">
      <button
        onClick={() =>
          updateQuantity(
            quantity - 1,
          )
        }
        disabled={
          quantity <= 1 ||
          loading
        }
        className="w-9 h-9 rounded-xl border border-pearl"
      >
        −
      </button>

      <span className="min-w-[24px] text-center">
        {quantity}
      </span>

      <button
        onClick={() =>
          updateQuantity(
            quantity + 1,
          )
        }
        disabled={loading}
        className="w-9 h-9 rounded-xl border border-pearl"
      >
        +
      </button>
    </div>
  );
}