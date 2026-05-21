/**
 * BOX DETAIL DRAWER — Bleu Amoure
 *
 * Right-side drawer for a curated gift box.
 * Shows: image, full includes, packaging upgrade, message input, add to cart.
 *
 * Opens from CuratedBoxCard "View Details" / "Gift This".
 * Escape key closes. Backdrop click closes. Body scroll locked.
 */

import { Check, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { GiftBoxModel } from '~/lib/gift/gift.types';
import { cn, formatPrice } from '~/lib/utils';

interface BoxDetailDrawerProps {
  box: GiftBoxModel | null;
  onClose: () => void;
  onGiftThis?: (
    box: GiftBoxModel,
    message: string,
  ) => Promise<void> | void;
}

// ── Main drawer ───────────────────────────────────────────────────────────────

export function BoxDetailDrawer({ box, onClose, onGiftThis }: BoxDetailDrawerProps) {
  // const [selectedBox, setSelectedBox] = useState<string>('box-classic');
  const [message, setMessage] = useState('');
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const isOpen = !!box;

  // Reset when a new box opens
  useEffect(() => {
    if (box) {
      // setSelectedBox('box-classic');
      setMessage('');
      setAdding(false);
      setAdded(false);
      setImageIndex(0);
    }
  }, [box?.id]);

  // Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Computed price
  // const boxStyleUpgrade = BOX_STYLES.find((b) => b.id === selectedBox);
  // const upgradePrice    = parseFloat(boxStyleUpgrade?.price ?? '0');
  // const totalPrice      = box ? parseFloat(box.price) + upgradePrice : 0;

  const subtotal =
    box
      ? Number(
        box.subtotal.amount,
      )
      : 0;

  const totalPrice =
    box?.totalPrice ?? 0;

  const images =
    box
      ? [
        box.heroImage?.url,
        box.openImage?.url,
      ].filter(Boolean)
      : [];

  async function handleAddToCart() {
    if (
      !box ||
      adding ||
      added ||
      !box.availableForSale
    ) {
      return;
    }

    try {
      setAdding(true);

      await onGiftThis?.(
        box,
        message.trim(),
      );

      setAdding(false);
      setAdded(true);

      setTimeout(() => {
        onClose();
        setAdded(false);
      }, 1800);
    } catch (error) {
      console.error(error);
      setAdding(false);
    }
  }

  return (
    <>
      {/* ── Backdrop ──────────────────────────────────────────────── */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-50 bg-navy-950/65 backdrop-blur-[6px] transition-opacity duration-400',
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
      />

      {/* ── Drawer ────────────────────────────────────────────────── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={box?.title ?? 'Gift Box Details'}
        className={cn(
          'fixed top-0 right-0 bottom-0 z-50 flex flex-col bg-ivory shadow-[-8px_0_60px_rgba(10,22,40,0.18)] w-full transition-transform duration-500',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        style={{
          maxWidth: '520px',
          transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* ── Drawer header ────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-pearl flex-shrink-0">
          <div>
            <p
              className="font-sans text-gold-600 mb-0.5"
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
              }}
            >
              Curated Gift Box
            </p>
            <h2
              className="font-serif text-navy-900 font-light leading-tight"
              style={{ fontSize: '1.25rem' }}
            >
              {box?.title ?? ''}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-soft hover:text-navy-900 transition-colors ml-4 flex-shrink-0"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Scrollable body ──────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto">
          {box && (
            <>
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: '4/3',
                }}
              >
                {images.length > 0 && (
                  <img
                    src={
                      images[
                      imageIndex
                      ]
                    }
                    alt={
                      box.title
                    }
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                )}

                <div
                  className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, var(--color-ivory) 0%, transparent 100%)',
                  }}
                />

                {images.length > 1 && (
                  <>
                    {/* Left */}
                    <button
                      onClick={() =>
                        setImageIndex(
                          (prev) =>
                            prev === 0
                              ? images.length - 1
                              : prev - 1,
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-md hover:bg-white transition"
                    >
                      ←
                    </button>

                    {/* Right */}
                    <button
                      onClick={() =>
                        setImageIndex(
                          (prev) =>
                            prev ===
                              images.length - 1
                              ? 0
                              : prev + 1,
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-md hover:bg-white transition"
                    >
                      →
                    </button>

                    {/* Dots */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {images.map(
                        (_, i) => (
                          <button
                            key={i}
                            onClick={() =>
                              setImageIndex(
                                i,
                              )
                            }
                            className={cn(
                              'h-2 rounded-full transition-all duration-300',
                              i ===
                                imageIndex
                                ? 'w-8 bg-navy-900'
                                : 'w-2 bg-navy-900/25',
                            )}
                          />
                        ),
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="px-7 pb-8 space-y-8 pt-2">
                {box.description && (
                  <p
                    className="font-serif text-navy-900/60 font-light italic leading-relaxed"
                    style={{
                      fontSize:
                        '1rem',
                      lineHeight:
                        1.75,
                    }}
                  >
                    {
                      box.description
                    }
                  </p>
                )}

                {/* What's inside */}
                <div>
                  <p
                    className="font-sans font-semibold text-navy-900 mb-4"
                    style={{
                      fontSize: '0.65rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                    }}
                  >
                    What&rsquo;s Inside
                  </p>
                  <div className="space-y-3">
                    {box.includedProducts.map(
                      (
                        product,
                      ) => (
                        <div
                          key={
                            product.id
                          }
                          className="flex gap-4"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-pearl flex-shrink-0">
                            {product
                              .featuredImage
                              ?.url && (
                                <img
                                  src={
                                    product
                                      .featuredImage
                                      .url
                                  }
                                  alt={
                                    product.title
                                  }
                                  className="w-full h-full object-cover"
                                />
                              )}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-4">
                              <p className="font-sans text-navy-900 text-sm">
                                {
                                  product.title
                                }
                              </p>

                              <span className="text-sm text-ink-muted">
                                {formatPrice(
                                  Number(
                                    product
                                      .price
                                      .amount,
                                  ),
                                )}
                              </span>
                            </div>

                            {!product.availableForSale && (
                              <p className="text-xs text-red-500 mt-1 uppercase tracking-wider">
                                Unavailable
                              </p>
                            )}
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-navy-900/3 border border-navy-900/8">
                <p
                  className="font-sans font-semibold text-navy-900 mb-2"
                  style={{
                    fontSize:
                      '0.65rem',
                    letterSpacing:
                      '0.2em',
                    textTransform:
                      'uppercase',
                  }}
                >
                  Packaging
                </p>

                <p className="font-serif text-navy-900/65 italic">
                  {
                    box.packagingType
                  }
                </p>


                {/* Gift message */}
                {box.allowNote && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p
                        className="font-sans font-semibold text-navy-900"
                        style={{
                          fontSize:
                            '0.65rem',
                          letterSpacing:
                            '0.2em',
                          textTransform:
                            'uppercase',
                        }}
                      >
                        Gift Message
                      </p>

                      <span
                        className="font-sans text-ink-muted"
                        style={{
                          fontSize:
                            '0.7rem',
                        }}
                      >
                        Optional
                      </span>
                    </div>

                    <textarea
                      value={
                        message
                      }
                      onChange={(
                        e,
                      ) =>
                        setMessage(
                          e.target.value.slice(
                            0,
                            280,
                          ),
                        )
                      }
                      rows={4}
                      maxLength={280}
                      placeholder="Your message here..."
                      className="w-full px-5 py-4 rounded-xl border border-pearl hover:border-navy-900/25 focus:border-gold-500 focus:outline-none bg-white resize-none"
                    />

                    <div className="flex justify-end mt-2">
                      <span className="text-xs text-ink-muted">
                        {
                          message.length
                        }
                        /280
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-5 rounded-2xl bg-navy-900/3 border border-navy-900/8">
                  <p
                    className="font-serif text-navy-900/55 font-light italic leading-relaxed"
                    style={{ fontSize: '0.9rem', lineHeight: 1.7 }}
                  >
                    &ldquo;Every piece in this box is made to order after your purchase.
                    Allow 7–14 days for crafting and delivery.
                    The wait is part of the intention.&rdquo;
                  </p>
                </div>
                <div className="space-y-2 border-t border-pearl pt-5">
                  <div className="flex justify-between">
                    <span className="text-sm text-ink-soft">
                      Jewelry subtotal
                    </span>

                    <span className="text-sm text-navy-900">
                      {formatPrice(
                        subtotal,
                      )}
                    </span>
                  </div>

                  {box.priceUplift >
                    0 && (
                      <div className="flex justify-between">
                        <span className="text-sm text-ink-soft">
                          Premium gifting
                        </span>

                        <span className="text-sm text-navy-900">
                          {formatPrice(
                            box.priceUplift,
                          )}
                        </span>
                      </div>
                    )}

                  <div className="flex justify-between pt-3 border-t border-pearl">
                    <span className="font-medium text-navy-900">
                      Total
                    </span>

                    <span className="font-serif text-xl text-navy-900">
                      {formatPrice(
                        totalPrice,
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="flex-shrink-0 px-7 py-5 border-t border-pearl bg-ivory">
          <button
            onClick={
              handleAddToCart
            }
            disabled={
              adding ||
              added ||
              !box?.availableForSale
            }
            className={cn(
              'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-400',
              added
                ? 'bg-green-700 text-ivory'
                : box?.availableForSale
                  ? 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
                  : 'bg-pearl text-ink-muted cursor-not-allowed',
            )}
          >
            {adding
              ? 'Adding...'
              : added
                ? 'Added'
                : !box?.availableForSale
                  ? 'Unavailable'
                  : 'Add Gift To Cart'}
          </button>
        </div>
      </div >
    </>
  );
}