/**
 * CRAFT STORY — Bleu Amoure
 * Not marketing. Philosophy.
 * The brand doesn't ask to be trusted — it shows you why it exists.
 * Hermès never explained why their bags were good. Neither do we.
 */

import {Link} from 'react-router';

export function CraftStory() {
  return (
    <section className="bg-navy-950 overflow-hidden">

      {/* ── Panel 1: Full bleed — The making ─────────────────── */}
      <div className="relative h-[90vh] min-h-[600px] flex items-center">
        {/* Image — right half */}
        <div className="absolute inset-0 lg:left-1/2">
          <img
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1600&h=1200&fit=crop&q=95"
            alt="Artisan setting a stone by hand"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/60 to-transparent lg:via-navy-950/20" />
        </div>

        {/* Dark overlay for mobile */}
        <div className="absolute inset-0 bg-navy-950/70 lg:hidden" />

        {/* Content */}
        <div className="relative z-10 container-bleu">
          <div className="max-w-lg">
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px w-8 bg-gold-500/50" />
              <span
                className="font-sans text-gold-500/70 text-[0.7rem] uppercase"
                style={{letterSpacing: '0.3em'}}
              >
                The Making
              </span>
            </div>

            <h2
              className="font-serif text-ivory leading-[1.1] tracking-tight mb-8"
              style={{fontSize: 'clamp(2.25rem, 4vw, 4rem)'}}
            >
              A Human Hand
              <br />
              <em className="not-italic text-gold-300">Cannot Be Replaced.</em>
            </h2>

            <p
              className="text-ivory/75 font-sans font-light leading-relaxed mb-12"
              style={{fontSize: '1rem', maxWidth: '38ch'}}
            >
              Every stone is set by an artisan who has spent decades
              in conversation with metal and light. This is not a feature.
              It is the only way we know how to work.
            </p>

            <Link
              to="/about"
              className="group inline-flex items-center gap-4"
            >
              <span
                className="font-sans text-ivory/70 group-hover:text-gold-300 border-b border-ivory/40 group-hover:border-gold-500/50 pb-px transition-all duration-300"
                style={{fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
              >
                The Atelier
              </span>
              <svg
                width="20"
                height="10"
                viewBox="0 0 20 10"
                fill="none"
                className="text-ivory/60 group-hover:text-gold-400 group-hover:translate-x-2 transition-all duration-300"
              >
                <path
                  d="M0 5H18M13 1L18.5 5L13 9"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Interstitial — single quote, full width ───────────── */}
      <div
        className="relative py-20 lg:py-28 border-y border-gold-500/10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 100%)',
        }}
      >
        <div className="container-bleu text-center max-w-3xl mx-auto">
          {/* Decorative gem */}
          <div className="flex items-center justify-center mb-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.5 9.5H22L16 14.5L18.5 22L12 17.5L5.5 22L8 14.5L2 9.5H9.5L12 2Z"
                stroke="#C9A84C" strokeWidth="0.75" fill="rgba(201,168,76,0.08)"
              />
            </svg>
          </div>

          <blockquote
            className="font-serif text-ivory/70 font-light leading-[1.45] tracking-tight"
            style={{fontSize: 'clamp(1.375rem, 3vw, 2.25rem)'}}
          >
            &ldquo;We do not make jewelry for everyone.
            <br className="hidden md:block" />
            {' '}We make it for those who already understand
            <br className="hidden md:block" />
            <em className="not-italic text-gold-400"> what it means to wear something rare.&rdquo;</em>
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gold-500/60" />
            <span
              className="font-sans text-ivory/65"
              style={{fontSize: '0.625rem', letterSpacing: '0.2em', textTransform: 'uppercase'}}
            >
              Bleu Amoure
            </span>
            <div className="h-px w-12 bg-gold-500/60" />
          </div>
        </div>
      </div>

      {/* ── Panel 2: Full bleed — The material ───────────────── */}
      <div className="relative h-[85vh] min-h-[560px] flex items-center">
        {/* Image — left half */}
        <div className="absolute inset-0 lg:right-1/2">
          <img
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&h=1200&fit=crop&q=95"
            alt="Gemstones"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-navy-950 via-navy-950/60 to-transparent lg:via-navy-950/20" />
        </div>

        {/* Dark overlay for mobile */}
        <div className="absolute inset-0 bg-navy-950/70 lg:hidden" />

        {/* Content */}
        <div className="relative z-10 container-bleu flex justify-end">
          <div className="max-w-lg">
            <div className="flex items-center gap-4 mb-10 justify-end">
              <span
                className="font-sans text-gold-500/70 text-[0.7rem] uppercase tracking-[0.3em]"
              >
                The Stone
              </span>
              <div className="h-px w-8 bg-gold-500/50" />
            </div>

            <h2
              className="font-serif text-ivory leading-[1.1] tracking-tight mb-8 text-right"
              style={{fontSize: 'clamp(2.25rem, 4vw, 4rem)'}}
            >
              We Trace Every
              <br />
              <em className="not-italic text-gold-300">Stone to Its Source.</em>
            </h2>

            <p
              className="text-ivory/65 font-sans font-light leading-relaxed mb-12 text-right ml-auto"
              style={{fontSize: '1rem', maxWidth: '38ch'}}
            >
              Beauty has no value if it comes at someone else's cost.
              Every gemstone we use is traceable, responsibly sourced,
              and chosen by someone who knows the difference.
            </p>

            <div className="flex justify-end">
              <Link
                to="/about#values"
                className="group inline-flex items-center gap-4"
              >
                <svg
                  width="20"
                  height="10"
                  viewBox="0 0 20 10"
                  fill="none"
                  className="text-ivory/60 group-hover:text-gold-400 group-hover:-translate-x-2 transition-all duration-300 rotate-180"
                >
                  <path
                    d="M0 5H18M13 1L18.5 5L13 9"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="font-sans text-ivory/70 group-hover:text-gold-300 border-b border-ivory/40 group-hover:border-gold-500/50 pb-px transition-all duration-300"
                  style={{fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
                >
                  Our Values
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}