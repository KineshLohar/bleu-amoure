/**
 * THE CIRCLE — Bleu Amoure
 * We don't ask for your email. We invite you into a world.
 * "10% off your first order" is not us. This is us.
 */

import { useState } from 'react';
import { subscribeToNewsletter } from '~/lib/newsletter/newsletter.client';
import { cn } from '~/lib/utils';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] =
    useState<
      | 'idle'
      | 'loading'
      | 'success'
      | 'error'
    >('idle');

  const [message, setMessage] =
    useState('');
  const [focused, setFocused] = useState(false);

  const submit =
    async (
      e: React.FormEvent,
    ) => {
      e.preventDefault();

      if (
        !email ||
        status ===
        'loading'
      ) {
        return;
      }

      try {
        setStatus(
          'loading',
        );

        setMessage('');

        const result =
          await subscribeToNewsletter(
            email,
            'BLUE_CIRCLE',
          );

        if (
          !result.success
        ) {
          setStatus(
            'error',
          );

          setMessage(
            result.message,
          );

          return;
        }

        setStatus(
          'success',
        );

        setMessage(
          result.message,
        );

        setEmail('');

        setTimeout(
          () => {
            setStatus(
              'idle',
            );

            setMessage('');
          },
          5000,
        );
      } catch (
      error
      ) {
        console.error(
          error,
        );

        setStatus(
          'error',
        );

        setMessage(
          'Unable to subscribe right now.',
        );
      }
    };

  return (
    <section className="relative bg-navy-950 overflow-hidden">

      {/* ── Full-bleed image background ──────────────────────── */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1200&fit=crop&q=85"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        {/* Deep overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.85) 50%, rgba(10,22,40,0.97) 100%)',
          }}
        />
        {/* Gold radial */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Diamond pattern ───────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='%23C9A84C' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="relative z-10 container-bleu py-28 lg:py-40">
        <div className="max-w-2xl mx-auto text-center">

          {/* Gem ornament */}
          <div className="flex items-center justify-center mb-6">
            <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2L19 11H29L21.5 17L24.5 26L16 20.5L7.5 26L10.5 17L3 11H13L16 2Z"
                stroke="rgba(201,168,76,0.6)"
                strokeWidth="0.75"
                fill="rgba(201,168,76,0.08)"
              />
            </svg>
          </div>

          {/* The invitation */}
          {status === "success" ? (
            <>
              <h2
                className="font-serif text-ivory font-light leading-[1.1] tracking-tight mb-6"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                You are in
                <br />
                <em className="not-italic text-gold-300">the circle now.</em>
              </h2>
              <p
                className="text-ivory/40 font-sans font-light"
                style={{ fontSize: '1rem', lineHeight: 1.7 }}
              >
                {message}
              </p>
            </>
          ) : (
            <>
              <span
                className="block font-sans font-medium text-gold-500/80 mb-6"
                style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}
              >
                The Blue Circle
              </span>

              <h2
                className="font-serif text-ivory leading-[1.1] tracking-tight mb-4"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 3.75rem)' }}
              >
                Written for those
                <br />
                <em className="not-italic text-gold-300">who already understand.</em>
              </h2>

              <p
                className="text-ivory/60 font-sans font-light mb-10 mx-auto"
                style={{ fontSize: '1rem', lineHeight: 1.75, maxWidth: '38ch' }}
              >
                Arrivals before they are announced. Stories behind
                the pieces. Occasional letters from the atelier.
                Nothing more.
              </p>

              {/* Form */}
              <form
                onSubmit={submit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="your@email.com"
                  required
                  disabled={status === 'loading'}
                  className={cn(
                    'flex-1 bg-white/5 text-ivory placeholder:text-ivory/25 border rounded-xl px-5 py-4 font-sans text-sm focus:outline-none transition-all duration-300 disabled:opacity-50',
                    focused
                      ? 'border-gold-500/60 bg-white/8'
                      : 'border-white/10 hover:border-white/20',
                  )}
                />

                <button
                  type="submit"
                  disabled={status === 'loading' || !email}
                  className="flex-shrink-0 px-8 py-4 rounded-xl font-sans font-semibold tracking-wider uppercase bg-gold-500 hover:bg-gold-400 text-navy-900 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  style={{ fontSize: '0.7rem', letterSpacing: '0.15em' }}
                >
                  {status === 'loading' ? (
                    <div className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin mx-auto" />
                  ) : (
                    'Enter'
                  )}
                </button>
              </form>
              {status === 'error' && (
                <p
                  className="mt-4 text-red-300 font-sans"
                  style={{
                    fontSize: '0.85rem',
                  }}
                >
                  {message}
                </p>
              )}
              <p
                className="mt-5 text-ivory/48 font-sans"
                style={{ fontSize: '0.7rem', letterSpacing: '0.04em' }}
              >
                We treat your inbox the way we treat fine jewelry — with care.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}