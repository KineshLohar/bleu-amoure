/**
 * HERO CAROUSEL — Bleu Amoure
 * Cinematic. Editorial. No selling — pure existence.
 * Inspired by: Hermès, Bottega Veneta, The Row
 */

import {useState, useEffect, useCallback, useRef} from 'react';
import {Link} from 'react-router';
import {cn} from '~/lib/utils';

interface Slide {
  id: string;
  image: {desktop: string; mobile: string};
  label: string;         // one quiet word — like a caption in a gallery
  headline: string[];    // split lines for typographic control
  sub: string;
  cta: {text: string; href: string};
  secondary?: {text: string; href: string};
  tone: 'dark' | 'light'; // text color against image
}

const SLIDES: Slide[] = [
  {
    id: 'kundan',
    image: {
      desktop:
        'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1350&fit=crop&crop=center&q=95',
      mobile:
        'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=900&h=1400&fit=crop&crop=center&q=95',
    },
    label: 'Kundan',
    headline: ['Where Royalty', 'Simply Exists.'],
    sub: 'A collection for those who already know.',
    cta: {text: 'Enter the Collection', href: '/collections/kundan'},
    tone: 'dark',
  },
  {
    id: 'new',
    image: {
      desktop:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=2400&h=1350&fit=crop&crop=center&q=95',
      mobile:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1400&fit=crop&crop=center&q=95',
    },
    label: 'New',
    headline: ['The Pieces That', 'Choose You.'],
    sub: 'New arrivals. No announcement needed.',
    cta: {text: 'Discover', href: '/collections/all?special=new'},
    tone: 'dark',
  },
  {
    id: 'bridal',
    image: {
      desktop:
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=2400&h=1350&fit=crop&crop=center&q=95',
      mobile:
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=1400&fit=crop&crop=center&q=95',
    },
    label: 'Bridal',
    headline: ['For the Chapter', 'That Lasts Forever.'],
    sub: 'Bridal. For the woman who has always known.',
    cta: {text: 'The Bridal Edit', href: '/collections/ethnic-bridal'},
    tone: 'dark',
  },
  {
    id: 'craft',
    image: {
      desktop:
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=2400&h=1350&fit=crop&crop=center&q=95',
      mobile:
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&h=1400&fit=crop&crop=center&q=95',
    },
    label: 'Craft',
    headline: ['Every Gem Holds', 'A Blue Love Story.'],
    sub: 'On craft, intention, and the hands that remember.',
    cta: {text: 'Our World', href: '/about'},
    tone: 'dark',
  },
];

const DURATION = 6000;

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const slideTimer = useRef<ReturnType<typeof setTimeout>>(null!);
  const progressTimer = useRef<ReturnType<typeof setInterval>>(null!);

  // Parallax
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handler = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handler, {passive: true});
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const advance = useCallback(
    (to: number) => {
      setPrev(current);
      setCurrent(to);
      setProgress(0);
    },
    [current],
  );

  // Autoplay + progress
  useEffect(() => {
    clearTimeout(slideTimer.current);
    clearInterval(progressTimer.current);
    if (paused) return;

    setProgress(0);
    const startMs = Date.now();

    progressTimer.current = setInterval(() => {
      const elapsed = Date.now() - startMs;
      setProgress(Math.min((elapsed / DURATION) * 100, 100));
    }, 16);

    slideTimer.current = setTimeout(() => {
      advance((current + 1) % SLIDES.length);
    }, DURATION);

    return () => {
      clearTimeout(slideTimer.current);
      clearInterval(progressTimer.current);
    };
  }, [current, paused, advance]);

  // Keyboard
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')
        advance((current - 1 + SLIDES.length) % SLIDES.length);
      if (e.key === 'ArrowRight') advance((current + 1) % SLIDES.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [current, advance]);

  const slide = SLIDES[current];
  const isLeft = current % 2 === 0;
  const alignClass = isLeft
  ? 'items-start text-left'
  : 'items-end text-right';


  return (
    <section
      className="relative w-full -mt-[72px] h-[85vh] md:h-[100vh] min-h-[520px] max-h-[900px] overflow-hidden bg-navy-950"
      // onMouseEnter={() => setPaused(true)}
      // onMouseLeave={() => setPaused(false)}
      aria-label="Hero"
    >
      {/* ── Slides ──────────────────────────────────────────────── */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          aria-hidden={i !== current}
          className={cn(
            'absolute inset-0 transition-opacity',
            i === current
              ? 'opacity-100 z-10 duration-1000'
              : i === prev
              ? 'opacity-0 z-[9] duration-1000'
              : 'opacity-0 z-0 duration-0',
          )}
        >
          {/* Image + parallax */}
          <div
            className="absolute inset-0 scale-105"
            style={{transform: `translateY(${scrollY * 0.3}px) scale(1.05)`}}
          >
            <img
              src={s.image.desktop}
              alt=""
              aria-hidden="true"
              className="hidden md:block w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <img
              src={s.image.mobile}
              alt=""
              aria-hidden="true"
              className="md:hidden w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>

          {/* Gradient — tuned per alignment */}
          <div
            className="absolute inset-0"
            style={{
              background:
  isLeft
    ? 'linear-gradient(to right, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.35) 55%, rgba(10,22,40,0) 100%)'
    : 'linear-gradient(to left, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.35) 55%, rgba(10,22,40,0) 100%)'
  }}
          />
        </div>
      ))}

      {/* ── Content ─────────────────────────────────────────────── */}
      <div
  className={cn(
    'relative z-20 h-full flex flex-col justify-center md:justify-end- pb-20- md:pb-24-',
    isLeft ? 'items-start' : 'items-end',
  )}
>
        <div className="container-bleu w-full">
          <div
          key={slide.id}
            className={cn(
              'flex flex-col gap-6 max-w-3xl- animate-hero-enter',
              isLeft ? 'items-start text-left' : 'items-end text-right',
            )}
          >
            {/* Collection label — tiny, precise */}
            <div className="flex items-center gap-3">
            {isLeft && <div className="h-px w-10 bg-gold-500/60" />}
              <span
                className="eyebrow tracking-[0.3em] text-gold-400/90"
                style={{fontSize: '0.6rem'}}
              >
                {slide.label}
              </span>
              {!isLeft && <div className="h-px w-10 bg-gold-500/60" />}
            </div>

            {/* Headline — split lines, serif, cinematic */}
            <h1
              className="font-serif text-ivory leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 6.5vw, 5.5rem)',
                fontWeight: 300,
                textShadow: '0 2px 32px rgba(10,22,40,0.4)',
              }}
            >
              {slide.headline.map((line, i) => (
                <span key={i} className="block font-medium!">
                  {i === 1 ? (
                    <em className="not-italic text-gold-300">{line}</em>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>

            {/* Sub — barely there */}
            <p
              className="text-ivory/70 font-sans font-light tracking-wide max-w-md"
              style={{fontSize: '0.9375rem', lineHeight: 1.7}}
            >
              {slide.sub}
            </p>

            {/* CTA — minimal, no decoration */}
            <div
              className={cn(
                'flex gap-5 mt-2',
                isLeft ? 'justify-start' : 'justify-end'
              )}
            >
              <Link
                to={slide.cta.href}
                className="group inline-flex items-center gap-3 text-ivory font-sans transition-all duration-300"
                style={{fontSize: '0.75rem', letterSpacing: '0.14em'}}
              >
                <span className="uppercase tracking-[0.14em] border-b border-ivory/40 pb-0.5 group-hover:border-gold-400 group-hover:text-gold-300 transition-all duration-300">
                  {slide.cta.text}
                </span>
                {/* Arrow */}
                <svg
                  width="18"
                  height="10"
                  viewBox="0 0 18 10"
                  fill="none"
                  className="translate-x-0 group-hover:translate-x-2 transition-transform duration-300"
                >
                  <path
                    d="M0 5H16M12 1L17 5L12 9"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom chrome ────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-0 right-0 z-30 container-bleu flex items-end justify-between">

        {/* Slide dots + progress */}
        <div className="flex items-center gap-4">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => advance(i)}
              aria-label={`Slide ${i + 1}: ${s.label}`}
              className="relative flex items-center justify-center"
            >
              {i === current ? (
                /* Active — pill with fill */
                <div className="relative h-[2px] w-14 bg-ivory/20 rounded-full overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full bg-gold-400 rounded-full transition-none"
                    style={{width: `${progress}%`}}
                  />
                </div>
              ) : (
                <div className="h-[2px] w-4 bg-ivory/25 rounded-full hover:bg-ivory/50 transition-colors" />
              )}
            </button>
          ))}
        </div>

        {/* Slide label / counter */}
        <div className="hidden md:flex items-center gap-2 text-ivory/35">
          <span
            className="font-sans tabular-nums"
            style={{fontSize: '0.65rem', letterSpacing: '0.15em'}}
          >
            {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
        </div>

        {/* Scroll cue */}
        <div className="hidden lg:flex flex-col items-center gap-2 text-ivory/30">
          <div
            className="w-px overflow-hidden"
            style={{height: 48}}
          >
            <div
              className="w-full bg-gold-500/50"
              style={{
                height: '100%',
                animation: 'scrollCue 2s ease-in-out infinite',
              }}
            />
          </div>
          <span
            className="font-sans tracking-[0.2em] uppercase"
            style={{fontSize: '0.55rem'}}
          >
            Scroll
          </span>
        </div>
      </div>

      {/* ── Slide label (top left, desktop) ─────────────────────── */}
      <div className="absolute top-10 right-10 z-30 hidden lg:block">
        <span
          className="font-sans text-ivory/20 tracking-[0.3em] uppercase"
          style={{fontSize: '0.6rem'}}
        >
          {slide.label}
        </span>
      </div>

      {/* ── Scroll cue keyframe ──────────────────────────────────── */}
      <style>{`
        @keyframes scrollCue {
          0% { transform: translateY(-100%); opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        @keyframes hero-enter {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-hero-enter {
          animation: hero-enter 1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
        }
      `}</style>
    </section>
  );
}