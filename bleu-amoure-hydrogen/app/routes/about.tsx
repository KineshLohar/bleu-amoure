/**
 * /about — Bleu Amoure
 *
 * This page is not a marketing page.
 * It is a statement of existence.
 *
 * No mission statements. No bullet points of values.
 * No "we believe" paragraphs lifted from a brand deck.
 *
 * Just the truth of who we are — told the way a great novelist
 * would tell it. In scenes. In specificity. In silence.
 *
 * Structure:
 *   1. Opening — full-bleed, one line
 *   2. Origin — where it started, no founder worship
 *   3. The Craft — what actually happens in the atelier
 *   4. The Materials — where they come from, why it matters
 *   5. The Name — what Bleu Amoure means
 *   6. Values — not a list, a paragraph
 *   7. Closing — an invitation, not a CTA
 */

import {Link} from 'react-router';

// ── Section components ────────────────────────────────────────────────────────

function SectionLabel({children}: {children: string}) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="h-px w-8 bg-gold-500/50" />
      <span
        className="font-sans text-gold-600"
        style={{fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase'}}
      >
        {children}
      </span>
    </div>
  );
}

function Chapter({
  label,
  headline,
  body,
  image,
  imageAlt,
  imageRight = false,
  dark = false,
}: {
  label: string;
  headline: string;
  body: React.ReactNode;
  image: string;
  imageAlt: string;
  imageRight?: boolean;
  dark?: boolean;
}) {
  return (
    <section className={dark ? 'bg-navy-950' : 'bg-ivory'}>
      <div
        className={`flex flex-col ${imageRight ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
        style={{minHeight: 'clamp(560px, 70vh, 800px)'}}
      >
        {/* Image */}
        <div className="relative w-full lg:w-1/2 aspect-[4/3] lg:aspect-auto overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          {/* Blend edge into content */}
          <div
            className={`absolute inset-0 ${
              dark
                ? imageRight
                  ? 'bg-gradient-to-l from-navy-950 via-navy-950/20 to-transparent'
                  : 'bg-gradient-to-r from-navy-950 via-navy-950/20 to-transparent'
                : imageRight
                ? 'bg-gradient-to-l from-ivory via-ivory/10 to-transparent'
                : 'bg-gradient-to-r from-ivory via-ivory/10 to-transparent'
            }`}
          />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 flex items-center">
          <div
            className={`px-8 py-16 lg:py-0- lg:px-16 xl:px-24- max-w-2xl ${
              imageRight ? '' : 'lg:ml-auto'
            }`}
          >
            <SectionLabel>{label}</SectionLabel>

            <h2
              className={`font-serif leading-tight tracking-tight mb-2 ${
                dark ? 'text-ivory' : 'text-navy-900'
              }`}
              style={{fontSize: 'clamp(1.875rem, 3.5vw, 3rem)'}}
            >
              {headline}
            </h2>

            <div
              className={`font-sans font-light leading-relaxed space-y-5 ${
                dark ? 'text-ivory/55' : 'text-ink-soft'
              }`}
              style={{fontSize: 'clamp(0.9rem, 1.2vw, 1.0625rem)', lineHeight: 1.85}}
            >
              {body}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <div className="min-h-screen">

      {/* ── 1. Opening — full bleed, one sentence ───────────────── */}
      <section
        className="relative min-h-[560px] h-[80vh] md:h-[92vh] flex items-end justify-start overflow-hidden"
        // style={{height: '92vh', minHeight: '560px'}}
      >
        {/* Background */}
        <img
          src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1400&fit=crop&crop=center&q=95"
          alt="Bleu Amoure atelier"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient — bottom heavy, text sits at bottom-left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(10,22,40,0.96) 0%, rgba(10,22,40,0.5) 40%, rgba(10,22,40,0.15) 100%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 container-bleu pb-16 lg:pb-24">
          <div
            className="max-w-3xl"
            style={{animation: 'heroEnter 1s cubic-bezier(0.16,1,0.3,1) both'}}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10 bg-gold-500/60" />
              <span
                className="font-sans text-gold-400/80"
                style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
              >
                Our Story
              </span>
            </div>

            <h1
              className="font-serif text-ivory font-light leading-[1.08] tracking-tight"
              style={{fontSize: 'clamp(2.5rem, 6vw, 5.5rem)'}}
            >
              We make jewelry
              <br />
              for those who
              <br />
              <em className="not-italic text-gold-300">already know.</em>
            </h1>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 right-10 z-10 hidden lg:flex flex-col items-center gap-2">
          <div style={{width: 1, height: 48, overflow: 'hidden'}}>
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'rgba(201,168,76,0.5)',
                animation: 'scrollCue 2s ease-in-out infinite',
              }}
            />
          </div>
          <span
            className="font-sans text-ivory/30"
            style={{fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase'}}
          >
            Read
          </span>
        </div>

        <style>{`
          @keyframes heroEnter {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes scrollCue {
            0%   { transform: translateY(-100%); opacity: 0; }
            30%  { opacity: 1; }
            70%  { opacity: 1; }
            100% { transform: translateY(100%); opacity: 0; }
          }
        `}</style>
      </section>

      {/* ── 2. Origin ───────────────────────────────────────────── */}
      <Chapter
        label="Origin"
        headline="It began with a piece of jewelry that outlasted everything else."
        image="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&h=1000&fit=crop&q=95"
        imageAlt="Old jewelry being examined"
        imageRight={false}
        body={
          <>
            <p>
              Not a business plan. Not a gap in the market. A piece of jewelry —
              inherited, worn, eventually lost — that had been in a family for
              three generations and had outlasted marriages, moves, and decades
              of change.
            </p>
            <p>
              Bleu Amoure was started because we wanted to make things that
              endure the same way. Not because they are expensive. Because
              they are made well, chosen carefully, and given meaning by
              the people who wear them.
            </p>
            <p>
              We are based in India, where jewelry has never been purely
              decorative. It is memory. It is inheritance. It is the heaviest
              thing in the lightest form.
            </p>
          </>
        }
      />

      {/* ── Full-bleed quote ─────────────────────────────────────── */}
      <div className="bg-ivory-dark py-20 lg:py-28 border-y border-pearl">
        <div className="container-bleu">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="h-px w-12 bg-gold-500/40" />
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 1.5L10.8 7H17L12 10.5L14 16L9 12.5L4 16L6 10.5L1 7H7.2L9 1.5Z"
                  stroke="#C9A84C" strokeWidth="0.75" fill="rgba(201,168,76,0.08)"
                />
              </svg>
              <div className="h-px w-12 bg-gold-500/40" />
            </div>
            <blockquote
              className="font-serif text-navy-900 font-light leading-[1.4] tracking-tight"
              style={{fontSize: 'clamp(1.5rem, 3vw, 2.75rem)'}}
            >
              &ldquo;The most valuable thing about jewelry
              <br className="hidden md:block" />
              is not what it costs. It is what
              <br className="hidden md:block" />
              <em className="not-italic text-gold-600"> it remembers.&rdquo;</em>
            </blockquote>
          </div>
        </div>
      </div>

      {/* ── 3. The Craft ────────────────────────────────────────── */}
      <Chapter
        label="The Craft"
        headline="We work with artisans who have spent their lives in conversation with metal."
        image="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1400&h=1000&fit=crop&q=95"
        imageAlt="Artisan hands setting a gemstone"
        imageRight={true}
        body={
          <>
            <p>
              Our artisans are based in Jaipur, Chennai, Cuttack, and
              Hyderabad — cities with craft traditions that precede most
              modern nations. They learned from their parents, who learned
              from theirs.
            </p>
            <p>
              We do not rush them. Every piece at Bleu Amoure is made to
              order — which means nothing is sitting in a warehouse. It
              exists because you chose it.
            </p>
            <p>
              The Kundan setting, the filigree wire, the lac foundation,
              the meenakari enamel — these are not techniques we adopted
              for aesthetics. They are the only methods by which these
              pieces can be honestly made.
            </p>
          </>
        }
      />

      {/* ── 4. The Materials — dark panel ───────────────────────── */}
      <Chapter
        label="The Materials"
        headline="We trace every stone. We know where the gold comes from."
        image="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1400&h=1000&fit=crop&q=95"
        imageAlt="Gemstones being sorted"
        imageRight={false}
        dark={true}
        body={
          <>
            <p>
              There is no version of beautiful jewelry that is ethical by
              accident. You have to decide to make it so, and then do the
              harder work that follows that decision.
            </p>
            <p>
              We source our gemstones from suppliers we have visited.
              Our gold plating uses responsible processes with documented
              supply chains. When we cannot verify origin, we do not use
              the material.
            </p>
            <p>
              This is not a marketing position. It is the only way we know
              how to work.
            </p>
          </>
        }
      />

      {/* ── 5. The Name ─────────────────────────────────────────── */}
      <section className="bg-ivory py-24 lg:py-36">
        <div className="container-bleu">
          <div className="max-w-2xl mx-auto">
            <SectionLabel>The Name</SectionLabel>

            <h2
              className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-10"
              style={{fontSize: 'clamp(2rem, 4vw, 3.75rem)'}}
            >
              Bleu Amoure.
              <br />
              <em className="not-italic text-gold-600">A blue love story.</em>
            </h2>

            <div
              className="font-sans text-ink-soft font-light leading-relaxed space-y-6"
              style={{fontSize: 'clamp(0.9rem, 1.2vw, 1.0625rem)', lineHeight: 1.85}}
            >
              <p>
                Blue is not a colour we chose for branding. It is the colour
                of depth — of the ocean, of twilight, of the hour before
                something changes. It is the colour that takes the longest
                to fully see.
              </p>
              <p>
                Amoure is love — the kind that is quiet, deliberate, and
                long-lasting. Not the love that announces itself. The love
                that shows up again tomorrow.
              </p>
              <p>
                Together: a blue love story. The kind of love that is patient
                enough to be worth the wait. The kind of jewelry worth making.
              </p>
            </div>

            {/* Decorative rule */}
            <div className="flex items-center gap-4 mt-14">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/30" />
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
                  stroke="#C9A84C" strokeWidth="0.75" fill="rgba(201,168,76,0.08)"
                />
              </svg>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/30" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. The People — team, no vanity photos ──────────────── */}
      <section className="bg-navy-950 py-24 lg:py-32">
        <div className="container-bleu">
          <div className="max-w-2xl mx-auto text-center">
            <SectionLabel>The People</SectionLabel>

            <h2
              className="font-serif text-ivory font-light leading-tight tracking-tight mb-10"
              style={{fontSize: 'clamp(1.875rem, 3.5vw, 3.25rem)'}}
            >
              We are a small team.
              <br />
              <em className="not-italic text-gold-300">That is intentional.</em>
            </h2>

            <div
              className="font-sans text-ivory/50 font-light leading-relaxed space-y-5"
              style={{fontSize: 'clamp(0.9rem, 1.2vw, 1.0625rem)', lineHeight: 1.85}}
            >
              <p>
                Every piece that leaves our atelier has been seen by someone
                who cared whether it was right. Not by a quality control checklist.
                By a person.
              </p>
              <p>
                We work with twenty-three artisan families across four cities.
                We know their names. We know their craft. We believe that
                the relationship between maker and material is part of what
                gives the finished piece its character.
              </p>
              <p>
                Small is not a constraint. It is the condition under which
                quality is still possible.
              </p>
            </div>
          </div>

          {/* Artisan cities */}
          <div className="mt-16 pt-14 border-t border-gold-500/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              {[
                {city: 'Jaipur',    craft: 'Kundan & Polki'},
                {city: 'Chennai',   craft: 'Temple Jewelry'},
                {city: 'Cuttack',   craft: 'Silver Filigree'},
                {city: 'Hyderabad', craft: 'Pearl & Navratna'},
              ].map(({city, craft}) => (
                <div key={city} className="text-center">
                  <div
                    className="font-serif text-ivory font-light mb-1"
                    style={{fontSize: '1.375rem'}}
                  >
                    {city}
                  </div>
                  <div
                    className="font-sans text-ivory/30"
                    style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
                  >
                    {craft}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Closing — invitation, not CTA ────────────────────── */}
      <section
        className="relative flex items-center justify-center overflow-hidden py-28 lg:py-40"
        style={{background: 'var(--color-ivory)'}}
      >
        {/* Ambient gold glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 100%)',
          }}
        />

        <div className="relative z-10 container-bleu text-center max-w-2xl mx-auto">
          <SectionLabel>An Invitation</SectionLabel>

          <h2
            className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-8"
            style={{fontSize: 'clamp(2rem, 4vw, 3.75rem)'}}
          >
            If any of this
            <br />
            <em className="not-italic text-gold-600">feels like you —</em>
          </h2>

          <p
            className="font-sans text-ink-soft font-light leading-relaxed mb-12"
            style={{fontSize: 'clamp(0.9rem, 1.2vw, 1.0625rem)', lineHeight: 1.85, maxWidth: '44ch', margin: '0 auto 3rem'}}
          >
            We made this for you. Not for everyone. For the person
            who reads the story behind a piece before they read the price.
            Who keeps the packaging because it felt like it was made
            with care.
          </p>

          {/* Links — two, neither screaming */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/collections/all"
              className="group inline-flex items-center gap-3"
            >
              <span
                className="font-sans text-navy-900 border-b border-navy-900/30 group-hover:border-gold-500 group-hover:text-gold-700 pb-px transition-all duration-300"
                style={{fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
              >
                Enter the Collection
              </span>
              <svg
                width="18" height="10" viewBox="0 0 18 10" fill="none"
                className="text-navy-900/40 group-hover:text-gold-600 group-hover:translate-x-2 transition-all duration-300"
              >
                <path d="M0 5H16M12 1L17 5L12 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <span className="hidden sm:block text-pearl">·</span>

            <Link
              to="/gifting"
              className="font-sans text-ink-muted hover:text-gold-700 transition-colors"
              style={{fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase'}}
            >
              Gifting Guide
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}