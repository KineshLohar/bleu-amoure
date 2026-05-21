/**
 * STEP 3 — CHOOSE PACKAGING — Bleu Amoure
 *
 * Dynamic Shopify-powered packaging step.
 * Preserves existing premium UI.
 */

import {useEffect} from 'react';
import {useFetcher} from 'react-router';

import {cn, formatPrice} from '~/lib/utils';

import {useGiftBuilder} from './GiftBuilderContext';
import type { GiftPackaging } from '~/lib/gift-builder/packaging/packaging.types';


export function BuilderStep3Packaging() {
  const {
    state,
    setPackaging,
  } = useGiftBuilder();

  const fetcher =
    useFetcher<
      GiftPackaging[]
    >();

  useEffect(() => {
    fetcher.load(
      '/api/gift-builder/packaging',
    );
  }, []);

  const packaging =
    fetcher.data ?? [];

  const loading =
    fetcher.state !==
    'idle';

  return (
    <div>
      {/* Step headline */}
      <div className="mb-4">
        {/* <p
          className="font-sans text-gold-600 mb-3"
          style={{
            fontSize: '0.625rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
          }}
        >
          Step 3 of 5
        </p> */}

        <h2
          className="font-serif text-navy-900 font-light tracking-tight mb-1"
          style={{
            fontSize:
              'clamp(1rem, 3vw, 2rem)',
            lineHeight: 1.1,
          }}
        >
          How should it arrive?
        </h2>

        <p
          className="font-sans text-ink-soft font-light"
          style={{
            fontSize:
              '0.8375rem',
            lineHeight: 1.7,
          }}
        >
          How a gift arrives is part of the gift itself.
          Every box includes a handwritten message card.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="py-20 text-center">
          <p
            className="font-sans text-ink-muted"
            style={{
              fontSize:
                '0.9rem',
            }}
          >
            Loading packaging...
          </p>
        </div>
      )}

      {/* Empty */}
      {!loading &&
        packaging.length ===
          0 && (
          <div className="py-20 text-center">
            <p
              className="font-sans text-ink-muted"
              style={{
                fontSize:
                  '0.9rem',
              }}
            >
              No packaging options available.
            </p>
          </div>
        )}

      {/* Packaging cards */}
      {!loading &&
        packaging.length >
          0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {packaging.map(
              (
                style,
                i,
              ) => {
                const isSelected =
                  state.packagingId ===
                  style.id;

                return (
                  <button
                    key={
                      style.id
                    }
                    onClick={() =>
                      setPackaging(
                        style.id,
                      )
                    }
                    aria-pressed={
                      isSelected
                    }
                    className={cn(
                      'group relative text-left rounded-2xl border-2 overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500',
                      isSelected
                        ? 'border-navy-900 shadow-luxury'
                        : 'border-pearl hover:border-navy-900/30 hover:shadow-luxury',
                    )}
                    style={{
                      animation:
                        'cardEnter 0.6s cubic-bezier(0.16,1,0.3,1) both',
                      animationDelay:
                        `${i * 80}ms`,
                      transitionTimingFunction:
                        'cubic-bezier(0.16,1,0.3,1)',
                    }}
                  >
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={
                          style.image
                            ?.url ??
                          '/images/placeholder.jpg'
                        }
                        alt={
                          style.name
                        }
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        style={{
                          transitionTimingFunction:
                            'cubic-bezier(0.16,1,0.3,1)',
                        }}
                      />

                      {/* Dark overlay */}
                      <div
                        className={cn(
                          'absolute inset-0 transition-opacity duration-300',
                          isSelected
                            ? 'bg-navy-900/20'
                            : 'bg-navy-900/5',
                        )}
                      />

                      {/* Featured badge */}
                      {style.featured && (
                        <div className="absolute top-3 left-3">
                          <span
                            className="inline-block px-3 py-1.5 rounded-full bg-gold-500 font-sans text-navy-900 font-semibold"
                            style={{
                              fontSize:
                                '0.6rem',
                              letterSpacing:
                                '0.12em',
                              textTransform:
                                'uppercase',
                            }}
                          >
                            Most Chosen
                          </span>
                        </div>
                      )}

                      {/* Check */}
                      <div
                        className={cn(
                          'absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
                          isSelected
                            ? 'bg-gold-500 scale-100 opacity-100'
                            : 'bg-white/70 scale-75 opacity-0 group-hover:scale-90 group-hover:opacity-50',
                        )}
                      >
                        <svg
                          width="12"
                          height="10"
                          viewBox="0 0 12 10"
                          fill="none"
                        >
                          <path
                            d="M1 5L4.5 8.5L11 1.5"
                            stroke={
                              isSelected
                                ? '#0A1628'
                                : '#4A4A4A'
                            }
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      {/* Name + price */}
                      <div className="flex items-start justify-between mb-3">
                        <h3
                          className="font-serif font-light leading-tight text-navy-900"
                          style={{
                            fontSize:
                              '1.25rem',
                          }}
                        >
                          {
                            style.name
                          }
                        </h3>

                        <span
                          className={cn(
                            'font-sans font-semibold flex-shrink-0 ml-2',
                            style.price >
                              0
                              ? 'text-gold-700'
                              : 'text-ink-muted',
                          )}
                          style={{
                            fontSize:
                              '0.875rem',
                          }}
                        >
                          {style.price >
                          0
                            ? `+${formatPrice(
                                style.price,
                              )}`
                            : 'Included'}
                        </span>
                      </div>

                      {/* Description */}
                      <p
                        className="font-sans text-ink-soft mb-3"
                        style={{
                          fontSize:
                            '0.8125rem',
                          lineHeight:
                            1.55,
                        }}
                      >
                        {
                          style.description
                        }
                      </p>

                      {/* Material */}
                      {style.material && (
                        <p
                          className={cn(
                            'font-sans leading-relaxed transition-colors duration-300',
                            isSelected
                              ? 'text-gold-700'
                              : 'text-ink-muted',
                          )}
                          style={{
                            fontSize:
                              '0.75rem',
                            lineHeight:
                              1.6,
                          }}
                        >
                          {
                            style.material
                          }
                        </p>
                      )}
                    </div>

                    {/* Selected indicator */}
                    <div
                      className={cn(
                        'absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-300',
                        isSelected
                          ? 'opacity-100'
                          : 'opacity-0',
                      )}
                      style={{
                        background:
                          'linear-gradient(to right, transparent, #C9A84C, transparent)',
                      }}
                    />
                  </button>
                );
              },
            )}
          </div>
        )}

      {/* Common Includes */}
      <div className="mt-10 p-6 rounded-2xl bg-ivory-dark border border-pearl">
        <p
          className="font-sans font-medium text-navy-900 mb-4"
          style={{
            fontSize:
              '0.7rem',
            letterSpacing:
              '0.16em',
            textTransform:
              'uppercase',
          }}
        >
          Every Box Includes
        </p>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
          {[
            'Velvet pouch for each piece',
            'Handwritten message card',
            'Care instructions card',
            'Bleu Amoure tissue wrap',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >
              <div className="w-4 h-4 rounded-full bg-gold-500/15 border border-gold-500/35 flex items-center justify-center flex-shrink-0">
                <svg
                  width="8"
                  height="7"
                  viewBox="0 0 8 7"
                  fill="none"
                >
                  <path
                    d="M1 3.5L3 5.5L7 1"
                    stroke="#A67C1A"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <span
                className="font-sans text-ink-soft"
                style={{
                  fontSize:
                    '0.8125rem',
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}


// /**
//  * STEP 3 — CHOOSE PACKAGING — Bleu Amoure
//  *
//  * Three box styles as large visual cards.
//  * Classic (free), Premium (+₹299), Royal Velvet (+₹599).
//  * Selected state: navy ring + gold check + material details expand.
//  */

// import {cn} from '~/lib/utils';
// import {BOX_STYLES, formatPrice} from '~/data/gift-data';
// import {useGiftBuilder} from './GiftBuilderContext';

// export function BuilderStep3Packaging() {
//   const {state, setBoxStyle} = useGiftBuilder();

//   return (
//     <div>
//       {/* Step headline */}
//       <div className="mb-10">
//         <p
//           className="font-sans text-gold-600 mb-3"
//           style={{
//             fontSize: '0.625rem',
//             letterSpacing: '0.25em',
//             textTransform: 'uppercase',
//           }}
//         >
//           Step 3 of 5
//         </p>
//         <h2
//           className="font-serif text-navy-900 font-light tracking-tight mb-3"
//           style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
//         >
//           How should it arrive?
//         </h2>
//         <p
//           className="font-sans text-ink-soft font-light"
//           style={{fontSize: '0.9375rem', lineHeight: 1.7}}
//         >
//           How a gift arrives is part of the gift itself.
//           Every box includes a handwritten message card.
//         </p>
//       </div>

//       {/* Box style cards — stacked mobile, 3-col desktop */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//         {BOX_STYLES.map((style, i) => {
//           const isSelected = state.boxStyleId === style.id;

//           return (
//             <button
//               key={style.id}
//               onClick={() => setBoxStyle(style.id)}
//               aria-pressed={isSelected}
//               className={cn(
//                 'group relative text-left rounded-2xl border-2 overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500',
//                 isSelected
//                   ? 'border-navy-900 shadow-luxury'
//                   : 'border-pearl hover:border-navy-900/30 hover:shadow-luxury',
//               )}
//               style={{
//                 animation: 'cardEnter 0.6s cubic-bezier(0.16,1,0.3,1) both',
//                 animationDelay: `${i * 80}ms`,
//                 transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
//               }}
//             >
//               {/* Image */}
//               <div className="relative aspect-square overflow-hidden">
//                 <img
//                   src={style.image}
//                   alt={style.name}
//                   loading="lazy"
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
//                   style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
//                 />

//                 {/* Dark overlay */}
//                 <div
//                   className={cn(
//                     'absolute inset-0 transition-opacity duration-300',
//                     isSelected ? 'bg-navy-900/20' : 'bg-navy-900/5',
//                   )}
//                 />

//                 {/* "Most Popular" badge */}
//                 {style.featured && (
//                   <div className="absolute top-3 left-3">
//                     <span
//                       className="inline-block px-3 py-1.5 rounded-full bg-gold-500 font-sans text-navy-900 font-semibold"
//                       style={{
//                         fontSize: '0.6rem',
//                         letterSpacing: '0.12em',
//                         textTransform: 'uppercase',
//                       }}
//                     >
//                       Most Chosen
//                     </span>
//                   </div>
//                 )}

//                 {/* Check — top right */}
//                 <div
//                   className={cn(
//                     'absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
//                     isSelected
//                       ? 'bg-gold-500 scale-100 opacity-100'
//                       : 'bg-white/70 scale-75 opacity-0 group-hover:scale-90 group-hover:opacity-50',
//                   )}
//                 >
//                   <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
//                     <path
//                       d="M1 5L4.5 8.5L11 1.5"
//                       stroke={isSelected ? '#0A1628' : '#4A4A4A'}
//                       strokeWidth="1.5"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="p-5">
//                 {/* Name + price */}
//                 <div className="flex items-start justify-between mb-3">
//                   <h3
//                     className={cn(
//                       'font-serif font-light leading-tight transition-colors duration-300',
//                       isSelected ? 'text-navy-900' : 'text-navy-900',
//                     )}
//                     style={{fontSize: '1.25rem'}}
//                   >
//                     {style.name}
//                   </h3>
//                   <span
//                     className={cn(
//                       'font-sans font-semibold flex-shrink-0 ml-2',
//                       parseFloat(style.price) > 0
//                         ? 'text-gold-700'
//                         : 'text-ink-muted',
//                     )}
//                     style={{fontSize: '0.875rem'}}
//                   >
//                     {parseFloat(style.price) > 0
//                       ? `+${formatPrice(style.price)}`
//                       : 'Included'}
//                   </span>
//                 </div>

//                 {/* Description */}
//                 <p
//                   className="font-sans text-ink-soft mb-3"
//                   style={{fontSize: '0.8125rem', lineHeight: 1.55}}
//                 >
//                   {style.description}
//                 </p>

//                 {/* Material detail — always visible */}
//                 <p
//                   className={cn(
//                     'font-sans leading-relaxed transition-colors duration-300',
//                     isSelected ? 'text-gold-700' : 'text-ink-muted',
//                   )}
//                   style={{fontSize: '0.75rem', lineHeight: 1.6}}
//                 >
//                   {style.material}
//                 </p>
//               </div>

//               {/* Selected indicator bar */}
//               <div
//                 className={cn(
//                   'absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-300',
//                   isSelected ? 'opacity-100' : 'opacity-0',
//                 )}
//                 style={{
//                   background:
//                     'linear-gradient(to right, transparent, #C9A84C, transparent)',
//                 }}
//               />
//             </button>
//           );
//         })}
//       </div>

//       {/* What every box includes */}
//       <div className="mt-10 p-6 rounded-2xl bg-ivory-dark border border-pearl">
//         <p
//           className="font-sans font-medium text-navy-900 mb-4"
//           style={{
//             fontSize: '0.7rem',
//             letterSpacing: '0.16em',
//             textTransform: 'uppercase',
//           }}
//         >
//           Every Box Includes
//         </p>
//         <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
//           {[
//             'Velvet pouch for each piece',
//             'Handwritten message card',
//             'Care instructions card',
//             'Bleu Amoure tissue wrap',
//           ].map((item) => (
//             <div key={item} className="flex items-center gap-3">
//               <div className="w-4 h-4 rounded-full bg-gold-500/15 border border-gold-500/35 flex items-center justify-center flex-shrink-0">
//                 <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
//                   <path
//                     d="M1 3.5L3 5.5L7 1"
//                     stroke="#A67C1A"
//                     strokeWidth="1.2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//               </div>
//               <span
//                 className="font-sans text-ink-soft"
//                 style={{fontSize: '0.8125rem'}}
//               >
//                 {item}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       <style>{`
//         @keyframes cardEnter {
//           from { opacity: 0; transform: translateY(12px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </div>
//   );
// }