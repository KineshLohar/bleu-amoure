

import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { BoxDetailDrawer, CuratedBoxCard } from '~/components/gifting';
import { OCCASIONS } from '~/data/gift-data';
import { getGiftBoxes } from '~/lib/gift/gift.service.server';
import type { GiftBoxModel } from '~/lib/gift/gift.types';
import { cn } from '~/lib/utils';
import type { Route } from './+types/gifting._index';

export async function loader({ context }: Route.LoaderArgs) {
  const giftBoxes = await getGiftBoxes(context);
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
    <div className="flex items-center gap-4 mb-4">
      <div
        className={`h-px w-10 ${light ? 'bg-gold-400/40' : 'bg-gold-500/50'}`}
      />
      <span
        className={`font-sans tracking-widest ${light ? 'text-gold-400/60' : 'text-gold-600'}`}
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

function OccasionFilter({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  const tabs = [{ id: 'all', label: 'All Occasions' }, ...OCCASIONS.map((o) => ({ id: o.id, label: o.label }))];
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="flex gap-1 overflow-x-auto scrollbar-hide pb-0.5"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex-shrink-0 relative px-5 py-2.5 font-sans transition-all duration-300 rounded-full cursor-pointer',
              isActive
                ? 'text-white bg-navy-900'
                : 'text-ink-muted hover:text-navy-900',
            )}
            style={{ fontSize: '0.8125rem' }}
          >
            {tab.label}
            {/* Gold underline indicator */}
            {/* {isActive && (
              <span
                className="absolute bottom-0 left-4 right-4 h-[1.5px] rounded-full bg-gold-500"
                style={{ animation: 'slideIn 0.25s ease both' }}
              />
            )} */}
          </button>
        );
      })}
    </div>
  );
}

// ── Gift card denomination selector ──────────────────────────────────────────

function GiftCardSelector() {
  const [selected, setSelected] = useState<string | null>(null);
  const amounts = ['₹5,000', '₹10,000', '₹25,000', '₹50,000', 'Custom'];
  return (
    <div>
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        {amounts.map((amt) => {
          const isSelected = selected === amt;
          return (
            <button
              key={amt}
              onClick={() => setSelected(isSelected ? null : amt)}
              className={cn(
                'relative py-3.5 rounded-xl border font-sans font-medium transition-all duration-300 overflow-hidden',
                isSelected
                  ? 'border-gold-500 text-navy-900 bg-gold-500 shadow-gold-sm'
                  : 'border-gold-500/25 text-ivory/60 hover:border-gold-500/60 hover:text-ivory hover:bg-white/5',
              )}
              style={{ fontSize: '0.875rem' }}
            >
              {amt}
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          'transition-all duration-400 overflow-hidden',
          selected ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0',
        )}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
      >
        <div className="flex flex-col sm:flex-row gap-3 pb-1">
          <button
            className="flex-1 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
            style={{ fontSize: '0.7rem', letterSpacing: '0.15em' }}
          >
            Send Digitally
          </button>
          <button
            className="flex-1 py-4 border border-gold-500/35 hover:border-gold-500/70 text-ivory hover:bg-gold-500/8 rounded-xl font-sans transition-all duration-300"
            style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
          >
            In Gift Packaging
          </button>
        </div>
      </div>

      <p
        className="mt-4 font-sans text-ivory/20"
        style={{ fontSize: '0.725rem', letterSpacing: '0.06em' }}
      >
        Gift cards never expire. Redeemable on all pieces.
      </p>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Gifting() {
  const { giftBoxes } = useLoaderData<typeof loader>();
  const [activeBox, setActiveBox] = useState<GiftBoxModel | null>(null);
  const [activeOccasion, setActiveOccasion] = useState<string>('all');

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
          style={{ height: 'clamp(540px, 70vh, 860px)' }}
        >
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop&crop=center&q=90"
            alt="Gifting at Bleu Amoure"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ animation: 'heroZoom 10s cubic-bezier(0.16,1,0.3,1) both' }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.5) 45%, rgba(10,22,40,0.1) 100%)',
            }}
          />

          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,22,40,0.35) 0%, transparent 45%)',
            }}
          />

          {/* Top-right subtle badge */}
          {/* <div className="absolute top-8 right-8 hidden lg:flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/8 backdrop-blur-md border border-white/12">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span
              className="font-sans text-ivory/70"
              style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}
            >
              Handcrafted Gifting
            </span>
          </div> */}

          <div
            className="relative z-10 container-bleu pb-16 lg:pb-28"
            style={{ animation: 'heroEnter 1s cubic-bezier(0.16,1,0.3,1) 0.1s both' }}
          >
            <div className="max-w-3xl">
              {/* <SectionLabel light>Gifting</SectionLabel> */}
              <h1
                className="font-serif text-ivory font-light leading-[1.08] tracking-tight mb-7"
                style={{
                  fontSize: 'clamp(2.3rem, 6vw, 3.5rem)',
                  textShadow: '0 2px 24px rgba(10,22,40,0.4)',
                }}
              >
                A gift of jewelry
                <br />
                is a gift of{' '}
                <em className="not-italic text-gold-300">memory.</em>
              </h1>

              <p
                className="text-ivory/60 font-sans font-light leading-relaxed mb-8"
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
                <Link
                  to="#curated"
                  className="group flex items-center gap-3"
                >
                  <div className="w-11 h-11 rounded-full border border-ivory/25 group-hover:border-gold-400/60 bg-white/6 group-hover:bg-gold-500/10 flex items-center justify-center transition-all duration-300">
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" className="text-ivory/70 group-hover:text-gold-300 transition-colors">
                      <path d="M0 4H12M8.5 1L13 4L8.5 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span
                    className="font-sans text-ivory/75 group-hover:text-gold-300 transition-colors duration-300"
                    style={{ fontSize: '0.775rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
                  >
                    Browse Gift Boxes
                  </span>
                </Link>


                <span className="hidden sm:block text-ivory/30 self-center">
                  or
                </span>

                <Link
                  to="/gifting/build"
                  className="group flex items-center gap-3"
                >
                  <div className="w-11 h-11 rounded-full border border-gold-400/40 group-hover:border-gold-400/80 bg-gold-500/10 group-hover:bg-gold-500/20 flex items-center justify-center transition-all duration-300">
                    <Sparkles size={14} className="text-gold-400" />
                  </div>
                  <span
                    className="font-sans text-gold-300/90 group-hover:text-gold-300 transition-colors"
                    style={{fontSize: '0.775rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
                  >
                    Build Your Own
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        </section>

        {/* ──────────────────────────────────────────────────────────────
            2. PHILOSOPHY STRIP
            ────────────────────────────────────────────────────────────── */}
        <div className="bg-white">
          <div className="container-bleu py-14 lg:py-16-">
            <div className="max-w-3xl mx-auto text-center">
              {/* Gem ornament */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500/40" />
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1.5L9.5 6H14L10.5 8.5L12 13L8 10.5L4 13L5.5 8.5L2 6H6.5L8 1.5Z"
                    stroke="rgba(201,168,76,0.6)"
                    strokeWidth="0.75"
                    fill="rgba(201,168,76,0.08)"
                  />
                </svg>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500/40" />
              </div>
 
              <blockquote
                className="font-serif text-navy-900/65 font-light italic leading-relaxed"
                style={{fontSize: 'clamp(1.125rem, 2.2vw, 1.2rem)', lineHeight: 1.55}}
              >
                &ldquo;We gift things we want to say but cannot quite find the
                words for. Jewelry says it without speaking — and says it again,
                every time it is worn.&rdquo;
              </blockquote>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-pearl to-transparent" />
        </div>

        {/* ──────────────────────────────────────────────────────────────
            3. CURATED GIFT BOXES
            ────────────────────────────────────────────────────────────── */}
        <section id="curated" className="py-16 lg:py-24- bg-ivory">
          <div className="container-bleu">
 
            {/* Section header */}
            <div className="mb-6 lg:mb-12-">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
                <div>
                  <SectionLabel>Curated Gift Boxes</SectionLabel>
                  <h2
                    className="font-serif text-navy-900 font-light tracking-tight"
                    style={{fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.08}}
                  >
                    Chosen by us.
                    <br />
                    <em className="not-italic text-gold-600">
                      Perfect as they are.
                    </em>
                  </h2>
                </div>
 
                {/* Desktop: occasion filter right-aligned */}
                {/* <div className="hidden lg:block">
                  <OccasionFilter active={activeOccasion} onChange={setActiveOccasion} />
                </div> */}
              </div>
 
              {/* Mobile: occasion filter full-width */}
              <div className="lg:hidden border-b border-pearl -mx-6 px-6">
                <OccasionFilter active={activeOccasion} onChange={setActiveOccasion} />
              </div>
            </div>
 
            {/* Cards */}
            {filteredBoxes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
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
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-14 h-14 rounded-full bg-ivory-dark border border-pearl flex items-center justify-center mb-6 opacity-40">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2L12 7H17L13 10L15 15L10 12L5 15L7 10L3 7H8L10 2Z"
                      stroke="#0A1628" strokeWidth="0.75" fill="none" />
                  </svg>
                </div>
                <p className="font-serif text-navy-900/50 font-light italic mb-5"
                  style={{fontSize: '1.375rem'}}>
                  No gift boxes for this occasion yet.
                </p>
                <button
                  onClick={() => setActiveOccasion('all')}
                  className="font-sans text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
                  style={{fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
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
        <section className="relative py-16 lg:py-28- overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-navy-950" />
          {/* Ambient gold glow — left */}
          <div
            className="absolute top-1/2 -left-40 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
            style={{background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)'}}
          />
          {/* Right image treatment */}
          <div className="absolute top-0 right-0 bottom-0 w-2/5 hidden lg:block overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1200&fit=crop&q=85"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="w-full h-full object-cover opacity-45"
            />
            <div
              className="absolute inset-0"
              style={{background: 'linear-gradient(to right, rgba(10,22,40,1) 0%, rgba(10,22,40,0.4) 60%, rgba(10,22,40,0) 100%)'}}
            />
          </div>
 
          <div className="container-bleu relative z-10">
            <div className="max-w-2xl">
              <SectionLabel light>Custom Gift Builder</SectionLabel>
 
              <h2
                className="font-serif text-ivory font-light leading-none tracking-tight mb-4"
                style={{fontSize: 'clamp(2rem, 4vw, 3rem)'}}
              >
                Or build the gift
                <br />
                <em className="not-italic text-gold-300">yourself.</em>
              </h2>
 
              <p
                className="font-sans text-ivory/45 font-light leading-relaxed mb-8"
                style={{fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)', lineHeight: 1.65, maxWidth: '44ch'}}
              >
                Choose the pieces, the packaging, and the words.
                We build it into a single gift. Five minutes. Nothing rushed.
              </p>
 
              {/* Steps — horizontal line design */}
              <div className="space-y-0 mb-12">
                {[
                  {n: '01', label: 'Choose the occasion'},
                  {n: '02', label: 'Select your jewelry pieces'},
                  {n: '03', label: 'Choose the packaging style'},
                  {n: '04', label: 'Write a message (optional)'},
                  {n: '05', label: 'Review and add to cart'},
                ].map((step, i, arr) => (
                  <div
                    key={step.n}
                    className="flex items-center gap-5 py-3.5 group"
                    style={{
                      borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      animation: `stepEnter 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms both`,
                    }}
                  >
                    <span
                      className="font-sans text-gold-500/50 font-semibold flex-shrink-0 w-8"
                      style={{fontSize: '0.85rem', letterSpacing: '0.12em'}}
                    >
                      {step.n}
                    </span>
                    <div className="h-px flex-1 bg-white/10 group-hover:bg-gold-500/20 transition-colors duration-300" />
                    <span
                      className="font-sans text-ivory/70 group-hover:text-ivory/80 transition-colors duration-300 flex-shrink-0"
                      style={{fontSize: '0.9125rem'}}
                    >
                      {step.label}
                    </span>
                    <ChevronRight size={13} className="text-ivory/25 group-hover:text-gold-500/40 transition-colors duration-300 flex-shrink-0" />
                  </div>
                ))}
              </div>
 
              <Link
                to="/gifting/build"
                className="group inline-flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full border border-gold-500/30 group-hover:border-gold-500/70 bg-gold-500/8 group-hover:bg-gold-500/15 flex items-center justify-center transition-all duration-300">
                  <ArrowRight size={16} className="text-gold-400 group-hover:translate-x-0.5- transition-transform" />
                </div>
                <span
                  className="font-sans text-ivory/60 group-hover:text-gold-300 transition-colors duration-300"
                  style={{fontSize: '0.775rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
                >
                  Start Building
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────────
            5. THE PACKAGING — dark panel
            ────────────────────────────────────────────────────────────── */}
        <section className="bg-ivory-dark py-20 lg:py-28- border-y border-pearl">
          <div className="container-bleu">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
 
              {/* Left — image */}
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop&crop=center&q=90"
                    alt="Bleu Amoure gift packaging"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating tag */}
                <div
                  className="absolute -right-4 lg:-right-8 bottom-10 bg-navy-900 rounded-2xl px-5 py-5 shadow-luxury max-w-[180px]"
                  style={{animation: 'floatUp 6s ease-in-out infinite'}}
                >
                  <p className="font-sans text-gold-400/70 mb-2" style={{fontSize: '0.575rem', letterSpacing: '0.22em', textTransform: 'uppercase'}}>
                    Every order
                  </p>
                  <p className="font-serif text-ivory font-light" style={{fontSize: '1rem', lineHeight: 1.35}}>
                    Gift-wrapped at no extra cost.
                  </p>
                </div>
              </div>
 
              {/* Right — content */}
              <div>
                <SectionLabel>The Packaging</SectionLabel>
 
                <h2
                  className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-4"
                  style={{fontSize: 'clamp(1.875rem, 3.5vw, 3rem)'}}
                >
                  How it arrives
                  <br />
                  <em className="not-italic text-gold-600">is part of the gift.</em>
                </h2>
 
                <p
                  className="font-sans text-ink-soft font-light leading-relaxed mb-6"
                  style={{fontSize: '1rem', lineHeight: 1.85}}
                >
                  Every order arrives in our navy gift box — weighted, matte, with a
                  gold-embossed Bleu Amoure on the lid. Inside: a velvet pouch for
                  each piece, a care card in full sentences, and tissue that takes a
                  moment to unfold. None of this costs extra.
                </p>
 
                {/* Feature list — horizontal lines */}
                <div className="space-y-0">
                  {[
                    {n: 'Navy Gift Box',    d: 'Weighted, matte-finish, reusable'},
                    {n: 'Velvet Pouch',     d: 'One per piece, for ongoing storage'},
                    {n: 'Handwritten Note', d: 'We write it by hand, you sign it'},
                    {n: 'Care Card',        d: 'Full instructions, not bullet points'},
                  ].map((f, i, arr) => (
                    <div
                      key={f.n}
                      className="flex items-center justify-between py-4 group"
                      style={{borderBottom: i < arr.length - 1 ? '1px solid rgba(232,228,219,0.6)' : 'none'}}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-500/50 flex-shrink-0" />
                        <span
                          className="font-sans font-medium text-navy-900"
                          style={{fontSize: '0.875rem'}}
                        >
                          {f.n}
                        </span>
                      </div>
                      <span
                        className="font-sans text-ink-muted text-right"
                        style={{fontSize: '0.8rem', maxWidth: '18ch'}}
                      >
                        {f.d}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
 
        {/* ══════════════════════════════════════════════════════════
            6. THE NOTE — stationery, intimate, handwritten feel
        ══════════════════════════════════════════════════════════ */}
        <section className="bg-navy-950 py-20 lg:py-28">
          <div className="container-bleu">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
 
              {/* Left — the letter */}
              <div className="relative order-2 lg:order-1">
                {/* Paper stack effect */}
                <div
                  className="absolute inset-x-2 inset-y-2 rounded-2xl bg-ivory-dark border border-pearl"
                  style={{transform: 'rotate(-2.5deg)'}}
                />
                <div
                  className="absolute inset-x-1 inset-y-1 rounded-2xl bg-white border border-pearl"
                  style={{transform: 'rotate(-1.2deg)'}}
                />
 
                {/* Main card */}
                <div className="relative bg-white rounded-2xl border border-pearl shadow-luxury overflow-hidden">
                  {/* Top gold band */}
                  <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
 
                  <div className="p-8 lg:p-10">
                    {/* Letterhead */}
                    <div className="flex items-center justify-between mb-7">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-navy-900 flex items-center justify-center">
                          <span className="font-serif text-gold-400 font-light" style={{fontSize: '0.875rem', lineHeight: 1}}>B</span>
                        </div>
                        <div>
                          <p className="font-sans text-navy-900 font-medium" style={{fontSize: '0.7rem', letterSpacing: '0.08em'}}>
                            Bleu Amoure
                          </p>
                          <p className="font-sans text-ink-muted" style={{fontSize: '0.625rem', letterSpacing: '0.06em'}}>
                            Handwritten Message
                          </p>
                        </div>
                      </div>
                      {/* Wax seal decoration */}
                      <div className="w-9 h-9 rounded-full bg-gold-500/10 border-2 border-gold-500/25 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1L7 4.5H11L8 6.5L9 10L6 8L3 10L4 6.5L1 4.5H5L6 1Z"
                            stroke="#A67C1A" strokeWidth="0.75" fill="rgba(201,168,76,0.15)" />
                        </svg>
                      </div>
                    </div>
 
                    {/* Gold rule */}
                    <div className="h-px w-full bg-gradient-to-r from-gold-500/60 via-gold-300/30 to-transparent mb-7" />
 
                    {/* Message */}
                    <p
                      className="font-serif text-navy-900/65 font-light italic leading-relaxed mb-8"
                      style={{fontSize: '1.0625rem', lineHeight: 1.85}}
                    >
                      &ldquo;You have always known exactly who you are.
                      This piece was chosen for that reason — not for an
                      occasion, but for the person.&rdquo;
                    </p>
 
                    {/* Signature area */}
                    <div className="pt-5 border-t border-pearl">
                      <div className="h-px w-28 bg-navy-900/10 mb-2" />
                      <p className="font-sans text-ink-muted" style={{fontSize: '0.7rem', letterSpacing: '0.08em'}}>
                        Your name here
                      </p>
                    </div>
                  </div>
                </div>
              </div>
 
              {/* Right — copy */}
              <div className="order-1 lg:order-2">
                <SectionLabel>The Note</SectionLabel>
 
                <h2
                  className="font-serif text-ivory font-light leading-tight tracking-tight mb-7"
                  style={{fontSize: 'clamp(1.875rem, 3.5vw, 3rem)'}}
                >
                  We write it.
                  <br />
                  <em className="not-italic text-gold-600">You sign it.</em>
                </h2>
 
                <div
                  className="font-serif text-ink-soft font-light leading-relaxed space-y-4 mb-10"
                  style={{fontSize: '1rem', lineHeight: 1.85}}
                >
                  <p>
                    Tell us what you want to say — the occasion, the relationship,
                    one thing about the person. We will write a note in full sentences.
                    Not a template. A note.
                  </p>
                  <p>
                    Handwritten on proper paper, folded once, placed inside the box
                    before it is sealed. Add it at checkout. No extra charge.
                  </p>
                </div>
 
                <Link
                  to="/gifting/build"
                  className="group inline-flex items-center gap-3"
                >
                  <span
                    className="font-sans text-navy-900 border-b border-navy-900/25 group-hover:border-gold-500 group-hover:text-gold-700 pb-px transition-all duration-300"
                    style={{fontSize: '0.775rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
                  >
                    Build a Gift with a Note
                  </span>
                  <ArrowRight size={15} className="text-navy-900/35 group-hover:text-gold-600 group-hover:translate-x-1.5 transition-all duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </section>
 
        {/* ══════════════════════════════════════════════════════════
            7. GIFT CARDS — dark, decisive, premium
        ══════════════════════════════════════════════════════════ */}
        {/* <section className="bg-navy-950 py-20 lg:py-24">
          <div className="container-bleu">
            <div
              className="relative overflow-hidden rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(15,32,64,1) 0%, rgba(10,22,40,1) 60%, rgba(21,43,85,0.8) 100%)',
                border:     '1px solid rgba(201,168,76,0.12)',
              }}
            >
              <div
                className="absolute inset-0 opacity-[0.018] pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 30L30 55L5 30Z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/svg%3E")`,
                  backgroundSize: '60px 60px',
                }}
              />
              <div
                className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none"
                style={{background: 'radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)'}}
              />
 
              <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 px-8 py-14 lg:px-14 lg:py-16 items-center">
                <div>
                  <SectionLabel light>Gift Cards</SectionLabel>
 
                  <h2
                    className="font-serif text-ivory font-light leading-tight tracking-tight mb-5"
                    style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)'}}
                  >
                    When the choice
                    <br />
                    <em className="not-italic text-gold-300">belongs to them.</em>
                  </h2>
 
                  <p
                    className="font-sans text-ivory/40 font-light leading-relaxed"
                    style={{fontSize: '0.9375rem', lineHeight: 1.85, maxWidth: '36ch'}}
                  >
                    Sometimes the greatest gift is letting someone choose the piece
                    that has always been theirs. Delivered digitally or in our gift
                    packaging — your choice.
                  </p>
                </div>
                <div>
                  <p
                    className="font-sans text-ivory/35 mb-5"
                    style={{fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase'}}
                  >
                    Choose a value
                  </p>
                  <GiftCardSelector />
                </div>
              </div>
            </div>
          </div>
        </section> */}

      </div>

      {/* ── Box Detail Drawer (rendered outside main flow) ─────────── */}
      <BoxDetailDrawer box={activeBox} onClose={() => setActiveBox(null)} />
      
      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1.07); }
          to   { transform: scale(1); }
        }
        @keyframes heroEnter {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { transform: scaleX(0); transform-origin: left; }
          to   { transform: scaleX(1); transform-origin: left; }
        }
        @keyframes stepEnter {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
      `}</style>
    </>
  );
}