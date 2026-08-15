/**
 * BUILDER PROGRESS BAR — Bleu Amoure
 * Elegant step indicator. Minimal. Gold active state.
 * Clickable steps to jump back (not forward).
 */

import {cn} from '~/lib/utils';
import {useGiftBuilder} from './GiftBuilderContext';

const STEPS = [
  {n: 1, label: 'Occasion'},
  {n: 2, label: 'Pieces'},
  {n: 3, label: 'Packaging'},
  {n: 4, label: 'Message'},
  {n: 5, label: 'Review'},
];

export function BuilderProgressBar() {
  const {state, goToStep} = useGiftBuilder();

  return (
    <div className="w-full">
      {/* Step row */}
      <div className="flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute left-0 right-0 top-4 h-px bg-pearl z-0" />

        {/* Filled line — grows with progress */}
        <div
          className="absolute left-0 top-4 h-px bg-gold-500 z-0 transition-all duration-500"
          style={{
            width: `${((state.step - 1) / (STEPS.length - 1)) * 100}%`,
            transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
          }}
        />

        {STEPS.map((step) => {
          const isComplete = state.step > step.n;
          const isActive   = state.step === step.n;
          const canClick   = step.n < state.step;

          return (
            <div key={step.n} className="flex flex-col items-center gap-2.5 z-10">
              {/* Circle */}
              <button
                onClick={() => canClick && goToStep(step.n)}
                disabled={!canClick}
                aria-label={`Step ${step.n}: ${step.label}`}
                aria-current={isActive ? 'step' : undefined}
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                  isActive
                    ? 'bg-gold-500 border-gold-500 shadow-gold-sm'
                    : isComplete
                    ? 'bg-navy-900 border-navy-900 cursor-pointer hover:bg-navy-800'
                    : 'bg-ivory border-pearl',
                )}
              >
                {isComplete ? (
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path
                      d="M1 5L4.5 8.5L11 1.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span
                    className={cn(
                      'font-sans font-semibold',
                      isActive ? 'text-navy-900' : 'text-ink-muted',
                    )}
                    style={{fontSize: '0.7rem'}}
                  >
                    {step.n}
                  </span>
                )}
              </button>

              {/* Label */}
              <span
                className={cn(
                  'font-sans hidden sm:block transition-colors duration-300',
                  isActive
                    ? 'text-navy-900 font-medium'
                    : isComplete
                    ? 'text-ink-soft'
                    : 'text-ink-muted',
                )}
                style={{fontSize: '0.7rem', letterSpacing: '0.08em'}}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile: current step label */}
      {/* <div className="sm:hidden text-center mt-4">
        <span
          className="font-sans text-navy-900 font-medium"
          style={{fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
        >
          Step {state.step} of {STEPS.length} — {STEPS[state.step - 1]?.label}
        </span>
      </div> */}
    </div>
  );
}