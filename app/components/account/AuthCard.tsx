/**
 * AUTH CARD — Bleu Amoure
 *
 * Full-page split layout for all auth pages.
 * Left  → editorial brand image + rotating quote
 * Right → form content (children)
 *
 * Used by: login, register, forgot-password
 */

import {Link} from 'react-router';

interface AuthCardProps {
  children: React.ReactNode;
  heading: string;
  subheading?: string;
  // Which editorial image + quote to show
  variant?: 'login' | 'register' | 'recovery';
}

const PANEL_CONTENT = {
  login: {
    image:
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&h=1600&fit=crop&crop=center&q=95',
    quote:
      'Every piece at Bleu Amoure is made for someone who already knows.',
    label: 'Welcome Back',
  },
  register: {
    image:
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1200&h=1600&fit=crop&crop=center&q=95',
    quote:
      'The beginning of a relationship with jewelry that lasts a lifetime.',
    label: 'Join Us',
  },
  recovery: {
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&h=1600&fit=crop&crop=center&q=95',
    quote:
      'Every loss is temporary. Every piece, permanent.',
    label: 'Recovery',
  },
} as const;

export function AuthCard({
  children,
  heading,
  subheading,
  variant = 'login',
}: AuthCardProps) {
  const panel = PANEL_CONTENT[variant];

  return (
    <div className="min-h-screen flex bg-ivory">

      {/* ── Left panel — editorial image ─────────────────────────── */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-[42%]- relative overflow-hidden flex-shrink-0">
        {/* Image */}
        <img
          src={panel.image}
          alt="Bleu Amoure"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
          style={{animation: 'authImageZoom 14s ease-in-out infinite alternate'}}
        />

        {/* Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,22,40,0.15) 0%, rgba(10,22,40,0.6) 60%, rgba(10,22,40,0.92) 100%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-end w-full p-10 xl:p-14">
          {/* Logo */}
          {/* <Link
            to="/"
            className="inline-flex items-baseline gap-1.5 group"
            aria-label="Bleu Amoure — Home"
          >
            <span className="font-serif text-2xl font-light text-ivory group-hover:text-gold-200 transition-colors">
              Bleu
            </span>
            <span className="font-serif text-2xl font-light text-gold-300 group-hover:text-gold-200 transition-colors">
              Amoure
            </span>
          </Link> */}

          {/* Quote */}
          <div>
            {/* Gem ornament */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold-500/50" />
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
                  stroke="rgba(201,168,76,0.7)"
                  strokeWidth="0.75"
                  fill="rgba(201,168,76,0.1)"
                />
              </svg>
            </div>

            <blockquote
              className="font-serif text-ivory font-light italic leading-relaxed mb-5"
              style={{fontSize: 'clamp(1.125rem, 2vw, 1.5rem)', lineHeight: 1.5}}
            >
              &ldquo;{panel.quote}&rdquo;
            </blockquote>

            <p
              className="font-sans text-ivory/65"
              style={{fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase'}}
            >
              Bleu Amoure
            </p>
          </div>
        </div>

        <style>{`
          @keyframes authImageZoom {
            from { transform: scale(1); }
            to   { transform: scale(1.06); }
          }
        `}</style>
      </div>

      {/* ── Right panel — form ────────────────────────────────────── */}
      <div className="flex-1 flex flex-col">
        {/* Mobile: top logo */}
        {/* <div className="lg:hidden flex items-center justify-between px-6 pt-8 pb-6">
          <Link
            to="/"
            className="inline-flex items-baseline gap-1"
            aria-label="Bleu Amoure — Home"
          >
            <span className="font-serif text-xl font-light text-navy-900">
              Bleu
            </span>
            <span className="font-serif text-xl font-light text-gold-500">
              Amoure
            </span>
          </Link>
        </div> */}

        {/* Form area — vertically centered */}
        <div className="flex-1 flex items-center justify-center px-6 py-12 lg:py-0">
          <div className="w-full max-w-[420px] md:max-w-lg">

            {/* Heading */}
            <div className="mb-6">
              <div className="flex items-center gap-2 my-4">
                <div className="h-[1.5px] w-6 bg-gold-500/50" />
                <span
                  className="font-sans text-gold-600 font-medium"
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                  }}
                >
                  {panel.label}
                </span>
              </div>

              <h1
                className="font-serif text-navy-900 font-light tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', lineHeight: 1.1}}
              >
                {heading}
              </h1>

              {subheading && (
                <p
                  className="mt-3 font-sans text-ink-soft font-light"
                  style={{fontSize: '0.9375rem', lineHeight: 1.7}}
                >
                  {subheading}
                </p>
              )}
            </div>

            {/* Children — the form */}
            {children}
          </div>
        </div>

        {/* Bottom: back to shop */}
        <div className="px-6 py-6 text-center border-t border-pearl">
          <Link
            to="/collections/all"
            className="font-sans text-ink-muted hover:text-gold-700 transition-colors"
            style={{fontSize: '0.8rem'}}
          >
            ← Continue without an account
          </Link>
        </div>
      </div>
    </div>
  );
}