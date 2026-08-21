"use client";

import type {
  GiftBuilderStep,
} from "./builder.types";

const STEPS = [
  "Occasion",
  "Jewelry",
  "Packaging",
  "Message",
  "Review",
];

export function GiftBuilderProgress({
  step,
  onStepClick,
}: {
  step: GiftBuilderStep;
  onStepClick: (
    step: GiftBuilderStep,
  ) => void;
}) {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between gap-2">
        {STEPS.map(
          (label, index) => {
            const itemStep =
              (index + 1) as GiftBuilderStep;

            const completed =
              itemStep < step;

            const active =
              itemStep === step;

            return (
              <div
                key={label}
                className="flex flex-1 items-center"
              >
                <button
                  type="button"
                  disabled={
                    itemStep > step
                  }
                  onClick={() =>
                    onStepClick(
                      itemStep,
                    )
                  }
                  className="flex items-center gap-2 disabled:cursor-default"
                >
                  <span
                    className={[
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[.65rem] transition-all",
                      active
                        ? "border-gold-500 bg-navy-900 text-gold-300"
                        : completed
                          ? "border-gold-500 bg-gold-500 text-white"
                          : "border-pearl text-ink-muted",
                    ].join(" ")}
                  >
                    {index + 1}
                  </span>

                  <span
                    className={[
                      "hidden font-sans text-[.6rem] uppercase tracking-[.18em] sm:block",
                      active
                        ? "text-navy-900"
                        : "text-ink-muted",
                    ].join(" ")}
                  >
                    {label}
                  </span>
                </button>

                {index <
                  STEPS.length -
                    1 && (
                  <div
                    className={[
                      "mx-2 h-px flex-1",
                      itemStep < step
                        ? "bg-gold-500/50"
                        : "bg-pearl",
                    ].join(" ")}
                  />
                )}
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}