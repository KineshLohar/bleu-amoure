/**
 * /gifting — Bleu Amoure
 *
 * PHILOSOPHY:
 * This is not a gift guide. Not "top picks for her."
 * It does not say "free shipping on gifts."
 *
 * It is a meditation on what it means to give someone
 * a piece of jewelry — and why that act is unlike any other.
 *
 * The page presents two paths:
 *   1. Pre-curated gift boxes — chosen by us, perfect as-is
 *   2. Custom gift builder  — chosen by you, built with intention
 *
 * Neither path sells. Both paths invite.
 *
 * Sections:
 *   1. Hero — what a gift of jewelry actually is
 *   2. Philosophy strip — one sentence, no decoration
 *   3. Curated Boxes — 6 editorial cards
 *   4. Custom Builder entry — the other path
 *   5. The Packaging — what arrives
 *   6. The Note — we write it, you sign it
 *   7. Gift Cards — when the choice belongs to them
 */

import {useState} from 'react';
import {Link, useLoaderData} from 'react-router';
import {ArrowRight, Sparkles} from 'lucide-react';
import {cn} from '~/lib/utils';
import {CURATED_BOXES, OCCASIONS, type CuratedBox} from '~/data/gift-data';
import {CuratedBoxCard, BoxDetailDrawer} from '~/components/gifting';
import type { Route } from './+types/gifting._index';
import { getGiftBoxes } from '~/lib/gift/gift.service.server';
import type { GiftBoxModel } from '~/lib/gift/gift.types';

export async function loader({
  context,
}: Route.LoaderArgs) {
  const giftBoxes =
    await getGiftBoxes(
      context,
    );

  return {
    giftBoxes,
  };
}

// ── Section label ─────────────────────────────────────────────────────────────

function SectionLabel({
  children,
  light = false,
}: {
  children: string;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div
        className={`h-px w-8 ${light ? 'bg-gold-400/40' : 'bg-gold-500/50'}`}
      />
      <span
        className={`font-sans ${light ? 'text-gold-400/60' : 'text-gold-600'}`}
        style={{
          fontSize: '0.6rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
        }}
      >
        {children}
      </span>
    </div>
  );
}

// ── Gift card denomination selector ──────────────────────────────────────────

function GiftCardSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6">
        {['₹5,000', '₹10,000', '₹25,000', '₹50,000', 'Custom'].map((amt) => (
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
        <div
          className="flex flex-col sm:flex-row gap-3"
          style={{animation: 'fadeIn 0.3s ease both'}}
        >
          <button
            className="flex-1 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
            style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
          >
            Send Digitally
          </button>
          <button
            className="flex-1 py-4 border border-gold-500/30 hover:border-gold-500/60 text-ivory hover:bg-gold-500/10 rounded-xl font-sans transition-all duration-300"
            style={{fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}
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
  const {giftBoxes} =useLoaderData<typeof loader>();

console.log("GIFT BOX", giftBoxes);


  const [activeBox, setActiveBox] = useState<GiftBoxModel | null>(null);
  const [activeOccasion, setActiveOccasion] = useState<string>('all');

  // Filter boxes by occasion tab
  // const filteredBoxes =
  //   activeOccasion === 'all'
  //     ? CURATED_BOXES
  //     : CURATED_BOXES.filter(
  //         (b) =>
  //           b.occasion.toLowerCase() === activeOccasion 
  //         // || b.tags.includes(activeOccasion),
  //       );

  const filteredBoxes =
  activeOccasion === 'all'
    ? giftBoxes.filter(
        (box) =>
          box.featured,
      )
    : giftBoxes.filter(
        (box) =>
          box.featured &&
          box.occasion
            .toLowerCase() ===
            activeOccasion,
      );

  return (
    <>
      <div className="min-h-screen bg-ivory">

        {/* ──────────────────────────────────────────────────────────────
            1. HERO
            Full-bleed. Text bottom-left. One line.
            ────────────────────────────────────────────────────────────── */}
        <section
          className="relative flex items-end overflow-hidden"
          style={{height: 'clamp(540px, 70vh, 860px)'}}
        >
          <img
            src="https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=2400&h=1200&fit=crop&crop=center&q=95"
            alt="Gifting at Bleu Amoure"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
            style={{animation: 'heroZoom 10s cubic-bezier(0.16,1,0.3,1) both'}}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.5) 45%, rgba(10,22,40,0.1) 100%)',
            }}
          />

          <div
            className="relative z-10 container-bleu pb-16 lg:pb-28"
            style={{animation: 'heroEnter 1s cubic-bezier(0.16,1,0.3,1) 0.1s both'}}
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-7">
                <div className="h-px w-8 bg-gold-500/50" />
                <span
                  className="font-sans text-gold-400/80"
                  style={{
                    fontSize: '0.6rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                  }}
                >
                  Gifting
                </span>
              </div>

              <h1
                className="font-serif text-ivory font-light leading-[1.08] tracking-tight mb-7"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                  textShadow: '0 2px 24px rgba(10,22,40,0.4)',
                }}
              >
                A gift of jewelry
                <br />
                is a gift of{' '}
                <em className="not-italic text-gold-300">memory.</em>
              </h1>

              <p
                className="text-ivory/50 font-sans font-light leading-relaxed mb-10"
                style={{
                  fontSize: 'clamp(0.9rem, 1.5vw, 1.0625rem)',
                  maxWidth: '42ch',
                  lineHeight: 1.8,
                }}
              >
                Long after the occasion has passed, the piece remains.
                That is the weight — and the privilege — of giving jewelry.
              </p>

              {/* Two entry points */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#curated"
                  className="group inline-flex items-center gap-3"
                >
                  <span
                    className="font-sans text-ivory border-b border-ivory/30 group-hover:border-gold-400 group-hover:text-gold-300 pb-px transition-all duration-300"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Browse Gift Boxes
                  </span>
                  <svg
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    className="text-ivory/40 group-hover:text-gold-400 group-hover:translate-x-2 transition-all duration-300"
                  >
                    <path
                      d="M0 5H16M12 1L17 5L12 9"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                <span className="hidden sm:block text-ivory/20 self-center">
                  or
                </span>

                <Link
                  to="/gifting/build"
                  className="group inline-flex items-center gap-3"
                >
                  <span
                    className="font-sans text-gold-300 border-b border-gold-300/40 group-hover:border-gold-400 pb-px transition-all duration-300"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Build Your Own Gift
                  </span>
                  <Sparkles
                    size={14}
                    className="text-gold-400 group-hover:scale-110 transition-transform"
                  />
                </Link>
              </div>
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
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(6px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </section>

        {/* ──────────────────────────────────────────────────────────────
            2. PHILOSOPHY STRIP
            ────────────────────────────────────────────────────────────── */}
        <div className="bg-white border-b border-pearl">
          <div className="container-bleu py-10 lg:py-12">
            <p
              className="font-serif text-navy-900/55 font-light italic leading-relaxed"
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                maxWidth: '70ch',
              }}
            >
              &ldquo;We gift things we want to say but cannot quite find the
              words for. Jewelry says it without speaking — and says it again,
              every time it is worn.&rdquo;
            </p>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────────
            3. CURATED GIFT BOXES
            ────────────────────────────────────────────────────────────── */}
        <section id="curated" className="py-20 lg:py-28 bg-ivory">
          <div className="container-bleu">

            {/* Header */}
            <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
              <div>
                <SectionLabel>Curated Gift Boxes</SectionLabel>
                <h2
                  className="font-serif text-navy-900 font-light tracking-tight"
                  style={{
                    fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)',
                    lineHeight: 1.1,
                  }}
                >
                  Chosen by us.
                  <br />
                  <em className="not-italic text-gold-600">
                    Perfect as they are.
                  </em>
                </h2>
              </div>

              {/* Occasion filter tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  {id: 'all', label: 'All'},
                  ...OCCASIONS.map((o) => ({id: o.id, label: o.label})),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveOccasion(tab.id)}
                    className={cn(
                      'px-4 py-2 rounded-full font-sans transition-all duration-200',
                      activeOccasion === tab.id
                        ? 'bg-navy-900 text-ivory'
                        : 'border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
                    )}
                    style={{fontSize: '0.8rem'}}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cards grid */}
            {filteredBoxes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {filteredBoxes.map((box, i) => (
                  <CuratedBoxCard
                    key={box.id}
                    box={box}
                    index={i}
                    onView={setActiveBox}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p
                  className="font-serif text-navy-900/50 font-light italic"
                  style={{fontSize: '1.25rem'}}
                >
                  No gift boxes for this occasion yet.
                </p>
                <button
                  onClick={() => setActiveOccasion('all')}
                  className="mt-4 font-sans text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all text-sm tracking-wider uppercase"
                >
                  View All Boxes
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────
            4. BUILD YOUR OWN — the other path
            ────────────────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-28 bg-ivory-dark border-y border-pearl">
          <div className="container-bleu">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

              {/* Left — image collage */}
              <div className="relative">
                <div
                  className="grid grid-cols-2 gap-3"
                  style={{aspectRatio: '4/3'}}
                >
                  <div className="relative rounded-2xl overflow-hidden row-span-2">
                    <img
                      src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&h=900&fit=crop&q=90"
                      alt="Jewelry piece"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop&q=90"
                      alt="Jewelry piece"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop&q=90"
                      alt="Jewelry piece"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Floating step count pill */}
                <div
                  className="absolute -bottom-4 -right-4 bg-navy-900 text-ivory rounded-2xl px-5 py-4 shadow-luxury"
                  style={{minWidth: '140px'}}
                >
                  <p
                    className="font-sans text-gold-400/70 mb-1"
                    style={{fontSize: '0.6rem', letterSpacing: '0.2em'}}
                  >
                    5 SIMPLE STEPS
                  </p>
                  <p
                    className="font-serif text-ivory font-light"
                    style={{fontSize: '1.125rem'}}
                  >
                    Build your
                    <br />
                    perfect gift.
                  </p>
                </div>
              </div>

              {/* Right — content */}
              <div>
                <SectionLabel>Custom Gift Builder</SectionLabel>

                <h2
                  className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-6"
                  style={{
                    fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)',
                  }}
                >
                  Or build it
                  <br />
                  <em className="not-italic text-gold-600">yourself.</em>
                </h2>

                <p
                  className="font-sans text-ink-soft font-light leading-relaxed mb-8"
                  style={{fontSize: '1rem', lineHeight: 1.85}}
                >
                  Choose the pieces, the packaging, and the words.
                  We build it into a single gift and add it to your cart.
                  The whole process takes five minutes.
                </p>

                {/* Steps preview */}
                <div className="space-y-3 mb-10">
                  {[
                    {n: '01', label: 'Choose the occasion'},
                    {n: '02', label: 'Select your jewelry pieces'},
                    {n: '03', label: 'Choose the packaging style'},
                    {n: '04', label: 'Write a message (optional)'},
                    {n: '05', label: 'Review and add to cart'},
                  ].map((step) => (
                    <div key={step.n} className="flex items-center gap-4">
                      <span
                        className="font-sans text-gold-500/60 font-medium flex-shrink-0"
                        style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {step.n}
                      </span>
                      <div className="h-px flex-1 bg-pearl" />
                      <span
                        className="font-sans text-ink-soft"
                        style={{fontSize: '0.875rem'}}
                      >
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/gifting/build"
                  className="group inline-flex items-center gap-3"
                >
                  <span
                    className="font-sans text-navy-900 border-b border-navy-900/30 group-hover:border-gold-500 group-hover:text-gold-700 pb-px transition-all duration-300"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Start Building
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-navy-900/40 group-hover:text-gold-600 group-hover:translate-x-2 transition-all duration-300"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────
            5. THE PACKAGING — dark panel
            ────────────────────────────────────────────────────────────── */}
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
                  <em className="not-italic text-gold-300">
                    is part of the gift.
                  </em>
                </h2>

                <div
                  className="font-sans text-ivory/50 font-light leading-relaxed space-y-5 mb-10"
                  style={{fontSize: '1rem', lineHeight: 1.85}}
                >
                  <p>
                    Every order arrives in our navy gift box — weighted, matte,
                    with a gold-embossed Bleu Amoure on the lid. Inside: a
                    velvet pouch for each piece, a care card written in full
                    sentences, and tissue that takes a moment to unfold.
                  </p>
                  <p>
                    None of this costs extra. We believe the moment of opening
                    is part of what you are giving.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    {n: 'Navy Gift Box',    d: 'Weighted, matte, reusable'},
                    {n: 'Velvet Pouch',     d: 'Per piece, for storage'},
                    {n: 'Handwritten Note', d: 'We write it, you sign it'},
                    {n: 'Care Card',        d: 'Full instructions, not bullets'},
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

        {/* ──────────────────────────────────────────────────────────────
            6. THE NOTE
            ────────────────────────────────────────────────────────────── */}
        <section className="bg-ivory py-20 lg:py-28 border-b border-pearl">
          <div className="container-bleu">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-start">

              {/* Left */}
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
                    Tell us what you want to say — the occasion, the
                    relationship, one thing about the person you are giving it
                    to. We will write a note in full sentences. Not a template.
                    A note.
                  </p>
                  <p>
                    It will be handwritten on proper paper, folded once, and
                    placed in the box before it is sealed. Add it at checkout.
                    No extra charge.
                  </p>
                </div>

                <Link
                  to="/gifting/build"
                  className="group inline-flex items-center gap-3"
                >
                  <span
                    className="font-sans text-navy-900 border-b border-navy-900/30 group-hover:border-gold-500 group-hover:text-gold-700 pb-px transition-all duration-300"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Build a Gift with a Note
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-navy-900/40 group-hover:text-gold-600 group-hover:translate-x-2 transition-all duration-300"
                  />
                </Link>
              </div>

              {/* Right — note card preview */}
              <div className="relative">
                <div
                  className="bg-white rounded-2xl p-8 lg:p-10 border border-pearl shadow-luxury"
                  style={{transform: 'rotate(1.5deg)'}}
                >
                  {/* BA mark */}
                  <div className="flex items-center gap-3 mb-7">
                    <div className="w-7 h-7 rounded-full bg-navy-900 flex items-center justify-center">
                      <span
                        className="font-serif text-gold-400 font-light leading-none"
                        style={{fontSize: '0.8rem'}}
                      >
                        B
                      </span>
                    </div>
                    <span
                      className="font-sans text-navy-900 font-medium"
                      style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
                    >
                      Bleu Amoure
                    </span>
                  </div>

                  <div className="h-px w-12 bg-gradient-to-r from-gold-500 to-transparent mb-7" />

                  <p
                    className="font-serif text-navy-900/65 font-light italic leading-relaxed"
                    style={{fontSize: '1.0625rem', lineHeight: 1.8}}
                  >
                    &ldquo;You have always known exactly who you are. This piece
                    was chosen for that reason — not for an occasion, but for
                    the person.&rdquo;
                  </p>

                  <div className="mt-8 pt-5 border-t border-pearl">
                    <div className="h-px w-24 bg-navy-900/12 mb-1.5" />
                    <p
                      className="font-sans text-ink-muted"
                      style={{fontSize: '0.7rem', letterSpacing: '0.08em'}}
                    >
                      Your signature here
                    </p>
                  </div>
                </div>

                {/* Shadow card */}
                <div
                  className="absolute inset-0 rounded-2xl bg-ivory-dark border border-pearl -z-10"
                  style={{transform: 'rotate(-1deg) translate(6px, 8px)'}}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────
            7. GIFT CARDS
            ────────────────────────────────────────────────────────────── */}
        <section className="bg-navy-950 py-24 lg:py-28">
          <div className="container-bleu">
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-8 py-16 lg:px-16 lg:py-20">

              {/* Ambient glow */}
              <div
                className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
                }}
              />

              {/* Diamond pattern */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.025]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='%23C9A84C'/%3E%3C/svg%3E")`,
                  backgroundSize: '40px 40px',
                }}
              />

              <div className="relative z-10 grid lg:grid-cols-2 gap-14 items-center">

                {/* Left */}
                <div>
                  <SectionLabel light>Gift Cards</SectionLabel>

                  <h2
                    className="font-serif text-ivory font-light leading-tight tracking-tight mb-6"
                    style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)'}}
                  >
                    When the choice
                    <br />
                    <em className="not-italic text-gold-300">
                      belongs to them.
                    </em>
                  </h2>

                  <p
                    className="font-sans text-ivory/45 font-light leading-relaxed"
                    style={{
                      fontSize: '1rem',
                      lineHeight: 1.85,
                      maxWidth: '38ch',
                    }}
                  >
                    Sometimes the greatest gift is letting someone choose the
                    piece that has always been theirs. Delivered digitally, or
                    inside our gift box — your choice.
                  </p>
                </div>

                {/* Right — selector */}
                <div>
                  <p
                    className="font-sans text-ivory/40 mb-5"
                    style={{
                      fontSize: '0.7rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                    }}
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

      {/* ── Box Detail Drawer (rendered outside main flow) ─────────── */}
      <BoxDetailDrawer box={activeBox} onClose={() => setActiveBox(null)} />
    </>
  );
}