import { LocalizedLink } from "@/lib/LocalizedLink";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface SectionLabelProps {
  children: React.ReactNode;
}

interface ChapterProps {
  label: string;
  headline: string;
  body: React.ReactNode;
  image: string;
  imageAlt: string;
  imageRight?: boolean;
  dark?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Section Label
// ─────────────────────────────────────────────────────────────────────────────

function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="h-px w-8 bg-gold-500/50" />

      <span className="eyebrow text-gold-600">{children}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Chapter
// ─────────────────────────────────────────────────────────────────────────────

function Chapter({
  label,
  headline,
  body,
  image,
  imageAlt,
  imageRight = false,
  dark = false,
}: ChapterProps) {
  const contentPosition = imageRight ? "" : "lg:ml-auto";

  const imageGradient = dark
    ? imageRight
      ? "bg-gradient-to-l from-navy-950 via-navy-950/20 to-transparent"
      : "bg-gradient-to-r from-navy-950 via-navy-950/20 to-transparent"
    : imageRight
      ? "bg-gradient-to-l from-ivory via-ivory/10 to-transparent"
      : "bg-gradient-to-r from-ivory via-ivory/10 to-transparent";

  return (
    <section className={dark ? "bg-navy-950" : "bg-ivory"}>
      <div
        className={`flex min-h-[560px] flex-col lg:min-h-[70vh] ${
          imageRight ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {/* ── Image ─────────────────────────────────────────────── */}
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:w-1/2">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />

          {/* Blend image into content */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${imageGradient}`}
          />
        </div>

        {/* ── Content ──────────────────────────────────────────── */}
        <div className="flex w-full items-center lg:w-1/2">
          <div
            className={`max-w-2xl px-8 py-16 lg:px-16 lg:py-20 xl:px-24 ${contentPosition}`}
          >
            <SectionLabel>{label}</SectionLabel>

            <h2
              className={`mb-6 font-serif text-[clamp(1.875rem,3.5vw,3rem)] leading-tight tracking-tight ${
                dark ? "text-ivory" : "text-navy-900"
              }`}
            >
              {headline}
            </h2>

            <div
              className={`space-y-5 font-sans text-[clamp(0.9rem,1.2vw,1.0625rem)] font-light leading-[1.85] ${
                dark ? "text-ivory/55" : "text-ink-soft"
              }`}
            >
              {body}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// About Page
// ─────────────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════════════════
          1. OPENING
          ═══════════════════════════════════════════════════════════════════ */}

      <section className="relative flex min-h-[560px] h-[80vh] items-end justify-start overflow-hidden md:h-[92vh]">
        {/* Background */}
        <Image
          src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1400&fit=crop&crop=center&q=95"
          alt="Bleu Amoure jewelry"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Bottom gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,22,40,0.96)_0%,rgba(10,22,40,0.5)_40%,rgba(10,22,40,0.15)_100%)]"
        />

        {/* Content */}
        <div className="container-bleu relative z-10 pb-16 lg:pb-24">
          <div className="animate-hero-enter max-w-3xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="h-px w-10 bg-gold-500/60" />

              <span className="eyebrow text-gold-400/80">
                Our Story
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-[1.08] tracking-tight text-ivory">
              We make jewelry
              <br />
              for those who
              <br />
              <em className="not-italic text-gold-300">
                already know.
              </em>
            </h1>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 right-10 z-10 hidden flex-col items-center gap-2 lg:flex">
          <div className="h-12 w-px overflow-hidden">
            <div className="animate-scroll-cue h-full w-full bg-gold-500/50" />
          </div>

          <span className="font-sans text-[0.55rem] uppercase tracking-[0.2em] text-ivory/30">
            Read
          </span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          2. ORIGIN
          ═══════════════════════════════════════════════════════════════════ */}

      <Chapter
        label="Origin"
        headline="It began with a piece of jewelry that outlasted everything else."
        image="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&h=1000&fit=crop&q=95"
        imageAlt="Jewelry being examined"
        body={
          <>
            <p>
              Not a business plan. Not a gap in the market. A piece of
              jewelry — inherited, worn, eventually lost — that had been in a
              family for three generations and had outlasted marriages, moves,
              and decades of change.
            </p>

            <p>
              Bleu Amoure was started because we wanted to make things that
              endure the same way. Not because they are expensive. Because
              they are made well, chosen carefully, and given meaning by the
              people who wear them.
            </p>

            <p>
              We are based in India, where jewelry has never been purely
              decorative. It is memory. It is inheritance. It is the heaviest
              thing in the lightest form.
            </p>
          </>
        }
      />

      {/* ═══════════════════════════════════════════════════════════════════
          QUOTE
          ═══════════════════════════════════════════════════════════════════ */}

      <section className="border-y border-pearl bg-ivory-dark py-20 lg:py-28">
        <div className="container-bleu">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-10 flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-gold-500/40" />

              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 1.5L10.8 7H17L12 10.5L14 16L9 12.5L4 16L6 10.5L1 7H7.2L9 1.5Z"
                  stroke="#C9A84C"
                  strokeWidth="0.75"
                  fill="rgba(201,168,76,0.08)"
                />
              </svg>

              <div className="h-px w-12 bg-gold-500/40" />
            </div>

            <blockquote className="font-serif text-[clamp(1.5rem,3vw,2.75rem)] font-light leading-[1.4] tracking-tight text-navy-900">
              &ldquo;The most valuable thing about jewelry
              <br className="hidden md:block" />
              is not what it costs. It is what
              <br className="hidden md:block" />
              <em className="not-italic text-gold-600">
                it remembers.&rdquo;
              </em>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          3. THE CRAFT
          ═══════════════════════════════════════════════════════════════════ */}

      <Chapter
        label="The Craft"
        headline="We work with artisans who have spent their lives in conversation with metal."
        image="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1400&h=1000&fit=crop&q=95"
        imageAlt="Artisan hands working with jewelry"
        imageRight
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
              order — which means nothing is sitting in a warehouse. It exists
              because you chose it.
            </p>

            <p>
              The Kundan setting, the filigree wire, the lac foundation, the
              meenakari enamel — these are not techniques we adopted for
              aesthetics. They are the only methods by which these pieces can
              be honestly made.
            </p>
          </>
        }
      />

      {/* ═══════════════════════════════════════════════════════════════════
          4. THE MATERIALS
          ═══════════════════════════════════════════════════════════════════ */}

      <Chapter
        label="The Materials"
        headline="We trace every stone. We know where the gold comes from."
        image="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1400&h=1000&fit=crop&q=95"
        imageAlt="Gemstones being sorted"
        dark
        body={
          <>
            <p>
              There is no version of beautiful jewelry that is ethical by
              accident. You have to decide to make it so, and then do the
              harder work that follows that decision.
            </p>

            <p>
              We source our gemstones from suppliers we have visited. Our gold
              plating uses responsible processes with documented supply chains.
              When we cannot verify origin, we do not use the material.
            </p>

            <p>
              This is not a marketing position. It is the only way we know how
              to work.
            </p>
          </>
        }
      />

      {/* ═══════════════════════════════════════════════════════════════════
          5. THE NAME
          ═══════════════════════════════════════════════════════════════════ */}

      <section className="bg-ivory py-24 lg:py-36">
        <div className="container-bleu">
          <div className="mx-auto max-w-2xl">
            <SectionLabel>The Name</SectionLabel>

            <h2 className="mb-10 font-serif text-[clamp(2rem,4vw,3.75rem)] font-light leading-tight tracking-tight text-navy-900">
              Bleu Amoure.
              <br />
              <em className="not-italic text-gold-600">
                A blue love story.
              </em>
            </h2>

            <div className="space-y-6 font-sans text-[clamp(0.9rem,1.2vw,1.0625rem)] font-light leading-[1.85] text-ink-soft">
              <p>
                Blue is not a colour we chose for branding. It is the colour
                of depth — of the ocean, of twilight, of the hour before
                something changes. It is the colour that takes the longest to
                fully see.
              </p>

              <p>
                Amoure is love — the kind that is quiet, deliberate, and
                long-lasting. Not the love that announces itself. The love that
                shows up again tomorrow.
              </p>

              <p>
                Together: a blue love story. The kind of love that is patient
                enough to be worth the wait. The kind of jewelry worth making.
              </p>
            </div>

            {/* Decorative rule */}
            <div className="mt-14 flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/30" />

              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
                  stroke="#C9A84C"
                  strokeWidth="0.75"
                  fill="rgba(201,168,76,0.08)"
                />
              </svg>

              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/30" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          6. THE PEOPLE
          ═══════════════════════════════════════════════════════════════════ */}

      <section className="bg-navy-950 py-24 lg:py-32">
        <div className="container-bleu">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>The People</SectionLabel>

            <h2 className="mb-10 font-serif text-[clamp(1.875rem,3.5vw,3.25rem)] font-light leading-tight tracking-tight text-ivory">
              We are a small team.
              <br />
              <em className="not-italic text-gold-300">
                That is intentional.
              </em>
            </h2>

            <div className="space-y-5 font-sans text-[clamp(0.9rem,1.2vw,1.0625rem)] font-light leading-[1.85] text-ivory/50">
              <p>
                Every piece that leaves our atelier has been seen by someone
                who cared whether it was right. Not by a quality control
                checklist. By a person.
              </p>

              <p>
                We work with twenty-three artisan families across four cities.
                We know their names. We know their craft. We believe that the
                relationship between maker and material is part of what gives
                the finished piece its character.
              </p>

              <p>
                Small is not a constraint. It is the condition under which
                quality is still possible.
              </p>
            </div>
          </div>

          {/* Artisan cities */}
          <div className="mt-16 border-t border-gold-500/10 pt-14">
            <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
              {[
                { city: "Jaipur", craft: "Kundan & Polki" },
                { city: "Chennai", craft: "Temple Jewelry" },
                { city: "Cuttack", craft: "Silver Filigree" },
                { city: "Hyderabad", craft: "Pearl & Navratna" },
              ].map(({ city, craft }) => (
                <div key={city} className="text-center">
                  <div className="mb-1 font-serif text-[1.375rem] font-light text-ivory">
                    {city}
                  </div>

                  <div className="font-sans text-[0.7rem] tracking-[0.1em] text-ivory/30">
                    {craft}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          7. CLOSING
          ═══════════════════════════════════════════════════════════════════ */}

      <section className="relative overflow-hidden bg-ivory py-28 lg:py-40">
        {/* Ambient gold glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(201,168,76,0.07)_0%,transparent_100%)]"
        />

        <div className="container-bleu relative z-10 mx-auto max-w-2xl text-center">
          <SectionLabel>An Invitation</SectionLabel>

          <h2 className="mb-8 font-serif text-[clamp(2rem,4vw,3.75rem)] font-light leading-tight tracking-tight text-navy-900">
            If any of this
            <br />
            <em className="not-italic text-gold-600">
              feels like you —
            </em>
          </h2>

          <p className="mx-auto mb-12 max-w-[44ch] font-sans text-[clamp(0.9rem,1.2vw,1.0625rem)] font-light leading-[1.85] text-ink-soft">
            We made this for you. Not for everyone. For the person who reads
            the story behind a piece before they read the price. Who keeps the
            packaging because it felt like it was made with care.
          </p>

          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <LocalizedLink
              href="/collections/all"
              className="group inline-flex items-center gap-3"
            >
              <span className="border-b border-navy-900/30 pb-px font-sans text-[0.75rem] uppercase tracking-[0.14em] text-navy-900 transition-all duration-300 group-hover:border-gold-500 group-hover:text-gold-700">
                Enter the Collection
              </span>

              <svg
                width="18"
                height="10"
                viewBox="0 0 18 10"
                fill="none"
                aria-hidden="true"
                className="text-navy-900/40 transition-all duration-300 group-hover:translate-x-2 group-hover:text-gold-600"
              >
                <path
                  d="M0 5H16M12 1L17 5L12 9"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </LocalizedLink>

            <span className="hidden text-pearl sm:block">·</span>

            <LocalizedLink
              href="/gifting"
              className="font-sans text-[0.75rem] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-gold-700"
            >
              Gifting Guide
            </LocalizedLink>
          </div>
        </div>
      </section>
    </main>
  );
}