"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import type { GiftBox } from "../gift.types";
import { CuratedGiftCard } from "./CuratedGiftCard";
import { CuratedGiftDrawer } from "./CuratedGiftDrawer";

const OCCASIONS = [
  {
    id: "birthday",
    label: "Birthday",
  },
  {
    id: "anniversary",
    label: "Anniversary",
  },
  {
    id: "wedding",
    label: "Wedding",
  },
  {
    id: "thank-you",
    label: "Thank You",
  },
  {
    id: "just-because",
    label: "Just Because",
  },
];

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-4 flex items-center gap-4">
      <div
        className={[
          "h-px w-10",
          light
            ? "bg-gold-400/40"
            : "bg-gold-500/50",
        ].join(" ")}
      />

      <span
        className={[
          "font-sans text-[0.6rem] uppercase tracking-[0.3em]",
          light
            ? "text-gold-400/60"
            : "text-gold-600",
        ].join(" ")}
      >
        {children}
      </span>
    </div>
  );
}

export function CuratedGiftsPage({
  gifts,
}: {
  gifts: GiftBox[];
}) {
  const [selectedGift, setSelectedGift] =
    useState<GiftBox | null>(null);

  const [activeOccasion, setActiveOccasion] =
    useState("all");

  const filteredGifts =
    activeOccasion === "all"
      ? gifts.filter((gift) => gift.featured)
      : gifts.filter((gift) => {
          if (!gift.featured) {
            return false;
          }

          return (
            gift.occasion
              ?.toLowerCase()
              .trim()
              .replace(/\s+/g, "-") ===
            activeOccasion
          );
        });

  return (
    <>
      <main className="min-h-screen bg-ivory">
        <section
          className="relative flex items-end overflow-hidden"
          style={{
            height:
              "clamp(540px, 70vh, 860px)",
          }}
        >
          <img
            src="/images/gifting/gifting-hero.jpg"
            alt="Gifting at Bleu Amoure"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover animate-[heroZoom_10s_cubic-bezier(.16,1,.3,1)_both]"
          />

          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,22,40,.97)_0%,rgba(10,22,40,.5)_45%,rgba(10,22,40,.1)_100%)]" />

          <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,rgba(10,22,40,.35)_0%,transparent_45%)]" />

          <div className="container-bleu relative z-10 pb-16 lg:pb-28">
            <div className="max-w-3xl animate-[heroEnter_1s_cubic-bezier(.16,1,.3,1)_.1s_both]">
              <h1 className="mb-7 font-serif text-[clamp(2.3rem,6vw,3.5rem)] font-light leading-[1.08] tracking-tight text-ivory">
                A gift of jewelry
                <br />
                is a gift of{" "}
                <em className="not-italic text-gold-300">
                  memory.
                </em>
              </h1>

              <p className="mb-8 max-w-[42ch] font-sans text-[clamp(.9rem,1.5vw,1.0625rem)] font-light leading-[1.8] text-ivory/60">
                Long after the occasion has
                passed, the piece remains. That is
                the weight — and the privilege — of
                giving jewelry.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#curated"
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-white/5 transition-all duration-300 group-hover:border-gold-400/60 group-hover:bg-gold-500/10">
                    <ArrowRight
                      size={14}
                      className="text-ivory/70 transition-colors group-hover:text-gold-300"
                    />
                  </span>

                  <span className="font-sans text-[.775rem] uppercase tracking-[.12em] text-ivory/75 transition-colors duration-300 group-hover:text-gold-300">
                    Browse Gift Boxes
                  </span>
                </Link>

                <span className="hidden self-center text-ivory/30 sm:block">
                  or
                </span>

                <Link
                  href="/gifting/build"
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 bg-gold-500/10 transition-all duration-300 group-hover:border-gold-400/80 group-hover:bg-gold-500/20">
                    <Sparkles
                      size={14}
                      className="text-gold-400"
                    />
                  </span>

                  <span className="font-sans text-[.775rem] uppercase tracking-[.12em] text-gold-300/90">
                    Build Your Own
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        </section>

        <section className="bg-white">
          <div className="container-bleu py-14 lg:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-4 flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500/40" />

                <span className="font-serif text-gold-600">
                  ✦
                </span>

                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500/40" />
              </div>

              <blockquote className="font-serif text-[clamp(1.125rem,2.2vw,1.2rem)] font-light italic leading-[1.55] text-navy-900/65">
                “We gift things we want to say but
                cannot quite find the words for.
                Jewelry says it without speaking —
                and says it again, every time it is
                worn.”
              </blockquote>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-pearl to-transparent" />
        </section>

        <section
          id="curated"
          className="bg-ivory py-16 lg:py-24"
        >
          <div className="container-bleu">
            <div className="mb-8">
              <div className="flex flex-col gap-6">
                <div>
                  <SectionLabel>
                    Curated Gift Boxes
                  </SectionLabel>

                  <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light leading-[1.08] tracking-tight text-navy-900">
                    Chosen by us.
                    <br />
                    <em className="not-italic text-gold-600">
                      Perfect as they are.
                    </em>
                  </h2>
                </div>
              </div>
            </div>

            <div className="mb-10 overflow-x-auto scrollbar-hide">
              <div className="flex min-w-max gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setActiveOccasion("all")
                  }
                  className={[
                    "rounded-full px-5 py-2.5 font-sans text-[.8125rem] transition-all duration-300",
                    activeOccasion === "all"
                      ? "bg-navy-900 text-white"
                      : "text-ink-muted hover:text-navy-900",
                  ].join(" ")}
                >
                  All Occasions
                </button>

                {OCCASIONS.map(
                  (occasion) => {
                    const active =
                      activeOccasion ===
                      occasion.id;

                    return (
                      <button
                        key={occasion.id}
                        type="button"
                        onClick={() =>
                          setActiveOccasion(
                            occasion.id,
                          )
                        }
                        className={[
                          "rounded-full px-5 py-2.5 font-sans text-[.8125rem] transition-all duration-300",
                          active
                            ? "bg-navy-900 text-white"
                            : "text-ink-muted hover:text-navy-900",
                        ].join(" ")}
                      >
                        {occasion.label}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            {filteredGifts.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGifts.map(
                  (gift, index) => (
                    <CuratedGiftCard
                      key={gift.id}
                      gift={gift}
                      index={index}
                      onView={
                        setSelectedGift
                      }
                    />
                  ),
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-pearl bg-ivory-dark opacity-50">
                  <span className="font-serif text-xl text-navy-900">
                    ✦
                  </span>
                </div>

                <p className="font-serif text-[1.375rem] font-light italic text-navy-900/50">
                  No gift boxes for this
                  occasion yet.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setActiveOccasion("all")
                  }
                  className="mt-5 border-b border-gold-500/40 pb-px font-sans text-[.75rem] uppercase tracking-[.12em] text-gold-700 transition-colors hover:text-gold-600"
                >
                  View All Boxes
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy-950 py-16 lg:py-28">
          <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,168,76,.07),transparent_70%)]" />

          <div className="absolute right-0 top-0 bottom-0 hidden w-2/5 overflow-hidden lg:block">
            <img
              src="/images/gifting/build-gift.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover opacity-45"
            />

            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a1628_0%,rgba(10,22,40,.4)_60%,transparent_100%)]" />
          </div>

          <div className="container-bleu relative z-10">
            <div className="max-w-2xl">
              <SectionLabel light>
                Custom Gift Builder
              </SectionLabel>

              <h2 className="mb-4 font-serif text-[clamp(2rem,4vw,3rem)] font-light leading-none tracking-tight text-ivory">
                Or build the gift
                <br />
                <em className="not-italic text-gold-300">
                  yourself.
                </em>
              </h2>

              <p className="mb-8 max-w-[44ch] font-sans text-[clamp(.9375rem,1.5vw,1.0625rem)] font-light leading-[1.65] text-ivory/45">
                Choose the pieces, the packaging,
                and the words. We build it into a
                single gift. Five minutes. Nothing
                rushed.
              </p>

              <div className="mb-12">
                {[
                  "Choose the occasion",
                  "Select your jewelry pieces",
                  "Choose the packaging style",
                  "Write a message (optional)",
                  "Review and add to cart",
                ].map(
                  (step, index, array) => (
                    <div
                      key={step}
                      className={[
                        "group flex items-center gap-5 py-3.5",
                        index <
                        array.length - 1
                          ? "border-b border-white/5"
                          : "",
                      ].join(" ")}
                    >
                      <span className="w-8 shrink-0 font-sans text-[.85rem] font-semibold tracking-[.12em] text-gold-500/50">
                        {String(
                          index + 1,
                        ).padStart(2, "0")}
                      </span>

                      <div className="h-px flex-1 bg-white/10 transition-colors group-hover:bg-gold-500/20" />

                      <span className="shrink-0 font-sans text-[.9125rem] text-ivory/70">
                        {step}
                      </span>

                      <ChevronRight
                        size={13}
                        className="shrink-0 text-ivory/25 transition-colors group-hover:text-gold-500/40"
                      />
                    </div>
                  ),
                )}
              </div>

              <Link
                href="/gifting/build"
                className="group inline-flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/5 transition-all duration-300 group-hover:border-gold-500/70 group-hover:bg-gold-500/15">
                  <ArrowRight
                    size={16}
                    className="text-gold-400 transition-transform group-hover:translate-x-0.5"
                  />
                </span>

                <span className="font-sans text-[.775rem] uppercase tracking-[.12em] text-ivory/60 transition-colors group-hover:text-gold-300">
                  Start Building
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-pearl bg-ivory-dark py-20 lg:py-28">
          <div className="container-bleu">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <img
                    src="/images/gifting/packaging.jpg"
                    alt="Bleu Amoure gift packaging"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute -right-4 bottom-10 max-w-[180px] rounded-2xl bg-navy-900 px-5 py-5 shadow-luxury lg:-right-8">
                  <p className="mb-2 font-sans text-[.575rem] uppercase tracking-[.22em] text-gold-400/70">
                    Every order
                  </p>

                  <p className="font-serif text-[1rem] font-light leading-[1.35] text-ivory">
                    Gift-wrapped at no extra
                    cost.
                  </p>
                </div>
              </div>

              <div>
                <SectionLabel>
                  The Packaging
                </SectionLabel>

                <h2 className="mb-4 font-serif text-[clamp(1.875rem,3.5vw,3rem)] font-light leading-tight tracking-tight text-navy-900">
                  How it arrives
                  <br />
                  <em className="not-italic text-gold-600">
                    is part of the gift.
                  </em>
                </h2>

                <p className="mb-6 font-sans text-base font-light leading-[1.85] text-ink-soft">
                  Every order arrives in our navy
                  gift box — weighted, matte, with
                  a gold-embossed Bleu Amoure on
                  the lid. Inside: a velvet pouch for
                  each piece, a care card in full
                  sentences, and tissue that takes a
                  moment to unfold.
                </p>

                <div>
                  {[
                    [
                      "Navy Gift Box",
                      "Weighted, matte-finish, reusable",
                    ],
                    [
                      "Velvet Pouch",
                      "One per piece, for ongoing storage",
                    ],
                    [
                      "Handwritten Note",
                      "We write it by hand, you sign it",
                    ],
                    [
                      "Care Card",
                      "Full instructions, not bullet points",
                    ],
                  ].map(
                    ([title, description]) => (
                      <div
                        key={title}
                        className="flex items-center justify-between border-b border-pearl py-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500/50" />

                          <span className="font-sans text-sm font-medium text-navy-900">
                            {title}
                          </span>
                        </div>

                        <span className="max-w-[18ch] text-right font-sans text-[.8rem] text-ink-muted">
                          {description}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-navy-950 py-20 lg:py-28">
          <div className="container-bleu">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute inset-2 rotate-[-2.5deg] rounded-2xl border border-pearl bg-ivory-dark" />

                  <div className="absolute inset-1 rotate-[-1.2deg] rounded-2xl border border-pearl bg-white" />

                  <div className="relative overflow-hidden rounded-2xl border border-pearl bg-white shadow-luxury">
                    <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

                    <div className="p-8 lg:p-10">
                      <div className="mb-7 flex items-center justify-between">
                        <div>
                          <p className="font-sans text-[.7rem] font-medium tracking-[.08em] text-navy-900">
                            Bleu Amoure
                          </p>

                          <p className="font-sans text-[.625rem] tracking-[.06em] text-ink-muted">
                            Handwritten Message
                          </p>
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold-500/25 bg-gold-500/10 font-serif text-gold-600">
                          ✦
                        </div>
                      </div>

                      <div className="mb-7 h-px w-full bg-gradient-to-r from-gold-500/60 via-gold-300/30 to-transparent" />

                      <p className="mb-8 font-serif text-[1.0625rem] font-light italic leading-[1.85] text-navy-900/65">
                        “You have always known exactly
                        who you are. This piece was
                        chosen for that reason — not for
                        an occasion, but for the person.”
                      </p>

                      <div className="border-t border-pearl pt-5">
                        <div className="mb-2 h-px w-28 bg-navy-900/10" />

                        <p className="font-sans text-[.7rem] tracking-[.08em] text-ink-muted">
                          Your name here
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <SectionLabel light>
                  The Note
                </SectionLabel>

                <h2 className="mb-7 font-serif text-[clamp(1.875rem,3.5vw,3rem)] font-light leading-tight tracking-tight text-ivory">
                  We write it.
                  <br />
                  <em className="not-italic text-gold-300">
                    You sign it.
                  </em>
                </h2>

                <div className="mb-10 space-y-4 font-serif text-base font-light leading-[1.85] text-ivory/60">
                  <p>
                    Tell us what you want to say —
                    the occasion, the relationship,
                    one thing about the person. We
                    will write a note in full sentences.
                  </p>

                  <p>
                    Handwritten on proper paper,
                    folded once, placed inside the box
                    before it is sealed.
                  </p>
                </div>

                <Link
                  href="/gifting/build"
                  className="group inline-flex items-center gap-3"
                >
                  <span className="border-b border-ivory/20 pb-px font-sans text-[.775rem] uppercase tracking-[.14em] text-ivory/70 transition-all duration-300 group-hover:border-gold-500 group-hover:text-gold-300">
                    Build a Gift with a Note
                  </span>

                  <ArrowRight
                    size={15}
                    className="text-ivory/40 transition-all group-hover:translate-x-1.5 group-hover:text-gold-400"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CuratedGiftDrawer
        gift={selectedGift}
        onClose={() =>
          setSelectedGift(null)
        }
        onAdded={() =>
          setSelectedGift(null)
        }
      />

      <style jsx global>{`
        @keyframes heroZoom {
          from {
            transform: scale(1.07);
          }

          to {
            transform: scale(1);
          }
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes giftCardEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}