"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  GiftBuilderProvider,
  useGiftBuilder,
} from "./GiftBuilderProvider";

import { GiftBuilderProgress } from "./GiftBuilderProgress";
import { GiftBuilderStep1 } from "./GiftBuilderStep1";
import { GiftBuilderStep2 } from "./GiftBuilderStep2";
import { GiftBuilderStep3 } from "./GiftBuilderStep3";
import { GiftBuilderStep4 } from "./GiftBuilderStep4";
import { GiftBuilderStep5 } from "./GiftBuilderStep5";

function BuilderContent() {
  const {
    state,
    nextStep,
    previousStep,
  } = useGiftBuilder();

  return (
    <main className="min-h-screen bg-ivory">
      {/* Builder header */}
      <div className="sticky top-0 z-30 border-b border-pearl bg-white">
        <div className="container-bleu px-5 py-5 lg:px-8">
          <div className="mb-2 flex items-center gap-4">
            <button
              type="button"
              onClick={previousStep}
              disabled={state.step === 1}
              className="group flex items-center gap-2 font-sans text-[.68rem] text-ink-muted transition-colors hover:text-navy-900 disabled:pointer-events-none disabled:opacity-0"
            >
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              Back
            </button>

            <div className="h-4 w-px bg-pearl" />

            <span className="font-sans text-[.6rem] uppercase tracking-[.25em] text-gold-600">
              Build Your Gift
            </span>
          </div>

          <GiftBuilderProgress
          />
        </div>
      </div>

      {/* Step content */}
      <div className="container-bleu px-5 py-8 lg:px-8 lg:py-14">
        <div
          key={state.step}
          className="animate-[stepEnter_.4s_cubic-bezier(.16,1,.3,1)_both]"
        >
          {state.step === 1 && <GiftBuilderStep1 />}
          {state.step === 2 && <GiftBuilderStep2 />}
          {state.step === 3 && <GiftBuilderStep3 />}
          {state.step === 4 && <GiftBuilderStep4 />}
          {state.step === 5 && <GiftBuilderStep5 />}
        </div>
      </div>

      {/* Navigation */}
      {state.step > 0 && state.step < 5 && (
        <div className="sticky bottom-0 z-20 border-t border-pearl bg-ivory/95 backdrop-blur-sm">
          <div className="container-bleu px-5 py-3 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              {state.step > 1 ? (
                <button
                  type="button"
                  onClick={previousStep}
                  className="flex items-center gap-2 rounded-xl border border-pearl px-5 py-3 font-sans text-[.7rem] uppercase tracking-[.1em] text-ink-soft transition-all hover:border-navy-900/30 hover:text-navy-900"
                >
                  <ArrowLeft size={14} />
                  Back
                </button>
              ) : (
                <div />
              )}

              <div className="hidden text-center sm:block">
                <p className="font-sans text-[.7rem] text-ink-muted">
                  {state.step === 2 &&
                    (state.selectedVariantIds.length === 0
                      ? "Select at least one piece to continue"
                      : `${state.selectedVariantIds.length} piece${
                          state.selectedVariantIds.length > 1
                            ? "s"
                            : ""
                        } selected`)}

                  {state.step === 3 &&
                    "Choose your packaging to continue"}

                  {state.step === 4 &&
                    "Gift note is optional — you may skip this step"}
                </p>
              </div>

              <button
                type="button"
                onClick={nextStep}
                disabled={
                  (state.step === 2 &&
                    state.selectedVariantIds.length === 0) ||
                  (state.step === 3 &&
                    !state.packagingVariantId)
                }
                className="group flex items-center gap-2 rounded-xl bg-navy-900 px-7 py-3 font-sans text-[.7rem] font-semibold uppercase tracking-[.1em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-pearl disabled:text-ink-muted"
              >
                {state.step === 4 ? "Review Gift" : "Continue"}

                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {state.step === 5 && (
        <div className="sticky bottom-0 z-20 border-t border-pearl bg-ivory/95 backdrop-blur-sm">
          <div className="container-bleu px-5 py-4 lg:px-8">
            <button
              type="button"
              onClick={previousStep}
              className="flex items-center gap-2 rounded-xl border border-pearl px-6 py-3 font-sans text-[.7rem] uppercase tracking-[.1em] text-ink-soft transition-all hover:border-navy-900/30 hover:text-navy-900"
            >
              <ArrowLeft size={14} />
              Edit Gift
            </button>
          </div>
        </div>
      )}

      <style jsx global>{`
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
    </main>
  );
}

export function GiftBuilder() {
  return (
    <GiftBuilderProvider>
      <BuilderContent />
    </GiftBuilderProvider>
  );
}