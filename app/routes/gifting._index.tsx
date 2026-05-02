/**
 * /gifting — Bleu Amoure
 *
 * PHILOSOPHY:
 * This is not a gift guide. It is not "top picks for her."
 * It does not say "free shipping on gifts."
 *
 * It is a meditation on what it means to give someone
 * a piece of jewelry — and why that act is unlike any other.
 *
 * The page does not beg. It does not justify.
 * It simply presents a world worth entering.
 *
 * Structure:
 *   1. Hero — what a gift of jewelry actually is
 *   2. Philosophy strip — one sentence, no decoration
 *   3. By Occasion — 4 full-height editorial cards
 *   4. By Budget — 4 prose cards, no prices as labels
 *   5. The Packaging — dark panel, what arrives and why
 *   6. The Note — we write it, you sign it
 *   7. Gift Cards — dark panel, quiet denominations
 */

import {useState} from 'react';
import {Link} from 'react-router';
import {cn} from '~/lib/utils';

// ── Occasion cards ────────────────────────────────────────────────────────────

const OCCASIONS = [
  {
    title: 'The Wedding',
    sub: 'For the bride, the mother, the best friend.',
    note: 'Bridal sets · Maangtika · Statement chokers',
    href: '/collections/ethnic-bridal',
    image:
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=1200&fit=crop&crop=center&q=95',
  },
  {
    title: 'A Birthday',
    sub: 'The one that deserves more than a card.',
    note: 'Everyday earrings · Rings · Silver pieces',
    href: '/collections/all?filter=bestseller',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&h=1200&fit=crop&crop=center&q=95',
  },
  {
    title: 'An Anniversary',
    sub: 'For the love that has grown quieter and deeper.',
    note: 'Kundan sets · Polki bangles · Heritage necklaces',
    href: '/collections/kundan',
    image:
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900&h=1200&fit=crop&crop=center&q=95',
  },
  {
    title: 'Just Because',
    sub: 'The best reason of all.',
    note: 'Silver rings · Minimal chains · Everyday pieces',
    href: '/collections/silver',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&h=1200&fit=crop&crop=center&q=95',
  },
];

// ── Budget guides ─────────────────────────────────────────────────────────────

const BUDGETS = [
  {
    range: 'Under ₹10,000',
    label: 'A considered gesture.',
    body: 'Silver filigree rings, temple earrings, delicate anklets. Pieces that show you thought about it — because you did.',
    href: '/collections/all?price=under-10k',
  },
  {
    range: '₹10,000 – ₹25,000',
    label: 'Something they will keep.',
    body: 'Temple jhumkas, polki earrings, kundan maangtika. Pieces that earn a place in the collection and stay there.',
    href: '/collections/all?price=10k-25k',
  },
  {
    range: '₹25,000 – ₹50,000',
    label: 'A moment they will remember.',
    body: 'Polki bangles, navratna pendants, kundan sets. Pieces that mark an occasion without announcing it.',
    href: '/collections/all?price=25k-50k',
  },
  {
    range: 'Above ₹50,000',
    label: 'An heirloom.',
    body: 'Complete bridal sets, royal kundan chokers, statement necklaces. Jewelry that outlasts the occasion it was given for.',
    href: '/collections/all?price=above-50k',
  },
];

// ── Gift card denominations ───────────────────────────────────────────────────

const DENOMINATIONS = ['₹5,000', '₹10,000', '₹25,000', '₹50,000', 'Custom'];

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({children, light = false}: {children: string; light?: boolean}) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className={`h-px w-8 ${light ? 'bg-gold-400/40' : 'bg-gold-500/50'}`} />
      <span
        className={`font-sans ${light ? 'text-gold-400/60' : 'text-gold-600'}`}
        style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
      >
        {children}
      </span>
    </div>
  );
}

function OccasionCard({
  occasion,
  index,
}: {
  occasion: (typeof OCCASIONS)[0];
  index: number;
}) {
  return (
    <Link
      to={occasion.href}
      className="group relative overflow-hidden rounded-2xl block"
      style={{
        aspectRatio: '3/4',
        animation: 'cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 80}ms`,
      }}
    >
      {/* Image */}
      <img
        src={occasion.image}
        alt={occasion.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.05]"
        style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(to top, rgba(10,22,40,0.95) 0%, rgba(10,22,40,0.3) 50%, rgba(10,22,40,0.05) 100%)',
        }}
      />

      {/* Gold slide-in line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
        <div
          className="-translate-x-full group-hover:translate-x-0 h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 transition-transform duration-500"
          style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
        />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-7">
        {/* Occasion hint — appears on hover */}
        <p
          className="font-sans text-gold-400/0 group-hover:text-gold-400/80 transition-all duration-400 mb-3 -translate-y-1 group-hover:translate-y-0"
          style={{fontSize: '0.7rem', letterSpacing: '0.1em', transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
        >
          {occasion.note}
        </p>

        <h3
          className="font-serif text-ivory font-light tracking-tight mb-2 group-hover:text-gold-200 transition-colors duration-300"
          style={{fontSize: 'clamp(1.25rem, 2vw, 1.625rem)', lineHeight: 1.15}}
        >
          {occasion.title}
        </h3>
        <p
          className="font-sans text-ivory/55 leading-relaxed"
          style={{fontSize: '0.8125rem'}}
        >
          {occasion.sub}
        </p>
      </div>
    </Link>
  );
}

function BudgetCard({
  budget,
  index,
}: {
  budget: (typeof BUDGETS)[0];
  index: number;
}) {
  return (
    <Link
      to={budget.href}
      className="group flex flex-col p-8 rounded-2xl border border-pearl bg-ivory hover:border-gold-500/30 hover:shadow-luxury transition-all duration-400"
      style={{
        animation: 'cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 70}ms`,
      }}
    >
      {/* Range label */}
      <span
        className="font-sans font-medium text-navy-900 mb-4"
        style={{fontSize: '0.8rem', letterSpacing: '0.08em'}}
      >
        {budget.range}
      </span>

      {/* Gold rule — expands on hover */}
      <div className="h-px mb-6 bg-gradient-to-r from-gold-500 to-transparent transition-all duration-500"
        style={{width: '2rem'}}
        ref={(el) => {
          if (!el) return;
          el.parentElement?.addEventListener('mouseenter', () => { el.style.width = '3.5rem'; });
          el.parentElement?.addEventListener('mouseleave', () => { el.style.width = '2rem'; });
        }}
      />

      {/* Label */}
      <p
        className="font-serif text-navy-900 font-light mb-4"
        style={{fontSize: 'clamp(1.1rem, 1.5vw, 1.375rem)', lineHeight: 1.2}}
      >
        {budget.label}
      </p>

      {/* Body */}
      <p
        className="font-sans text-ink-soft font-light leading-relaxed flex-1 mb-7"
        style={{fontSize: '0.875rem', lineHeight: 1.8}}
      >
        {budget.body}
      </p>

      {/* CTA arrow */}
      <div className="flex items-center gap-2 text-gold-700 group-hover:gap-3.5 transition-all duration-300">
        <span
          className="font-sans"
          style={{fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
        >
          Browse
        </span>
        <svg
          width="16"
          height="8"
          viewBox="0 0 16 8"
          fill="none"
          className="group-hover:translate-x-1 transition-transform duration-300"
        >
          <path
            d="M0 4H14M10 1L14.5 4L10 7"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </Link>
  );
}

// ── Gift card denominations component ─────────────────────────────────────────

function GiftCardSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-5">
        {DENOMINATIONS.map((amt) => (
          <button
            key={amt}
            onClick={() => setSelected(selected === amt ? null : amt)}
            className={cn(
              'px-6 py-3 rounded-xl border font-sans font-medium transition-all duration-300',
              selected === amt
                ? 'bg-gold-500 border-gold-500 text-navy-900'
                : 'border-gold-500/30 text-ivory/65 hover:border-gold-500/70 hover:text-gold-300',
            )}
            style={{fontSize: '0.875rem'}}
          >
            {amt}
          </button>
        ))}
      </div>

      {selected && (
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            className="flex-1 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
            style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
          >
            Send Digitally
          </button>
          <button
            className="flex-1 py-4 border border-gold-500/30 hover:border-gold-500/60 text-ivory hover:bg-gold-500/10 rounded-xl font-sans font-medium tracking-wider uppercase transition-all duration-300"
            style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
          >
            In Gift Packaging
          </button>
        </div>
      )}

      <p
        className="mt-4 font-sans text-ivory/20"
        style={{fontSize: '0.725rem', letterSpacing: '0.06em'}}
      >
        Gift cards never expire. Redeemable on all pieces.
      </p>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Gifting() {
  return (
    <div className="min-h-screen bg-ivory">

      {/* ─────────────────────────────────────────────────────────────
          1. HERO
          Full-bleed. Text bottom-left. One line that lands.
          ───────────────────────────────────────────────────────────── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{height: 'clamp(520px, 68vh, 820px)'}}
      >
        <img
          src="https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=2400&h=1200&fit=crop&crop=center&q=95"
          alt="Gifting at Bleu Amoure"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
          style={{animation: 'heroZoom 10s cubic-bezier(0.16,1,0.3,1) both'}}
        />

        {/* Left-heavy gradient — text lives on the left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(10,22,40,0.96) 0%, rgba(10,22,40,0.55) 40%, rgba(10,22,40,0.1) 100%)',
          }}
        />

        {/* Content */}
        <div
          className="relative z-10 container-bleu pb-16 lg:pb-24"
          style={{animation: 'heroEnter 1s cubic-bezier(0.16,1,0.3,1) 0.1s both'}}
        >
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-7">
              <div className="h-px w-8 bg-gold-500/50" />
              <span
                className="font-sans text-gold-400/80"
                style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
              >
                Gifting
              </span>
            </div>

            {/* Headline — two lines, second in gold */}
            <h1
              className="font-serif text-ivory font-light leading-[1.08] tracking-tight mb-7"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5.25rem)',
                textShadow: '0 2px 24px rgba(10,22,40,0.4)',
              }}
            >
              A gift of jewelry
              <br />
              is a gift of{' '}
              <em className="not-italic text-gold-300">memory.</em>
            </h1>

            <p
              className="text-ivory/50 font-sans font-light leading-relaxed"
              style={{fontSize: 'clamp(0.9rem, 1.5vw, 1.0625rem)', maxWidth: '40ch', lineHeight: 1.8}}
            >
              Long after the occasion has passed, the piece remains.
              That is the weight — and the privilege — of giving jewelry.
            </p>
          </div>
        </div>

        <style>{`
          @keyframes heroZoom {
            from { transform: scale(1.06); }
            to   { transform: scale(1); }
          }
          @keyframes heroEnter {
            from { opacity: 0; transform: translateY(18px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes cardEnter {
            from { opacity: 0; transform: translateY(14px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. PHILOSOPHY STRIP
          One sentence. No decoration. No justification.
          ───────────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-pearl">
        <div className="container-bleu py-10 lg:py-12">
          <p
            className="font-serif text-navy-900/55 font-light italic leading-relaxed"
            style={{fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: '70ch'}}
          >
            &ldquo;We gift things we want to say but cannot quite find the words for.
            Jewelry says it without speaking — and says it again, every time it is worn.&rdquo;
          </p>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. BY OCCASION
          Editorial cards. Not product grids. Full height images.
          ───────────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="container-bleu">
          {/* Header */}
          <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
            <div>
              <SectionLabel>By Occasion</SectionLabel>
              <h2
                className="font-serif text-navy-900 font-light tracking-tight"
                style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)', lineHeight: 1.1}}
              >
                What is the moment?
              </h2>
            </div>

            <Link
              to="/collections"
              className="hidden sm:flex items-center gap-3 group pb-1"
            >
              <span
                className="font-sans text-ink-muted group-hover:text-gold-700 border-b border-ink-muted/30 group-hover:border-gold-500/50 pb-px transition-all"
                style={{fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
              >
                Browse All Collections
              </span>
              <svg
                width="16"
                height="8"
                viewBox="0 0 16 8"
                fill="none"
                className="text-ink-muted group-hover:text-gold-600 group-hover:translate-x-1 transition-all duration-300"
              >
                <path
                  d="M0 4H14M10 1L14.5 4L10 7"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* Cards — 4 col desktop, 2 col tablet, 1 col mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {OCCASIONS.map((occ, i) => (
              <OccasionCard key={occ.title} occasion={occ} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. BY BUDGET
          Prose cards. Not price tags. Each range is a feeling.
          ───────────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ivory-dark border-y border-pearl">
        <div className="container-bleu">
          <div className="mb-14">
            <SectionLabel>By Budget</SectionLabel>
            <h2
              className="font-serif text-navy-900 font-light tracking-tight"
              style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)', lineHeight: 1.1}}
            >
              Every price has the right piece.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUDGETS.map((budget, i) => (
              <BudgetCard key={budget.range} budget={budget} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. THE PACKAGING
          Dark panel. What arrives matters as much as what's inside.
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-navy-950 py-24 lg:py-32">
        <div className="container-bleu">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1000&h=1000&fit=crop&crop=center&q=90"
                alt="Bleu Amoure gift packaging"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Subtle corner gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(10,22,40,0.25) 0%, transparent 60%)',
                }}
              />
            </div>

            {/* Content */}
            <div>
              <SectionLabel light>The Packaging</SectionLabel>

              <h2
                className="font-serif text-ivory font-light leading-tight tracking-tight mb-8"
                style={{fontSize: 'clamp(1.875rem, 3vw, 3.25rem)'}}
              >
                How it arrives
                <br />
                <em className="not-italic text-gold-300">is part of the gift.</em>
              </h2>

              <div
                className="font-sans text-ivory/50 font-light leading-relaxed space-y-5 mb-10"
                style={{fontSize: '1rem', lineHeight: 1.85}}
              >
                <p>
                  Every order arrives in our navy gift box — weighted, matte, with
                  a gold-embossed Bleu Amoure on the lid. Inside: a velvet pouch for
                  the piece, a care card written in full sentences, and tissue that
                  takes a moment to unfold.
                </p>
                <p>
                  None of this costs extra. We believe the moment of opening is part
                  of what you are giving.
                </p>
              </div>

              {/* Feature grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {n: 'Navy Gift Box',    d: 'Weighted, matte, reusable'},
                  {n: 'Velvet Pouch',     d: 'For ongoing storage'},
                  {n: 'Handwritten Note', d: 'We write it, you sign it'},
                  {n: 'Care Card',        d: 'Full sentences, not bullet points'},
                ].map((f) => (
                  <div
                    key={f.n}
                    className="p-4 rounded-xl bg-white/[0.04] border border-gold-500/10 hover:border-gold-500/20 transition-colors"
                  >
                    <p
                      className="font-sans font-medium text-ivory mb-1"
                      style={{fontSize: '0.8rem'}}
                    >
                      {f.n}
                    </p>
                    <p
                      className="font-sans text-ivory/30"
                      style={{fontSize: '0.75rem'}}
                    >
                      {f.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. THE NOTE
          We write it. You sign it. This section has no CTA button.
          The CTA is the idea itself.
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-ivory py-20 lg:py-28 border-b border-pearl">
        <div className="container-bleu">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left — the story */}
            <div>
              <SectionLabel>The Note</SectionLabel>

              <h2
                className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-8"
                style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)'}}
              >
                We write it.
                <br />
                <em className="not-italic text-gold-600">You sign it.</em>
              </h2>

              <div
                className="font-sans text-ink-soft font-light leading-relaxed space-y-5 mb-10"
                style={{fontSize: '1rem', lineHeight: 1.85}}
              >
                <p>
                  Tell us what you want to say — the occasion, the relationship, one
                  thing about the person you are giving it to. We will write a note in
                  full sentences. Not a template. A note.
                </p>
                <p>
                  It will be handwritten on proper paper, folded once, and placed in
                  the box before it is sealed. You can add it at checkout.
                  There is no extra charge.
                </p>
                <p>
                  We do it because we believe the right words, written with care,
                  are part of what makes a gift of jewelry something more.
                </p>
              </div>

              <Link
                to="/collections"
                className="group inline-flex items-center gap-3"
              >
                <span
                  className="font-sans text-navy-900 border-b border-navy-900/30 group-hover:border-gold-500 group-hover:text-gold-700 pb-px transition-all duration-300"
                  style={{fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
                >
                  Start Choosing a Piece
                </span>
                <svg
                  width="18"
                  height="10"
                  viewBox="0 0 18 10"
                  fill="none"
                  className="text-navy-900/40 group-hover:text-gold-600 group-hover:translate-x-2 transition-all duration-300"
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

            {/* Right — example note card */}
            <div className="relative">
              {/* Decorative note preview */}
              <div
                className="bg-white rounded-2xl p-8 border border-pearl shadow-luxury"
                style={{transform: 'rotate(1.5deg)'}}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-6 h-6 rounded-full bg-navy-900 flex items-center justify-center">
                    <span
                      className="font-serif text-gold-400 font-light leading-none"
                      style={{fontSize: '0.75rem'}}
                    >
                      B
                    </span>
                  </div>
                  <span
                    className="font-sans text-ink-muted"
                    style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
                  >
                    Bleu Amoure · Handwritten
                  </span>
                </div>

                <div
                  className="font-serif text-navy-900/70 font-light leading-relaxed italic space-y-3"
                  style={{fontSize: '1rem', lineHeight: 1.75}}
                >
                  <p>
                    You have always known exactly who you are. This piece was chosen
                    for that reason — not for an occasion, but for the person.
                  </p>
                  <p>
                    With love, on your birthday and every day after.
                  </p>
                </div>

                {/* Signature line */}
                <div className="mt-7 pt-5 border-t border-pearl">
                  <div className="h-px w-24 bg-navy-900/15 mb-1" />
                  <p
                    className="font-sans text-ink-muted"
                    style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
                  >
                    Your signature goes here
                  </p>
                </div>
              </div>

              {/* Floating note underneath */}
              <div
                className="absolute -bottom-3 -right-3 w-full bg-ivory-dark rounded-2xl border border-pearl"
                style={{height: '100%', zIndex: -1, transform: 'rotate(-1deg)'}}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. GIFT CARDS
          Dark panel. When the choice belongs to them.
          Interactive denomination selector.
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-navy-950 py-24 lg:py-28">
        <div className="container-bleu">
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-8 py-16 lg:px-16 lg:py-20">

            {/* Background glow — right side */}
            <div
              className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
              }}
            />

            {/* Diamond pattern overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.02]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='%23C9A84C'/%3E%3C/svg%3E")`,
                backgroundSize: '40px 40px',
              }}
            />

            <div className="relative z-10 grid lg:grid-cols-2 gap-14 items-center">

              {/* Left — content */}
              <div>
                <SectionLabel light>Gift Cards</SectionLabel>

                <h2
                  className="font-serif text-ivory font-light leading-tight tracking-tight mb-6"
                  style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)'}}
                >
                  When the choice
                  <br />
                  <em className="not-italic text-gold-300">belongs to them.</em>
                </h2>

                <p
                  className="font-sans text-ivory/45 font-light leading-relaxed"
                  style={{fontSize: '1rem', lineHeight: 1.85, maxWidth: '38ch'}}
                >
                  Sometimes the greatest gift is letting someone choose the piece
                  that has always been theirs. Delivered digitally, or inside
                  our gift box — your choice.
                </p>
              </div>

              {/* Right — selector */}
              <div>
                <p
                  className="font-sans text-ivory/40 mb-5"
                  style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
                >
                  Choose a value
                </p>
                <GiftCardSelector />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}