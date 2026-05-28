/**
 * /gifting/build — Bleu Amoure
 *
 * Production custom gift builder route.
 */

import {Link} from 'react-router';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {cn} from '~/lib/utils';

import {
  GiftBuilderProvider,
  useGiftBuilder,
  BuilderProgressBar,
  BuilderStep1Occasion,
  BuilderStep2Products,
  BuilderStep3Packaging,
  BuilderStep4Message,
  BuilderStep5Review,
} from '~/components/gifting';

function BuilderInner() {
  const {
    state,
    canProceed,
    nextStep,
    prevStep,
  } = useGiftBuilder();

  const STEP_COMPONENTS = [
    BuilderStep1Occasion,
    BuilderStep2Products,
    BuilderStep3Packaging,
    BuilderStep4Message,
    BuilderStep5Review,
  ];

  const StepComponent =
    STEP_COMPONENTS[
      state.step - 1
    ];

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="bg-white border-b border-pearl sticky top-[72px] z-30">
        <div className="container-bleu py-5">
          <div className="flex items-center gap-4 mb-2">
            <Link
              to="/gifting"
              className="flex items-center gap-2 font-sans text-ink-muted hover:text-navy-900 transition-colors group"
              style={{
                fontSize:
                  '0.8rem',
              }}
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-0.5 transition-transform"
              />

              Back to Gifting
            </Link>

            <div className="h-4 w-px bg-pearl" />

            <span
              className="font-sans text-gold-600"
              style={{
                fontSize:
                  '0.625rem',
                letterSpacing:
                  '0.25em',
                textTransform:
                  'uppercase',
              }}
            >
              Build Your Gift
            </span>
          </div>

          <BuilderProgressBar />
        </div>
      </div>

      {/* Step Content */}
      <div className="container-bleu py-6 lg:py-16-">
        <div
          key={state.step}
          style={{
            animation:
              'stepEnter 0.4s cubic-bezier(0.16,1,0.3,1) both',
          }}
        >
          <StepComponent />
        </div>
      </div>

      {/* Navigation */}
      {state.step > 0 &&
        state.step < 5 && (
          <div className="sticky bottom-0 bg-ivory/95 backdrop-blur-sm border-t border-pearl z-20">
            <div className="container-bleu py-3">
              <div className="flex items-center justify-between gap-4">
                {/* Back */}
                {state.step > 1 && <button
                  onClick={
                    prevStep
                  }
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all"
                  style={{
                    fontSize:
                      '0.75rem',
                    letterSpacing:
                      '0.1em',
                    textTransform:
                      'uppercase',
                  }}
                >
                  <ArrowLeft
                    size={14}
                  />
                  Back
                </button>}

                {/* Step info */}
                <div className="text-center hidden sm:block">
                  <p
                    className="font-sans text-ink-muted"
                    style={{
                      fontSize:
                        '0.75rem',
                    }}
                  >
                    {state.step ===
                      2 &&
                      (state
                        .selectedVariantIds
                        .length ===
                      0
                        ? 'Select at least one piece to continue'
                        : `${state.selectedVariantIds.length} piece${state.selectedVariantIds.length > 1 ? 's' : ''} selected`)}

                    {state.step ===
                      3 &&
                      'Choose your packaging to continue'}

                    {state.step ===
                      4 &&
                      'Gift note is optional — you may skip this step'}
                  </p>
                </div>

                {/* Next */}
                <button
                  onClick={
                    nextStep
                  }
                  disabled={
                    !canProceed
                  }
                  className={cn(
                    'flex items-center gap-2 px-8 py-3 rounded-xl font-sans font-semibold transition-all duration-300',
                    canProceed
                      ? 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
                      : 'bg-pearl text-ink-muted cursor-not-allowed',
                  )}
                  style={{
                    fontSize:
                      '0.75rem',
                    letterSpacing:
                      '0.1em',
                    textTransform:
                      'uppercase',
                  }}
                >
                  {state.step ===
                  4
                    ? 'Review Gift'
                    : 'Continue'}

                  <ArrowRight
                    size={14}
                  />
                </button>
              </div>
            </div>
          </div>
        )}

      {/* Review Footer */}
      {state.step ===
        5 && (
        <div className="sticky bottom-0 bg-ivory/95 backdrop-blur-sm border-t border-pearl z-20">
          <div className="container-bleu py-4">
            <button
              onClick={
                prevStep
              }
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all"
              style={{
                fontSize:
                  '0.75rem',
                letterSpacing:
                  '0.1em',
                textTransform:
                  'uppercase',
              }}
            >
              <ArrowLeft
                size={14}
              />
              Edit Gift
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes stepEnter {
          from {
            opacity: 0;
            transform: translateY(10px);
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

export default function GiftingBuild() {
  return (
    // <GiftBuilderProvider>
      <BuilderInner />
    // </GiftBuilderProvider>
  );
}

// import {Link} from 'react-router';
// import {ArrowLeft, ArrowRight} from 'lucide-react';
// import {cn} from '~/lib/utils';
// import {
//   GiftBuilderProvider,
//   useGiftBuilder,
//   BuilderProgressBar,
//   BuilderStep1Occasion,
//   BuilderStep2Products,
//   BuilderStep3Packaging,
//   BuilderStep4Message,
//   BuilderStep5Review,
// } from '~/components/gifting';

// // ── Inner builder (needs to be inside provider) ───────────────────────────────

// function BuilderInner() {
//   const {state, canProceed, nextStep, prevStep} = useGiftBuilder();

//   const STEP_COMPONENTS = [
//     BuilderStep1Occasion,
//     BuilderStep2Products,
//     BuilderStep3Packaging,
//     BuilderStep4Message,
//     BuilderStep5Review,
//   ];

//   const StepComponent = STEP_COMPONENTS[state.step - 1];

//   return (
//     <div className="min-h-screen bg-ivory">

//       {/* ── Builder header ─────────────────────────────────────────── */}
//       <div className="bg-white border-b border-pearl sticky top-[72px] z-30">
//         <div className="container-bleu py-5">
//           <div className="flex items-center gap-4 mb-5">
//             <Link
//               to="/gifting"
//               className="flex items-center gap-2 font-sans text-ink-muted hover:text-navy-900 transition-colors group"
//               style={{fontSize: '0.8rem'}}
//             >
//               <ArrowLeft
//                 size={14}
//                 className="group-hover:-translate-x-0.5 transition-transform"
//               />
//               Back to Gifting
//             </Link>

//             <div className="h-4 w-px bg-pearl" />

//             <span
//               className="font-sans text-gold-600"
//               style={{
//                 fontSize: '0.625rem',
//                 letterSpacing: '0.25em',
//                 textTransform: 'uppercase',
//               }}
//             >
//               Build Your Gift
//             </span>
//           </div>

//           <BuilderProgressBar />
//         </div>
//       </div>

//       {/* ── Step content ───────────────────────────────────────────── */}
//       <div className="container-bleu py-12 lg:py-16">
//         <div
//           key={state.step}
//           style={{animation: 'stepEnter 0.4s cubic-bezier(0.16,1,0.3,1) both'}}
//         >
//           <StepComponent />
//         </div>
//       </div>

//       {/* ── Navigation footer ──────────────────────────────────────── */}
//       {/* Step 1 auto-advances on selection, Step 5 has its own CTA */}
//       {state.step > 1 && state.step < 5 && !state.added && (
//         <div className="sticky bottom-0 bg-ivory/95 backdrop-blur-sm border-t border-pearl">
//           <div className="container-bleu py-4">
//             <div className="flex items-center justify-between gap-4">

//               {/* Back */}
//               <button
//                 onClick={prevStep}
//                 className="flex items-center gap-2 px-6 py-3 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all"
//                 style={{
//                   fontSize: '0.75rem',
//                   letterSpacing: '0.1em',
//                   textTransform: 'uppercase',
//                 }}
//               >
//                 <ArrowLeft size={14} />
//                 Back
//               </button>

//               {/* Step info */}
//               <div className="text-center hidden sm:block">
//                 <p
//                   className="font-sans text-ink-muted"
//                   style={{fontSize: '0.75rem'}}
//                 >
//                   {state.step === 2 && (
//                     state.products.length === 0
//                       ? 'Select at least one piece to continue'
//                       : `${state.products.length} piece${state.products.length > 1 ? 's' : ''} selected`
//                   )}
//                   {state.step === 3 && 'Choose your packaging to continue'}
//                   {state.step === 4 && 'Message is optional — you can skip this step'}
//                 </p>
//               </div>

//               {/* Next */}
//               <button
//                 onClick={nextStep}
//                 disabled={!canProceed}
//                 className={cn(
//                   'flex items-center gap-2 px-8 py-3 rounded-xl font-sans font-semibold transition-all duration-300',
//                   canProceed
//                     ? 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5'
//                     : 'bg-pearl text-ink-muted cursor-not-allowed',
//                 )}
//                 style={{
//                   fontSize: '0.75rem',
//                   letterSpacing: '0.1em',
//                   textTransform: 'uppercase',
//                 }}
//               >
//                 {state.step === 4 ? 'Review Gift' : 'Continue'}
//                 <ArrowRight size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Step 5 back button only */}
//       {state.step === 5 && !state.added && (
//         <div className="sticky bottom-0 bg-ivory/95 backdrop-blur-sm border-t border-pearl">
//           <div className="container-bleu py-4">
//             <button
//               onClick={prevStep}
//               className="flex items-center gap-2 px-6 py-3 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all"
//               style={{
//                 fontSize: '0.75rem',
//                 letterSpacing: '0.1em',
//                 textTransform: 'uppercase',
//               }}
//             >
//               <ArrowLeft size={14} />
//               Edit Gift
//             </button>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @keyframes stepEnter {
//           from { opacity: 0; transform: translateY(10px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </div>
//   );
// }

// // ── Route export (wraps in provider) ─────────────────────────────────────────

// export default function GiftingBuild() {
//   return (
//     <GiftBuilderProvider>
//       <BuilderInner />
//     </GiftBuilderProvider>
//   );
// }