"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Voice {
  id: string;
  name: string;
  city: string;
  excerpt: string;
  full: string;
  initial: string;
}

const VOICES: Voice[] = [
  {
    id: "v1",
    name: "Priya M.",
    city: "Mumbai",
    initial: "P",
    excerpt: "It feels like wearing royalty.",
    full: "I wore the Kundan choker at my sister's wedding. By the end of the evening, I had forgotten I was even wearing it — it felt that natural. That is the sign of a truly great piece.",
  },
  {
    id: "v2",
    name: "Ananya S.",
    city: "New Delhi",
    initial: "A",
    excerpt: "The first brand in years that made me feel something.",
    full: "I have been collecting jewelry for twenty years. Bleu Amoure is different. There is intention behind every design that you can actually feel when you hold the piece.",
  },
  {
    id: "v3",
    name: "Kavitha N.",
    city: "Bangalore",
    initial: "K",
    excerpt: "Something I will wear every single day.",
    full: "The ring arrived for my engagement in packaging so beautiful I kept the box. The piece itself is exactly what I always wanted — delicate, considered, and genuinely timeless.",
  },
  {
    id: "v4",
    name: "Deepika R.",
    city: "Jaipur",
    initial: "D",
    excerpt:
      "My grandmother said it reminded her of jewelry from fifty years ago.",
    full: "That was the highest compliment I could imagine. The craftsmanship on the Polki bangle is something you rarely see today. It is genuinely heirloom quality.",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);

  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (index: number) => {
      if (fading || index === current) return;

      setFading(true);

      window.setTimeout(() => {
        setCurrent(index);
        setFading(false);
      }, 250);
    },
    [current, fading],
  );

  const next = useCallback(() => {
    go((current + 1) % VOICES.length);
  }, [current, go]);

  useEffect(() => {
    if (paused) {
      if (timer.current) {
        clearInterval(timer.current);
        timer.current = null;
      }

      return;
    }

    timer.current = setInterval(next, 7000);

    return () => {
      if (timer.current) {
        clearInterval(timer.current);
        timer.current = null;
      }
    };
  }, [paused, next]);

  const voice = VOICES[current];

  return (
    <section
      className="relative overflow-hidden bg-ivory py-24 lg:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="container-bleu relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Voice navigation */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:col-span-3 lg:flex-col lg:overflow-visible lg:pb-0">
            {VOICES.map((voiceItem, index) => {
              const isActive = index === current;

              return (
                <button
                  key={voiceItem.id}
                  type="button"
                  onClick={() => go(index)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex-shrink-0 text-left transition-all duration-300 lg:flex-shrink ${
                    isActive
                      ? "opacity-100"
                      : "opacity-40 hover:opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-3 lg:gap-4">
                    {/* Initial */}
                    <div
                      className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full font-sans text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-gold-500 text-navy-900"
                          : "bg-navy-900/20 text-ink group-hover:bg-navy-900/10"
                      }`}
                    >
                      {voiceItem.initial}
                    </div>

                    {/* Name */}
                    <div className="hidden lg:block">
                      <p
                        className={`font-sans transition-colors duration-300 ${
                          isActive ? "text-navy-900" : "text-ink"
                        }`}
                        style={{
                          fontSize: "0.8125rem",
                          fontWeight: 500,
                        }}
                      >
                        {voiceItem.name}
                      </p>

                      <p
                        className="text-ink"
                        style={{
                          fontSize: "0.7rem",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {voiceItem.city}
                      </p>
                    </div>
                  </div>

                  {/* Active indicator */}
                  {isActive && (
                    <div className="mt-3 hidden h-px w-full bg-gradient-to-r from-gold-500/60 to-transparent lg:block" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quote */}
          <div className="lg:col-span-9">
            <div
              className={`transition-opacity duration-250 ${
                fading ? "opacity-0" : "opacity-100"
              }`}
            >
              <blockquote
                className="mb-8 font-serif font-light leading-[1.2] tracking-tight text-navy-900"
                style={{
                  fontSize: "clamp(1.75rem, 3.5vw, 3.25rem)",
                }}
              >
                &ldquo;{voice.excerpt}&rdquo;
              </blockquote>

              {/* Gold rule */}
              <div className="mb-8 h-px w-12 bg-gradient-to-r from-gold-500 to-transparent" />

              {/* Full quote */}
              <p
                className="mb-10 font-sans font-light leading-relaxed text-ink-soft"
                style={{
                  fontSize: "1rem",
                  maxWidth: "52ch",
                }}
              >
                {voice.full}
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-4">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 font-sans font-semibold text-navy-900"
                  style={{ fontSize: "0.85rem" }}
                >
                  {voice.initial}
                </div>

                <div>
                  <p
                    className="font-sans font-medium text-navy-900"
                    style={{ fontSize: "0.9125rem" }}
                  >
                    {voice.name}
                  </p>

                  <p
                    className="font-sans text-ink/80"
                    style={{
                      fontSize: "0.8rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {voice.city}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 border-t border-navy-900/8 pt-14 lg:mt-28">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:divide-x lg:divide-navy-900/8 lg:gap-0">
            {[
              { value: "10K+", label: "Pieces Loved" },
              { value: "4.9", label: "Average Rating" },
              { value: "500+", label: "Unique Designs" },
              { value: "8+", label: "Years of Craft" },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:px-8">
                <div
                  className="mb-1 font-serif text-navy-900"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                  }}
                >
                  {stat.value}
                </div>

                <div
                  className="font-sans text-ink/80"
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}