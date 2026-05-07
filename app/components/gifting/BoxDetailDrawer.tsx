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
import {
    BOX_STYLES,
    formatPrice,
    type BoxStyle,
    type CuratedBox
} from '~/data/gift-data';
import { cn } from '~/lib/utils';

interface BoxDetailDrawerProps {
  box: CuratedBox | null;
  onClose: () => void;
}

// ── Packaging option button ───────────────────────────────────────────────────

function PackagingOption({
  style,
  selected,
  onSelect,
}: {
  style: BoxStyle;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-all duration-200',
        selected
          ? 'border-navy-900 bg-navy-900/3 shadow-sm'
          : 'border-pearl hover:border-navy-900/25 bg-white',
      )}
    >
      {/* Radio */}
      <div
        className={cn(
          'w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200',
          selected ? 'border-gold-500' : 'border-ink-muted/35',
        )}
      >
        {selected && (
          <div className="w-2 h-2 rounded-full bg-gold-500" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span
            className="font-sans font-semibold text-navy-900"
            style={{fontSize: '0.875rem'}}
          >
            {style.name}
          </span>
          <span
            className={cn(
              'font-sans flex-shrink-0 ml-2',
              parseFloat(style.price) > 0
                ? 'text-gold-700 font-medium'
                : 'text-ink-muted',
            )}
            style={{fontSize: '0.8rem'}}
          >
            {parseFloat(style.price) > 0
              ? `+${formatPrice(style.price)}`
              : 'Included'}
          </span>
        </div>
        <p
          className="font-sans text-ink-soft leading-relaxed"
          style={{fontSize: '0.775rem', lineHeight: 1.5}}
        >
          {style.material}
        </p>
      </div>
    </button>
  );
}

// ── Main drawer ───────────────────────────────────────────────────────────────

export function BoxDetailDrawer({box, onClose}: BoxDetailDrawerProps) {
  const [selectedBox, setSelectedBox] = useState<string>('box-classic');
  const [message, setMessage]         = useState('');
  const [adding, setAdding]           = useState(false);
  const [added, setAdded]             = useState(false);
  const [imageIndex, setImageIndex]   = useState(0);

  const isOpen = !!box;

  // Reset when a new box opens
  useEffect(() => {
    if (box) {
      setSelectedBox('box-classic');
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
    return () => {document.body.style.overflow = '';};
  }, [isOpen]);

  // Computed price
  const boxStyleUpgrade = BOX_STYLES.find((b) => b.id === selectedBox);
  const upgradePrice    = parseFloat(boxStyleUpgrade?.price ?? '0');
  const totalPrice      = box ? parseFloat(box.price) + upgradePrice : 0;

  const handleAddToCart = async () => {
    if (!box || adding || added) return;
    setAdding(true);

    /**
     * TODO — Shopify integration:
     * const products = getBoxProducts(box);
     * await cartAdd({
     *   lines: products.map(p => ({merchandiseId: p.variantId, quantity: 1})),
     *   attributes: [
     *     {key: 'giftMessage', value: message},
     *     {key: 'giftBox',     value: selectedBox},
     *     {key: 'giftBoxName', value: box.name},
     *   ],
     * });
     */
    await new Promise((r) => setTimeout(r, 950));

    setAdding(false);
    setAdded(true);

    // Auto-close after success
    setTimeout(() => {
      onClose();
      setAdded(false);
    }, 1800);
  };

  const images = box ? [box.image, box.openImage] : [];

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
        style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
      />

      {/* ── Drawer ────────────────────────────────────────────────── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={box?.name ?? 'Gift Box Details'}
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
              style={{fontSize: '1.25rem'}}
            >
              {box?.name ?? ''}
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
              {/* Image strip with dot nav */}
              <div className="relative overflow-hidden" style={{aspectRatio: '4/3'}}>
                <img
                  src={images[imageIndex]}
                  alt={imageIndex === 0 ? box.name : `${box.name} — contents`}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                {/* Fade to bg at bottom */}
                <div
                  className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, var(--color-ivory) 0%, transparent 100%)',
                  }}
                />
                {/* Image toggle dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImageIndex(i)}
                      aria-label={i === 0 ? 'Show closed box' : 'Show contents'}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-300 bg-navy-900',
                        i === imageIndex
                          ? 'w-5 opacity-80'
                          : 'w-1.5 opacity-20 hover:opacity-40',
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="px-7 pb-8 space-y-8 pt-2">
                {/* Description */}
                <p
                  className="font-serif text-navy-900/60 font-light italic leading-relaxed"
                  style={{fontSize: '1rem', lineHeight: 1.75}}
                >
                  {box.description}
                </p>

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
                    {box.includes.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-gold-500/12 border border-gold-500/35 flex items-center justify-center flex-shrink-0">
                          <Check size={10} className="text-gold-600" strokeWidth={2.5} />
                        </div>
                        <span
                          className="font-sans text-ink-soft"
                          style={{fontSize: '0.875rem', lineHeight: 1.4}}
                        >
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Packaging upgrade */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p
                      className="font-sans font-semibold text-navy-900"
                      style={{
                        fontSize: '0.65rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Packaging
                    </p>
                    <span
                      className="font-sans text-ink-muted"
                      style={{fontSize: '0.75rem'}}
                    >
                      Choose your box style
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {BOX_STYLES.map((style) => (
                      <PackagingOption
                        key={style.id}
                        style={style}
                        selected={selectedBox === style.id}
                        onSelect={() => setSelectedBox(style.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Gift message */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p
                      className="font-sans font-semibold text-navy-900"
                      style={{
                        fontSize: '0.65rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Gift Message
                    </p>
                    <span
                      className="font-sans text-ink-muted"
                      style={{fontSize: '0.7rem'}}
                    >
                      Optional
                    </span>
                  </div>
                  <p
                    className="font-sans text-ink-muted mb-3"
                    style={{fontSize: '0.8rem', lineHeight: 1.6}}
                  >
                    We will handwrite this on proper paper and place it inside.
                    No extra charge.
                  </p>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value.slice(0, 280))}
                    placeholder="Your message here. We write it by hand, you sign it."
                    maxLength={280}
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl border border-pearl hover:border-navy-900/25 focus:border-gold-500 focus:outline-none bg-white font-sans text-navy-900 placeholder:text-ink-muted/40 resize-none transition-all duration-300"
                    style={{
                      fontSize: '0.875rem',
                      lineHeight: 1.75,
                      boxShadow: 'none',
                    }}
                  />
                  <div className="flex justify-between mt-2">
                    <p
                      className="font-sans text-ink-muted italic"
                      style={{fontSize: '0.725rem'}}
                    >
                      {message.length === 0
                        ? 'Tell us what you want to say.'
                        : 'We will write this exactly as you have written it.'}
                    </p>
                    <span
                      className="font-sans text-ink-muted"
                      style={{fontSize: '0.7rem'}}
                    >
                      {message.length}/280
                    </span>
                  </div>
                </div>

                {/* Craft note */}
                <div className="p-5 rounded-2xl bg-navy-900/3 border border-navy-900/8">
                  <p
                    className="font-serif text-navy-900/55 font-light italic leading-relaxed"
                    style={{fontSize: '0.9rem', lineHeight: 1.7}}
                  >
                    &ldquo;Every piece in this box is made to order after your purchase.
                    Allow 7–14 days for crafting and delivery.
                    The wait is part of the intention.&rdquo;
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* ── Sticky footer — price + CTA ──────────────────────────── */}
        <div className="flex-shrink-0 px-7 py-5 border-t border-pearl bg-ivory">
          {/* Price breakdown */}
          <div className="space-y-2 mb-5">
            <div className="flex items-center justify-between">
              <span
                className="font-sans text-ink-soft"
                style={{fontSize: '0.8rem'}}
              >
                {box?.name}
              </span>
              <span
                className="font-sans text-navy-900"
                style={{fontSize: '0.8rem'}}
              >
                {box ? formatPrice(box.price) : '—'}
              </span>
            </div>

            {upgradePrice > 0 && (
              <div className="flex items-center justify-between">
                <span
                  className="font-sans text-ink-soft"
                  style={{fontSize: '0.8rem'}}
                >
                  {BOX_STYLES.find((b) => b.id === selectedBox)?.name} Box
                </span>
                <span
                  className="font-sans text-gold-700"
                  style={{fontSize: '0.8rem'}}
                >
                  +{formatPrice(String(upgradePrice))}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-pearl">
              <span
                className="font-sans font-medium text-navy-900"
                style={{fontSize: '0.875rem'}}
              >
                Total
              </span>
              <span
                className="font-serif text-navy-900 font-light"
                style={{fontSize: '1.375rem'}}
              >
                {formatPrice(String(totalPrice))}
              </span>
            </div>
          </div>

          {/* Add to Cart button */}
          <button
            onClick={handleAddToCart}
            disabled={adding || added || !box?.availableForSale}
            className={cn(
              'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-400',
              added
                ? 'bg-green-700 text-ivory cursor-default'
                : box?.availableForSale
                ? 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
                : 'bg-pearl text-ink-muted cursor-not-allowed',
              adding && 'opacity-75',
            )}
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            {adding ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                Adding to Cart
              </span>
            ) : added ? (
              <span className="flex items-center justify-center gap-2">
                <Check size={16} />
                Added — Thank You
              </span>
            ) : !box?.availableForSale ? (
              'Currently Unavailable'
            ) : (
              <span className="flex items-center justify-center gap-2">
                <ShoppingBag size={16} strokeWidth={1.5} />
                Add Gift to Cart
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
}