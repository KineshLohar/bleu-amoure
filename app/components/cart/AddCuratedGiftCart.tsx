import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  useFetcher,
} from 'react-router';

import {
  CartForm,
} from '@shopify/hydrogen';

import {
  Loader2,
} from 'lucide-react';

import type {
  GiftBoxModel,
} from '~/lib/gift/gift.types';

import {
  useCart,
} from './CartContext';

import {
  cn,
} from '~/lib/utils';

interface Props {
  gift: GiftBoxModel | null;
  note?: string;
  onClose?: () => void;
  className?: string;
}

export function AddCuratedGiftButton({
  gift,
  note,
  onClose,
  className,
}: Props) {
  const fetcher =
    useFetcher();

  const {setCart} =
    useCart();

  const [error, setError] =
    useState<string | null>(
      null,
    );

  const isLoading =
    fetcher.state !==
    'idle';

  const unavailableReason =
    useMemo(() => {
      if (!gift) {
        return 'Gift unavailable.';
      }

      if (
        !gift.includedVariants
          .length
      ) {
        return 'Gift configuration is invalid.';
      }

      const brokenVariant =
        gift.includedVariants.find(
          (variant) =>
            !variant.availableForSale ||
            variant.currentlyNotInStock ||
            variant.quantityAvailable <=
              0,
        );

      if (brokenVariant) {
        return `${brokenVariant.product.title} is unavailable.`;
      }

      if (
        gift.packagingVariant &&
        (
          !gift
            .packagingVariant
            .availableForSale ||
          gift
            .packagingVariant
            .currentlyNotInStock ||
          gift
            .packagingVariant
            .quantityAvailable <=
            0
        )
      ) {
        return 'Gift packaging is unavailable.';
      }

      if (
        !gift.availableForSale
      ) {
        return 'Gift unavailable.';
      }

      return null;
    }, [gift]);

  const canAdd =
    !!gift &&
    !isLoading &&
    !unavailableReason;

  useEffect(() => {
    if (
      fetcher.data?.cart
    ) {
      setCart(
        fetcher.data.cart,
      );
      // console.log("EFFECT", fetcher.data);
      onClose?.();
      
      setError(null);
    }

    if (
      fetcher.data?.error
    ) {
      setError(
        fetcher.data.error,
      );
    }
  }, [
    fetcher.data,
    setCart,
  ]);

  function addGift() {
    if (
      !gift ||
      !canAdd
    ) {
      return;
    }

    setError(null);

    const formData =
      new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action:
          'ADD_CURATED_GIFT',
        inputs: {
          giftMetaobjectId:
            gift.id,
          note:
            note ?? '',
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
    <div className="space-y-3">
      <button
        type="button"
        onClick={addGift}
        disabled={!canAdd}
        className={cn(
          'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-400',
          canAdd
            ? 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
            : 'bg-pearl text-ink-muted cursor-not-allowed',
          className,
        )}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Adding...
          </span>
        ) : unavailableReason ? (
          'Unavailable'
        ) : (
          'Add Gift To Cart'
        )}
      </button>

      {unavailableReason && (
        <p className="text-xs text-red-500">
          {unavailableReason}
        </p>
      )}

      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}