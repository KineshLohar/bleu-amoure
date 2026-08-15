/**
 * CURATED BOX CARD — Bleu Amoure
 *
 * Premium editorial card for pre-curated gift boxes.
 * Hover crossfades to open-box image + reveals contents.
 * Two actions: View Details (opens drawer) | Gift This (add to cart).
 */

import { useState } from 'react';
import { useFetcher } from 'react-router';
import type { GiftBoxModel } from '~/lib/gift/gift.types';
import { cn, formatPrice } from '~/lib/utils';

interface CuratedBoxCardProps {
  box: GiftBoxModel;
  index: number;
  onView: (box: GiftBoxModel) => void;
}

export function CuratedBoxCard({ box, index, onView }: CuratedBoxCardProps) {
  const fetcher = useFetcher();
  const [hovered, setHovered] = useState(false);

  const isAdding =
    fetcher.state !==
    'idle';

  function handleGiftThis() {
    fetcher.submit(
      {
        giftMetaobjectId:
          box.id,
      },
      {
        method: 'post',
        action:
          '/api/cart/add-curated-gift',
        encType:
          'application/json',
      },
    );
  }



  return (
    <article
      className="group"
      style={{
        animation: 'cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 90}ms`,
      }}
    >
      {/* ── Image block ─────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-2xl mb-5 cursor-pointer"
        style={{ aspectRatio: '3/4' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => onView(box)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onView(box)}
        aria-label={`View details for ${box.title}`}
      >
        {/* Closed box image */}
        <img
          src={box.heroImage?.url}
          alt={box.title}
          loading={index < 3 ? 'eager' : 'lazy'}
          className={cn(
            'absolute inset-0 w-full h-full object-cover transition-all duration-700',
            hovered
              ? 'opacity-0 scale-[1.04]'
              : 'opacity-100 scale-100',
          )}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
        />

        {/* Open box image — reveals on hover */}
        <img
          src={box.openImage?.url}
          alt={`${box.title} — inside`}
          loading="lazy"
          className={cn(
            'absolute inset-0 w-full h-full object-cover transition-all duration-700',
            hovered
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-[1.04]',
          )}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
        />

        {/* Gradient — heavier at bottom for text legibility */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'linear-gradient(to top, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.3) 45%, rgba(10,22,40,0.05) 100%)',
          }}
        />

        {/* Top left: mood badge */}
        {/* <div className="absolute top-4 left-4 z-10">
          <span
            className="inline-block px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 font-sans text-ivory"
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            {box.mood}
          </span>
        </div> */}

        {/* Top right: occasion badge */}
        {/* <div className="absolute top-4 right-4 z-10">
          <span
            className="inline-block px-3 py-1.5 rounded-full bg-gold-500/20 backdrop-blur-md border border-gold-500/30 font-sans text-gold-300"
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {box.occasion}
          </span>
        </div> */}

        {/* Bottom content — includes list slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          {/* Includes preview — only on hover */}
          <div
            className={cn(
              'mb-4 transition-all duration-400',
              hovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3',
            )}
            style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
          >
            <p
              className="font-sans text-gold-400/80 mb-2"
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Includes
            </p>
            {box.includedVariants.slice(0, 3).map((item) => (
              <p
                key={item.id}
                className="font-sans text-ivory/70 leading-relaxed"
                style={{ fontSize: '0.8rem' }}
              >
                — {item.title}
              </p>
            ))}
            {box.includedVariants.length > 3 && (
              <p
                className="font-sans text-ivory/40 mt-1"
                style={{ fontSize: '0.75rem' }}
              >
                + {box.includedVariants.length - 3} more inside
              </p>
            )}
          </div>

          {/* Occasion label — always visible */}
          <p
            className="font-sans text-ivory/65 capitalize mb-1.5"
            style={{ fontSize: '0.8rem', letterSpacing: '0.08em' }}
          >
            {box.occasion}
          </p>

          {/* Box name */}
          <h3
            className="font-serif text-ivory font-light leading-tight group-hover:text-gold-200 transition-colors duration-300"
            style={{ fontSize: 'clamp(1.125rem, 1.8vw, 1.5rem)', lineHeight: 1.15 }}
          >
            {box.title}
          </h3>
        </div>

        {/* Gold slide-in line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden z-20">
          <div
            className={cn(
              'h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500',
              hovered ? 'translate-x-0' : '-translate-x-full',
            )}
            style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
          />
        </div>
      </div>

      {/* ── Card footer ─────────────────────────────────────────── */}
      <div className="px-1">
        {/* Tagline */}
        <p
          className="font-serif text-navy-900/55 font-light italic mb-4"
          style={{ fontSize: '0.9rem', lineHeight: 1.5 }}
        >
          &ldquo;{box.tagline}&rdquo;
        </p>

        {/* Price + CTAs */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="font-sans font-semibold text-navy-900"
            style={{ fontSize: '1rem' }}
          >
            {formatPrice(box.totalPrice)}
          </span>

          {!box.availableForSale && (
            <span
              className="font-sans text-ink-muted"
              style={{ fontSize: '0.75rem', letterSpacing: '0.06em' }}
            >
              Sold Out
            </span>
          )}
        </div>

        <div className="flex gap-2.5">
          {/* View Details */}
          <button
            onClick={() => onView(box)}
            className="flex-1 py-3 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all duration-200"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            View Details
          </button>

          {/* Gift This */}
          {/* <button
            // onClick={() => onView(box)}
            onClick={handleGiftThis}
            disabled={!box.availableForSale}
            className={cn(
              'flex-1 py-3 rounded-xl font-sans transition-all duration-300',
              box.availableForSale
                ? 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
                : 'bg-pearl text-ink-muted cursor-not-allowed',
            )}
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {box.availableForSale ? (isAdding ? "Adding..." :'Gift This') : 'Sold Out'}
          </button> */}
        </div>
      </div>

      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </article>
  );
}