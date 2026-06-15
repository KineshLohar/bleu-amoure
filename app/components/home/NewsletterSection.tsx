/**
 * THE CIRCLE — Bleu Amoure
 */

import {useEffect, useState} from 'react';
import {useFetcher} from 'react-router';

import {cn} from '~/lib/utils';

export function NewsletterSection() {
  const fetcher = useFetcher<{
    success: boolean;
    message: string;
  }>();

  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (
      fetcher.state === 'idle' &&
      fetcher.data?.success
    ) {
      setEmail('');
    }
  }, [
    fetcher.state,
    fetcher.data,
  ]);

  const isSubmitting =
    fetcher.state === 'submitting';

  const isSuccess =
    fetcher.state === 'idle' &&
    fetcher.data?.success;

  const isError =
    fetcher.state === 'idle' &&
    fetcher.data &&
    !fetcher.data.success;

  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1200&fit=crop&q=85"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20"
          loading="lazy"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.85) 50%, rgba(10,22,40,0.97) 100%)',
          }}
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 100%)',
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='%23C9A84C' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container-bleu relative z-10 py-28 lg:py-40">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex items-center justify-center">
            <svg
              width="36"
              height="36"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M16 2L19 11H29L21.5 17L24.5 26L16 20.5L7.5 26L10.5 17L3 11H13L16 2Z"
                stroke="rgba(201,168,76,0.6)"
                strokeWidth="0.75"
                fill="rgba(201,168,76,0.08)"
              />
            </svg>
          </div>

          {isSuccess ? (
            <>
              <h2
                className="font-serif leading-[1.1] tracking-tight text-ivory"
                style={{
                  fontSize:
                    'clamp(2rem,4vw,3.5rem)',
                }}
              >
                You are in
                <br />
                <em className="not-italic text-gold-300">
                  the circle now.
                </em>
              </h2>

              <p
                className="mt-6 font-light text-ivory/40"
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                }}
              >
                {
                  fetcher.data
                    ?.message
                }
              </p>
            </>
          ) : (
            <>
              <span
                className="mb-6 block text-gold-500/80"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.3em',
                  textTransform:
                    'uppercase',
                }}
              >
                The Blue Circle
              </span>

              <h2
                className="mb-4 font-serif leading-[1.1] tracking-tight text-ivory"
                style={{
                  fontSize:
                    'clamp(2.5rem,4vw,3.75rem)',
                }}
              >
                Written for those
                <br />
                <em className="not-italic text-gold-300">
                  who already
                  understand.
                </em>
              </h2>

              <p
                className="mx-auto mb-10 max-w-[38ch] font-light text-ivory/60"
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.75,
                }}
              >
                Arrivals before
                they are announced.
                Stories behind the
                pieces. Occasional
                letters from the
                atelier. Nothing
                more.
              </p>

              <fetcher.Form
                method="post"
                action="/marketing/subscribe"
                className="mx-auto max-w-md space-y-4"
              >
                <input
                  type="hidden"
                  name="source"
                  value="BLUE_CIRCLE"
                />

                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value,
                    )
                  }
                  onFocus={() =>
                    setFocused(
                      true,
                    )
                  }
                  onBlur={() =>
                    setFocused(
                      false,
                    )
                  }
                  placeholder="your@email.com"
                  required
                  disabled={
                    isSubmitting
                  }
                  className={cn(
                    'w-full rounded-xl border px-5 py-4 text-sm text-ivory placeholder:text-ivory/25 focus:outline-none transition-all duration-300',
                    'bg-white/5',
                    focused
                      ? 'border-gold-500/60 bg-white/8'
                      : 'border-white/10 hover:border-white/20',
                  )}
                />

                <label className="flex items-start gap-3 text-left">
                  <input
                    type="checkbox"
                    name="consent"
                    value="true"
                    required
                    className="mt-1"
                  />

                  <span
                    className="text-ivory/50"
                    style={{
                      fontSize:
                        '0.75rem',
                    }}
                  >
                    I agree to
                    receive marketing
                    emails, collection
                    launches, stories
                    and gifting
                    inspiration from
                    Bleu Amoure.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    !email.trim()
                  }
                  className="w-full rounded-xl bg-gold-500 px-8 py-4 font-semibold uppercase tracking-wider text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    fontSize:
                      '0.7rem',
                    letterSpacing:
                      '0.15em',
                  }}
                >
                  {isSubmitting ? (
                    <div className="mx-auto h-4 w-4 animate-spin rounded-full border-2 border-navy-900/30 border-t-navy-900" />
                  ) : (
                    'Join The Circle'
                  )}
                </button>
              </fetcher.Form>

              {isError && (
                <p
                  className="mt-4 text-red-300"
                  style={{
                    fontSize:
                      '0.85rem',
                  }}
                >
                  {
                    fetcher.data
                      ?.message
                  }
                </p>
              )}

              <p
                className="mt-5 text-ivory/48"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.04em',
                }}
              >
                We treat your inbox
                the way we treat
                fine jewelry —
                with care.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}