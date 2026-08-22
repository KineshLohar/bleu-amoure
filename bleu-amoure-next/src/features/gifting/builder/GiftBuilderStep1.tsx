"use client";

import {
  Check,
} from "lucide-react";

import {
  useGiftBuilder,
} from "./GiftBuilderProvider";
import Image from "next/image";

const OCCASIONS = [
  {
    id: "birthday",
    label: "Birthday",
    description: "For another beautiful year.",
    image:
      "/images/gifting/occasions/birthday.jpg",
  },
  {
    id: "anniversary",
    label: "Anniversary",
    description: "For a love worth celebrating.",
    image:
      "/images/gifting/occasions/anniversary.jpg",
  },
  {
    id: "wedding",
    label: "Wedding",
    description: "For the beginning of something lasting.",
    image:
      "/images/gifting/occasions/wedding.jpg",
  },
  {
    id: "thank-you",
    label: "Thank You",
    description: "For words that deserve more.",
    image:
      "/images/gifting/occasions/thank-you.jpg",
  },
  {
    id: "just-because",
    label: "Just Because",
    description: "Because the best gifts need no reason.",
    image:
      "/images/gifting/occasions/just-because.jpg",
  },
];

export function GiftBuilderStep1() {
  const {
    state,
    setOccasion,
    nextStep,
  } = useGiftBuilder();

  function handleSelect(id: string) {
    setOccasion(id);
    nextStep();
  }

  return (
    <section>
      <div className="mb-10">
        <h1 className="mb-3 font-serif text-[clamp(1.8rem,4vw,2.75rem)] font-light leading-[1.08] tracking-tight text-navy-900">
          What is the occasion?
        </h1>

        <p className="max-w-xl font-sans text-[.9rem] font-light leading-[1.7] text-ink-soft">
          The occasion shapes the piece.
          Every gift we build begins here.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {OCCASIONS.map((occasion, index) => {
          const selected =
            state.occasionId === occasion.id;

          return (
            <button
              key={occasion.id}
              type="button"
              onClick={() =>
                handleSelect(occasion.id)
              }
              className={[
                "group relative aspect-[3/4] overflow-hidden rounded-2xl text-left transition-all duration-300",
                selected
                  ? "ring-2 ring-navy-900 ring-offset-2 shadow-[0_12px_35px_rgba(10,22,40,.12)]"
                  : "hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(10,22,40,.1)]",
              ].join(" ")}
              style={{
                animation:
                  "cardEnter .6s cubic-bezier(.16,1,.3,1) both",
                animationDelay: `${index * 60}ms`,
              }}
            >
              <Image
                src={occasion.image}
                alt={occasion.label}
                fill
                className={[
                  "absolute inset-0 h-full w-full object-cover transition-transform duration-700",
                  !selected &&
                    "group-hover:scale-[1.04]",
                ].join(" ")}
              />

              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,22,40,.94)_0%,rgba(10,22,40,.22)_52%,rgba(10,22,40,0)_100%)]" />

              {selected && (
                <div className="absolute inset-0 bg-gold-500/10" />
              )}

              <div
                className={[
                  "absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300",
                  selected
                    ? "scale-100 bg-gold-500 opacity-100"
                    : "scale-75 bg-transparent opacity-0",
                ].join(" ")}
              >
                <Check
                  size={12}
                  className="text-navy-900"
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h2
                  className={[
                    "mb-1 font-serif text-[clamp(.9rem,1.5vw,1.1rem)] font-light leading-tight",
                    selected
                      ? "text-gold-200"
                      : "text-ivory group-hover:text-gold-200",
                  ].join(" ")}
                >
                  {occasion.label}
                </h2>

                <p className="font-sans text-[.7rem] leading-[1.5] text-ivory/50">
                  {occasion.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-[2px]">
                <div
                  className={[
                    "h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500",
                    selected
                      ? "translate-x-0"
                      : "-translate-x-full group-hover:translate-x-0",
                  ].join(" ")}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}