import {
  useEffect,
  useState,
} from 'react';

import {
  useFetcher,
} from 'react-router';

import {
  CartForm,
} from '@shopify/hydrogen';

import type {
  CuratedGiftCartItem,
} from '~/lib/cart/cart.types';

import {
  useCart,
} from './CartContext';
import { getBundleMaxQuantity } from '~/lib/cart/cart.inventory';

interface Props {
  item: CuratedGiftCartItem;
}

export function CuratedGiftActions({
  item,
}: Props) {
  const fetcher = useFetcher();

  const { setCart } = useCart();

  const [optimisticQuantity, setOptimisticQuantity] = useState<number | null>(null);

  // useEffect(() => {
  //   setLocalQuantity(
  //     item.quantity,
  //   );
  // }, [item.quantity]);

  useEffect(() => {
    if (
      fetcher.data?.cart
    ) {
      setCart(
        fetcher.data.cart,
      );
      setOptimisticQuantity(
        null,
      );

    }
  }, [
    fetcher.data,
    setCart,
  ]);

  const isLoading =
    fetcher.state !==
    'idle';

  const displayQuantity =
    optimisticQuantity ??
    item.quantity;

  const maxQuantity =
    getBundleMaxQuantity(
      item.lines,
    );
  function updateBundleQuantity(
    nextQuantity: number,
  ) {
    const safeQuantity =
      Math.min(
        nextQuantity,
        maxQuantity,
      );

    if (
      safeQuantity < 1
    ) {
      removeBundle();
      return;
    }

    setOptimisticQuantity(
      safeQuantity,
    );

    const formData = new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action:
          CartForm.ACTIONS
            .LinesUpdate,
        inputs: {
          lines:
            item.lines.map(
              (
                line,
              ) => ({
                id:
                  line.id,
                quantity:
                  nextQuantity,
              }),
            ),
        },
      }),
    );

    fetcher.submit(
      formData,
      {
        method: 'post',
        action: '/cart',
      },
    );
  }

  function removeBundle() {
    const formData =
      new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action:
          CartForm.ACTIONS
            .LinesRemove,
        inputs: {
          lineIds:
            item.lines.map(
              (
                line,
              ) =>
                line.id,
            ),
        },
      }),
    );

    fetcher.submit(
      formData,
      {
        method: 'post',
        action: '/cart',
      },
    );
  }

  return (
    <div className="flex items-center gap-3">
      {/* decrease */}
      <button
        type="button"
        disabled={
          isLoading
        }
        onClick={() =>
          updateBundleQuantity(
            displayQuantity -
            1,
          )
        }
        className="w-9 h-9 rounded-xl border border-pearl disabled:opacity-50"
      >
        −
      </button>

      <span className="min-w-[28px] text-center">
        {
          displayQuantity
        }
      </span>

      {/* increase */}
      <button
        type="button"
        disabled={
          isLoading ||
          displayQuantity >=
          maxQuantity
        }
        onClick={() =>
          updateBundleQuantity(
            displayQuantity +
            1,
          )
        }
        className="w-9 h-9 rounded-xl border border-pearl disabled:opacity-50"
      >
        +
      </button>

      {/* remove */}
      <button
        type="button"
        disabled={
          isLoading
        }
        onClick={
          removeBundle
        }
        className="ml-4 text-sm text-red-400 hover:text-red-300 disabled:opacity-50"
      >
        Remove
      </button>
      {displayQuantity >=
        maxQuantity && (
          <p className="text-xs text-gold-500">
            Maximum available quantity reached.
          </p>
        )}

    </div>
  );
}