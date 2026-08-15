/**
 * STEP 1 — CHOOSE OCCASION — Bleu Amoure
 *
 * Five occasions as editorial cards.
 * Selected state: navy background, gold border, check.
 * One selection only.
 */

import {cn} from '~/lib/utils';
import {OCCASIONS} from '~/data/gift-data';
import {useGiftBuilder} from './GiftBuilderContext';

const OCCASION_IMAGES: Record<string, string> = {
  wedding:
    'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop&q=90',
  anniversary:
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=600&fit=crop&q=90',
  birthday:
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop&q=90',
  festival:
    'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=800&h=600&fit=crop&q=90',
  personal:
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop&q=90',
};

export function BuilderStep1Occasion() {
  const {state, setOccasion, nextStep} = useGiftBuilder();

  const handleSelect = (id: string) => {
    setOccasion(id);
    // Auto-advance after short delay — feels intentional, not rushed
    nextStep()
    // setTimeout(() => nextStep(), 120);
  };

  return (
    <div>
      {/* Step headline */}
      <div className="mb-10">
        {/* <p
          className="font-sans text-gold-600 mb-3"
          style={{
            fontSize: '0.625rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
          }}
        >
          Step 1 of 5
        </p> */}
        <h2
          className="font-serif text-navy-900 font-light tracking-tight mb-3"
          style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
        >
          What is the occasion?
        </h2>
        <p
          className="font-sans text-ink-soft font-light"
          style={{fontSize: '0.9375rem', lineHeight: 1.7}}
        >
          The occasion shapes the piece. Every gift we build begins here.
        </p>
      </div>

      {/* Occasion grid — 2 cols mobile, 5 cols desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {OCCASIONS.map((occasion, i) => {
          const isSelected = state.occasionId === occasion.id;

          return (
            <button
              key={occasion.id}
              onClick={() => handleSelect(occasion.id)}
              aria-pressed={isSelected}
              className={cn(
                'group relative overflow-hidden rounded-2xl text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500',
                isSelected
                  ? 'ring-2 ring-navy-900 ring-offset-2 shadow-luxury'
                  : 'hover:shadow-luxury hover:-translate-y-0.5',
              )}
              style={{
                aspectRatio: '3/4',
                animation: 'cardEnter 0.6s cubic-bezier(0.16,1,0.3,1) both',
                animationDelay: `${i * 60}ms`,
                transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              {/* Image */}
              <img
                src={OCCASION_IMAGES[occasion.id]}
                alt={occasion.label}
                loading="lazy"
                className={cn(
                  'absolute inset-0 w-full h-full object-cover transition-transform duration-700',
                  !isSelected && 'group-hover:scale-[1.04]',
                )}
                style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
              />

              {/* Gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.2) 50%, rgba(10,22,40,0) 100%)',
                }}
              />

              {/* Selected overlay */}
              {isSelected && (
                <div className="absolute inset-0 bg-gold-500/10" />
              )}

              {/* Check mark — top right on selected */}
              <div
                className={cn(
                  'absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300',
                  isSelected
                    ? 'bg-gold-500 scale-100 opacity-100'
                    : 'bg-transparent scale-75 opacity-0',
                )}
              >
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                  <path
                    d="M1 5L4.5 8.5L11 1.5"
                    stroke="#0A1628"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3
                  className={cn(
                    'font-serif font-light leading-tight mb-1 transition-colors duration-300',
                    isSelected ? 'text-gold-200' : 'text-ivory group-hover:text-gold-200',
                  )}
                  style={{fontSize: 'clamp(0.9rem, 1.5vw, 1.125rem)', lineHeight: 1.2}}
                >
                  {occasion.label}
                </h3>
                <p
                  className="font-sans text-ivory/50 leading-snug"
                  style={{fontSize: '0.725rem', lineHeight: 1.5}}
                >
                  {occasion.description}
                </p>
              </div>

              {/* Gold bottom line on selected */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
                <div
                  className={cn(
                    'h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500',
                    isSelected ? 'translate-x-0' : '-translate-x-full group-hover:translate-x-0',
                  )}
                  style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
                />
              </div>
            </button>
          );
        })}
      </div>

      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}