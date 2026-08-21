"use client";

import {
  GiftBuilderProvider,
  useGiftBuilder,
} from "./GiftBuilderProvider";

import {
  GiftBuilderProgress,
} from "./GiftBuilderProgress";

import {
  GiftBuilderStep1,
} from "./GiftBuilderStep1";

import {
  GiftBuilderStep2,
} from "./GiftBuilderStep2";

import {
  GiftBuilderStep3,
} from "./GiftBuilderStep3";

import {
  GiftBuilderStep4,
} from "./GiftBuilderStep4";

import {
  GiftBuilderStep5,
} from "./GiftBuilderStep5";

function BuilderContent() {
  const {
    state,
    setStep,
  } = useGiftBuilder();

  return (
    <main className="min-h-screen bg-ivory">
      <section className="border-b border-pearl bg-navy-900">
        <div className="container-bleu px-5 py-10 lg:px-8 lg:py-14">
          <div className="max-w-3xl">
            <p className="mb-3 font-sans text-[.6rem] uppercase tracking-[.3em] text-gold-400">
              Bleu Amoure
            </p>

            <h1 className="font-serif text-[clamp(2rem,5vw,3rem)] font-light tracking-tight text-white">
              Build your gift
            </h1>

            <p className="mt-3 max-w-xl font-sans text-[.82rem] leading-[1.7] text-white/50">
              A gift chosen by you,
              made personal for someone
              special.
            </p>
          </div>
        </div>
      </section>

      <section className="container-bleu px-5 py-8 lg:px-8 lg:py-12">
        <GiftBuilderProgress
          step={state.step}
          onStepClick={setStep}
        />

        <div className="mx-auto max-w-6xl">
          {state.step === 1 && (
            <GiftBuilderStep1 />
          )}

          {state.step === 2 && (
            <GiftBuilderStep2 />
          )}

          {state.step === 3 && (
            <GiftBuilderStep3 />
          )}

          {state.step === 4 && (
            <GiftBuilderStep4 />
          )}

          {state.step === 5 && (
            <GiftBuilderStep5 />
          )}
        </div>
      </section>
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