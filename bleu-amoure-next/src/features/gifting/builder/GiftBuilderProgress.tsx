"use client";

import { Check } from "lucide-react";

import {
  useGiftBuilder,
} from "./GiftBuilderProvider";

import type {
  GiftBuilderStep,
} from "./builder.types";

const STEPS = [
  { n: 1, label: "Occasion" },
  { n: 2, label: "Pieces" },
  { n: 3, label: "Packaging" },
  { n: 4, label: "Message" },
  { n: 5, label: "Review" },
];

export function GiftBuilderProgress() {
  const {
    state,
    setStep,
  } = useGiftBuilder();

  return (
    <div className="w-full">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-0 right-0 top-4 h-px bg-pearl" />

        <div
          className="absolute left-0 top-4 h-px bg-gold-500 transition-all duration-500"
          style={{
            width: `${
              ((state.step - 1) /
                (STEPS.length - 1)) *
              100
            }%`,
            transitionTimingFunction:
              "cubic-bezier(.16,1,.3,1)",
          }}
        />

        {STEPS.map((step) => {
          const active =
            state.step === step.n;

          const complete =
            state.step > step.n;

          const clickable =
            step.n < state.step;

          return (
            <div
              key={step.n}
              className="z-10 flex flex-col items-center gap-2.5"
            >
              <button
                type="button"
                disabled={!clickable}
                onClick={() =>
                  clickable &&
                  setStep(
                    step.n as GiftBuilderStep,
                  )
                }
                className={[
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300",
                  active
                    ? "border-gold-500 bg-gold-500 shadow-[0_4px_15px_rgba(201,168,76,.25)]"
                    : complete
                      ? "border-navy-900 bg-navy-900"
                      : "border-pearl bg-ivory",
                  clickable
                    ? "cursor-pointer"
                    : "cursor-default",
                ].join(" ")}
              >
                {complete ? (
                  <Check
                    size={12}
                    className="text-white"
                  />
                ) : (
                  <span
                    className={[
                      "font-sans text-[.65rem] font-semibold",
                      active
                        ? "text-navy-900"
                        : "text-ink-muted",
                    ].join(" ")}
                  >
                    {step.n}
                  </span>
                )}
              </button>

              <span
                className={[
                  "hidden font-sans text-[.65rem] tracking-[.08em] sm:block",
                  active
                    ? "font-medium text-navy-900"
                    : complete
                      ? "text-ink-soft"
                      : "text-ink-muted",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}