import {
  useMemo,
  useState,
} from 'react';

import {
  ChevronDown,
  ChevronUp,
  Gift,
} from 'lucide-react';

import {
  Money,
} from '@shopify/hydrogen';

import type {
  CustomGiftGroupedItem,
} from '~/lib/cart/cart.types';

import {
  formatPrice,
} from '~/lib/utils';

import {
  CuratedGiftActions,
} from './CuratedGiftActions';
import { useNavigate } from 'react-router';
import { useGiftBuilder } from '../gifting';
import { useAside } from '../Aside';

interface Props {
  item: CustomGiftGroupedItem;

  layout:
  'page' | 'aside';
}

export function CustomGiftGroup({
  item,
}: Props) {
  const navigate = useNavigate();
  const {close} = useAside();
  const {
    loadExistingBundle,
  } = useGiftBuilder();
  const [
    expanded,
    setExpanded,
  ] = useState(false);

  const quantity =
    item.productLines[0]
      ?.quantity ?? 1;

  const subtotal =
    useMemo(() => {

      const productTotal =
        item.productLines.reduce(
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

      const packagingTotal =
        item.packagingLine
          ? Number(
            item
              .packagingLine
              .cost
              .totalAmount
              .amount,
          )
          : 0;

      return (
        productTotal +
        packagingTotal
      );

    }, [
      item.productLines,
      item.packagingLine,
    ]);

  const previewImage =
    item.productLines[0]
      ?.merchandise.image
      ?.url ??
    item.packagingLine
      ?.merchandise.image
      ?.url ??
    '';

  function handleEditGift() {

    loadExistingBundle({
      bundleId:
        item.groupId,

      occasionId:
        item.occasion,

      selectedVariantIds:
        item.productLines.map(
          (
            line,
          ) =>
            line
              .merchandise
              .id,
        ),

      selectedPackaging:
        null,
      selectedPackagingVariantId:
        item.packagingLine
          ?.merchandise
          .id ?? null,


      recipientName:
        item.recipient ??
        '',

      senderName:
        item.sender ??
        '',

      message:
        item.message ??
        '',
    });

    navigate(
      '/gifting/build',
    );
    close?.();
  }

  return (
    <div className="rounded-3xl border border-gold-500/10 bg-navy-950 text-ivory overflow-hidden">

      {/* HEADER */}
      <div className="p-6">

        <div className="flex gap-5">

          {/* image */}
          <div className="w-28 h-28 rounded-2xl overflow-hidden bg-white/5 flex-shrink-0">

            {previewImage && (
              <img
                src={
                  previewImage
                }
                alt="Custom Gift"
                className="w-full h-full object-cover"
              />
            )}

          </div>

          {/* content */}
          <div className="flex-1 min-w-0">

            <div className="flex items-start justify-between gap-4">

              <div>

                <div className="flex items-center gap-2 text-gold-400 mb-2">

                  <Gift
                    size={14}
                  />

                  <span className="text-[11px] uppercase tracking-[0.2em]">
                    Custom Gift
                  </span>

                </div>

                <h3 className="font-serif text-2xl font-light leading-tight">
                  Personalized Gift Box
                </h3>

              </div>

              <button
                type="button"
                onClick={() =>
                  setExpanded(
                    (
                      prev,
                    ) =>
                      !prev,
                  )
                }
                className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition"
              >
                {expanded ? (
                  <ChevronUp
                    size={18}
                  />
                ) : (
                  <ChevronDown
                    size={18}
                  />
                )}
              </button>

            </div>

            {/* recipient */}
            {(item.recipient ||
              item.sender) && (
                <div className="mt-4 text-sm text-ivory/60 space-y-1">

                  {item.recipient && (
                    <p>
                      To:{' '}
                      <span className="text-ivory">
                        {
                          item.recipient
                        }
                      </span>
                    </p>
                  )}

                  {item.sender && (
                    <p>
                      From:{' '}
                      <span className="text-ivory">
                        {
                          item.sender
                        }
                      </span>
                    </p>
                  )}

                </div>
              )}

            {/* price */}
            <div className="mt-5 flex items-center justify-between">

              <div>
                <p className="text-sm text-ivory/50">
                  Bundle Total
                </p>

                <p className="font-serif text-2xl text-gold-300">
                  {formatPrice(
                    subtotal,
                  )}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* message */}
        {item.message && (
          <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/5">

            <p className="text-xs uppercase tracking-[0.2em] text-gold-400 mb-3">
              Gift Message
            </p>

            <p className="font-serif italic text-ivory/80 leading-relaxed">
              "
              {
                item.message
              }
              "
            </p>

          </div>
        )}

      </div>

      {/* EXPANDED */}
      {expanded && (
        <div className="border-t border-white/5 px-6 py-6 bg-white/[0.02]">

          {/* jewelry */}
          <div>

            <p className="text-xs uppercase tracking-[0.2em] text-gold-400 mb-4">
              Included Jewelry
            </p>

            <div className="space-y-4">

              {item.productLines.map(
                (
                  line,
                ) => {

                  const merchandise =
                    line.merchandise;

                  return (
                    <div
                      key={
                        line.id
                      }
                      className="flex items-center gap-4"
                    >

                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">

                        {merchandise
                          .image
                          ?.url && (
                            <img
                              src={
                                merchandise
                                  .image
                                  .url
                              }
                              alt={
                                merchandise
                                  .product
                                  .title
                              }
                              className="w-full h-full object-cover"
                            />
                          )}

                      </div>

                      <div className="flex-1 min-w-0">

                        <p className="text-sm text-ivory">
                          {
                            merchandise
                              .product
                              .title
                          }
                        </p>

                        <p className="text-xs text-ivory/50 mt-1">
                          {
                            merchandise
                              .title
                          }
                        </p>

                      </div>

                      <div className="text-sm text-ivory/70">
                        <Money
                          data={
                            line.cost
                              .totalAmount
                          }
                        />
                      </div>

                    </div>
                  );
                },
              )}

            </div>

          </div>

          {/* packaging */}
          {item.packagingLine && (
            <div className="mt-8 pt-6 border-t border-white/5">

              <p className="text-xs uppercase tracking-[0.2em] text-gold-400 mb-4">
                Packaging
              </p>

              <div className="flex items-center gap-4">

                <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">

                  {item
                    .packagingLine
                    .merchandise
                    .image
                    ?.url && (
                      <img
                        src={
                          item
                            .packagingLine
                            .merchandise
                            .image
                            ?.url
                        }
                        alt={
                          item
                            .packagingLine
                            .merchandise
                            .product
                            .title
                        }
                        className="w-full h-full object-cover"
                      />
                    )}

                </div>

                <div className="flex-1">

                  <p className="text-sm text-ivory">
                    {
                      item
                        .packagingLine
                        .merchandise
                        .product
                        .title
                    }
                  </p>

                </div>

                <div className="text-sm text-ivory/70">
                  <Money
                    data={
                      item
                        .packagingLine
                        .cost
                        .totalAmount
                    }
                  />
                </div>

              </div>

            </div>
          )}

          {/* actions */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <button
              type="button"
              onClick={
                handleEditGift
              }
              className="mb-5 text-sm text-gold-400 hover:text-gold-300 transition-colors"
            >
              Edit Gift
            </button>
            <CuratedGiftActions
              item={{
                type:
                  'curated',

                bundleId:
                  item.groupId,

                title:
                  'Custom Gift',

                image:
                  previewImage,

                note:
                  item.message,

                quantity,

                lines: [
                  ...item.productLines,

                  ...(item.packagingLine
                    ? [
                      item.packagingLine,
                    ]
                    : []),
                ],
              }}
            />

          </div>

        </div>
      )}

    </div>
  );
}