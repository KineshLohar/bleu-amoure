"use client";

import {
  ArrowRight,
} from "lucide-react";

import { useGiftBuilder } from "./GiftBuilderProvider";

const OCCASIONS = [
  {
    id: "birthday",
    label: "Birthday",
    description:
      "For another beautiful year.",
  },
  {
    id: "anniversary",
    label: "Anniversary",
    description:
      "For a love worth celebrating.",
  },
  {
    id: "wedding",
    label: "Wedding",
    description:
      "For the beginning of something lasting.",
  },
  {
    id: "thank-you",
    label: "Thank You",
    description:
      "For words that deserve more.",
  },
  {
    id: "just-because",
    label: "Just Because",
    description:
      "Because the best gifts need no reason.",
  },
];

export function GiftBuilderStep1() {
  const {
    state,
    setOccasion,
    nextStep,
  } = useGiftBuilder();

  return (
    <section>
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 font-sans text-[.62rem] uppercase tracking-[.3em] text-gold-600">
          Step One
        </p>

        <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.08] tracking-tight text-navy-900">
          What are you
          <br />
          <em className="not-italic text-gold-600">
            celebrating?
          </em>
        </h1>

        <p className="mt-5 max-w-xl font-sans text-[.9rem] font-light leading-[1.8] text-ink-muted">
          Start with the moment. We’ll
          help you build something
          personal around it.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OCCASIONS.map(
          (occasion) => {
            const selected =
              state.occasionId ===
              occasion.id;

            return (
              <button
                key={occasion.id}
                type="button"
                onClick={() =>
                  setOccasion(
                    occasion.id,
                  )
                }
                className={[
                  "min-h-[150px] border p-6 text-left transition-all duration-300",
                  selected
                    ? "border-gold-500 bg-navy-900 text-white"
                    : "border-pearl bg-white hover:border-gold-400/50",
                ].join(" ")}
              >
                <div
                  className={[
                    "mb-5 h-px w-8",
                    selected
                      ? "bg-gold-400"
                      : "bg-gold-500/40",
                  ].join(" ")}
                />

                <h2
                  className={[
                    "font-serif text-[1.35rem] font-light",
                    selected
                      ? "text-white"
                      : "text-navy-900",
                  ].join(" ")}
                >
                  {occasion.label}
                </h2>

                <p
                  className={[
                    "mt-2 font-sans text-[.76rem] leading-[1.6]",
                    selected
                      ? "text-white/55"
                      : "text-ink-muted",
                  ].join(" ")}
                >
                  {
                    occasion.description
                  }
                </p>
              </button>
            );
          },
        )}
      </div>

      <div className="mt-10 flex justify-end">
        <button
          type="button"
          disabled={
            !state.occasionId
          }
          onClick={nextStep}
          className="group flex items-center gap-4 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span className="font-sans text-[.68rem] uppercase tracking-[.2em] text-navy-900">
            Choose the jewelry
          </span>

          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-gold-300 transition-transform group-hover:translate-x-1">
            <ArrowRight size={15} />
          </span>
        </button>
      </div>
    </section>
  );
}