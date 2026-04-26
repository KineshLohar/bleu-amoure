/**
 * VOICES — Bleu Amoure
 * Not testimonials. Voices.
 * We don't quote reviews — we quote experiences.
 * No star ratings. The words speak loud enough.
 */

import {useState, useEffect, useCallback, useRef} from 'react';
import {cn} from '~/lib/utils';

interface Voice {
  id: string;
  name: string;
  city: string;
  excerpt: string;       // The one line shown large
  full: string;          // Full quote shown below
  initial: string;       // For avatar circle
}

const VOICES: Voice[] = [
  {
    id: 'v1',
    name: 'Priya M.',
    city: 'Mumbai',
    initial: 'P',
    excerpt: 'It feels like wearing royalty.',
    full: 'I wore the Kundan choker at my sister\'s wedding. By the end of the evening, I had forgotten I was even wearing it — it felt that natural. That is the sign of a truly great piece.',
  },
  {
    id: 'v2',
    name: 'Ananya S.',
    city: 'New Delhi',
    initial: 'A',
    excerpt: 'The first brand in years that made me feel something.',
    full: 'I have been collecting jewelry for twenty years. Bleu Amoure is different. There is intention behind every design that you can actually feel when you hold the piece.',
  },
  {
    id: 'v3',
    name: 'Kavitha N.',
    city: 'Bangalore',
    initial: 'K',
    excerpt: 'Something I will wear every single day.',
    full: 'The ring arrived for my engagement in packaging so beautiful I kept the box. The piece itself is exactly what I always wanted — delicate, considered, and genuinely timeless.',
  },
  {
    id: 'v4',
    name: 'Deepika R.',
    city: 'Jaipur',
    initial: 'D',
    excerpt: 'My grandmother said it reminded her of jewelry from fifty years ago.',
    full: 'That was the highest compliment I could imagine. The craftsmanship on the Polki bangle is something you rarely see today. It is genuinely heirloom quality.',
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(null!);

  const go = useCallback(
    (idx: number) => {
      if (fading) return;
      setFading(true);
      setTimeout(() => {
        setCurrent(idx);
        setFading(false);
      }, 250);
    },
    [fading],
  );

  const next = useCallback(() => go((current + 1) % VOICES.length), [current, go]);

  useEffect(() => {
    if (paused) { clearInterval(timer.current); return; }
    timer.current = setInterval(next, 7000);
    return () => clearInterval(timer.current);
  }, [paused, next]);

  const voice = VOICES[current];

  return (
    <section
      className="relative bg-ivory py-24 lg:py-36 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Ambient glow ─────────────────────────────────────── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="container-bleu relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ── Left: Navigation — names ───────────────────────── */}
          <div className="lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {VOICES.map((v, i) => (
              <button
                key={v.id}
                onClick={() => go(i)}
                className={cn(
                  'flex-shrink-0 lg:flex-shrink text-left transition-all duration-300 group',
                  i === current ? '' : 'opacity-40 hover:opacity-60',
                )}
              >
                <div className="flex items-center gap-3 lg:gap-4">
                  {/* Initial circle */}
                  <div
                    className={cn(
                      'w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 font-sans font-medium text-sm',
                      i === current
                        ? 'bg-gold-500 text-navy-900'
                        : 'bg-navy-900/20 text-ink group-hover:bg-navy-900/12',
                    )}
                  >
                    {v.initial}
                  </div>
                  <div className="hidden lg:block">
                    <p
                      className={cn(
                        'font-sans transition-colors duration-300',
                        i === current ? 'text-navy-900' : 'text-ink',
                      )}
                      style={{fontSize: '0.8125rem', fontWeight: 500}}
                    >
                      {v.name}
                    </p>
                    <p
                      className="text-ink"
                      style={{fontSize: '0.7rem', letterSpacing: '0.05em'}}
                    >
                      {v.city}
                    </p>
                  </div>
                </div>

                {/* Active indicator line */}
                {i === current && (
                  <div className="hidden lg:block mt-3 h-px w-full bg-gradient-to-r from-gold-500/60 to-transparent" />
                )}
              </button>
            ))}
          </div>

          {/* ── Right: Quote ────────────────────────────────────── */}
          <div className="lg:col-span-9">
            <div
              className={cn(
                'transition-opacity duration-250',
                fading ? 'opacity-0' : 'opacity-100',
              )}
            >
              {/* Large excerpt — the money quote */}
              <blockquote
                className="font-serif text-navy-900 font-light leading-[1.2] tracking-tight mb-8"
                style={{fontSize: 'clamp(1.75rem, 3.5vw, 3.25rem)'}}
              >
                &ldquo;{voice.excerpt}&rdquo;
              </blockquote>

              {/* Gold rule */}
              <div className="h-px w-12 bg-gradient-to-r from-gold-500 to-transparent mb-8" />

              {/* Full quote — quieter */}
              <p
                className="text-ink-soft font-sans font-light leading-relaxed mb-10"
                style={{fontSize: '1rem', maxWidth: '52ch'}}
              >
                {voice.full}
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-4">
                <div
                  className="w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center font-sans font-semibold text-navy-900"
                  style={{fontSize: '0.85rem'}}
                >
                  {voice.initial}
                </div>
                <div>
                  <p
                    className="font-sans font-medium text-navy-900"
                    style={{fontSize: '0.9125rem'}}
                  >
                    {voice.name}
                  </p>
                  <p
                    className="text-ink/80 font-sans"
                    style={{fontSize: '0.8rem', letterSpacing: '0.05em'}}
                  >
                    {voice.city}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats — numbers not badges ───────────────────────── */}
        <div className="mt-20 lg:mt-28 pt-14 border-t border-navy-900/8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-navy-900/8">
            {[
              {n: '10K+', l: 'Pieces Loved'},
              {n: '4.9',  l: 'Average Rating'},
              {n: '500+', l: 'Unique Designs'},
              {n: '8+',   l: 'Years of Craft'},
            ].map((stat) => (
              <div key={stat.l} className="text-center lg:px-8">
                <div
                  className="font-serif text-navy-900 mb-1"
                  style={{fontSize: 'clamp(2rem, 4vw, 3rem)'}}
                >
                  {stat.n}
                </div>
                <div
                  className="font-sans text-ink/80"
                  style={{fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}
                >
                  {stat.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}