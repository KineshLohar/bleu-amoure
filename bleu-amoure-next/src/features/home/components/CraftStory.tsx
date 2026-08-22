import { LocalizedLink } from "@/lib/LocalizedLink";
import Image from "next/image";

export function CraftStory() {
  return (
    <section className="overflow-hidden bg-navy-950">
      {/* Making */}
      <div className="relative flex min-h-[600px] h-[90vh] items-center">
        <div className="absolute inset-0 lg:left-1/2">
          <Image
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1600&h=1200&fit=crop&q=95"
            alt="Artisan setting a stone by hand"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/60 to-transparent lg:via-navy-950/20" />
        </div>

        <div className="absolute inset-0 bg-navy-950/70 lg:hidden" />

        <div className="container-bleu relative z-10">
          <div className="max-w-lg">
            <div className="mb-10 flex items-center gap-4">
              <div className="h-px w-8 bg-gold-500/50" />

              <span className="font-sans text-[0.7rem] uppercase tracking-[0.3em] text-gold-500/70">
                The Making
              </span>
            </div>

            <h2 className="mb-8 font-serif text-[clamp(2.25rem,4vw,4rem)] font-light leading-[1.1] tracking-tight text-ivory">
              A Human Hand
              <br />
              <em className="not-italic text-gold-300">Cannot Be Replaced.</em>
            </h2>

            <p className="mb-12 max-w-[38ch] font-sans text-base font-light leading-relaxed text-ivory/75">
              Every stone is set by an artisan who has spent decades in
              conversation with metal and light. This is not a feature. It is
              the only way we know how to work.
            </p>

            <LocalizedLink
              href="/about"
              className="group inline-flex items-center gap-4"
            >
              <span className="border-b border-ivory/40 pb-px font-sans text-xs uppercase tracking-[0.14em] text-ivory/70 transition-all duration-300 group-hover:border-gold-500/50 group-hover:text-gold-300">
                The Atelier
              </span>

              <svg
                width="20"
                height="10"
                viewBox="0 0 20 10"
                fill="none"
                aria-hidden="true"
                className="text-ivory/60 transition-all duration-300 group-hover:translate-x-2 group-hover:text-gold-400"
              >
                <path
                  d="M0 5H18M13 1L18.5 5L13 9"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </LocalizedLink>
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="border-y border-gold-500/10 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(201,168,76,0.04)_0%,transparent_100%)] py-20 lg:py-28">
        <div className="container-bleu mx-auto max-w-3xl text-center">
          <div className="mb-10 flex items-center justify-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2L14.5 9.5H22L16 14.5L18.5 22L12 17.5L5.5 22L8 14.5L2 9.5H9.5L12 2Z"
                stroke="#C9A84C"
                strokeWidth="0.75"
                fill="rgba(201,168,76,0.08)"
              />
            </svg>
          </div>

          <blockquote className="font-serif text-[clamp(1.375rem,3vw,2.25rem)] font-light leading-[1.45] tracking-tight text-ivory/70">
            &ldquo;We do not make jewelry for everyone.
            <br className="hidden md:block" /> We make it for those who already
            understand
            <br className="hidden md:block" />
            <em className="not-italic text-gold-400">
              {" "}
              what it means to wear something rare.&rdquo;
            </em>
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gold-500/60" />

            <span className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ivory/65">
              Bleu Amoure
            </span>

            <div className="h-px w-12 bg-gold-500/60" />
          </div>
        </div>
      </div>

      {/* Stone */}
      <div className="relative flex min-h-[560px] h-[85vh] items-center">
        <div className="absolute inset-0 lg:right-1/2">
          <Image
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&h=1200&fit=crop&q=95"
            alt="Gemstones"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-navy-950 via-navy-950/60 to-transparent lg:via-navy-950/20" />
        </div>

        <div className="absolute inset-0 bg-navy-950/70 lg:hidden" />

        <div className="container-bleu relative z-10 flex justify-end">
          <div className="max-w-lg">
            <div className="mb-10 flex items-center justify-end gap-4">
              <span className="font-sans text-[0.7rem] uppercase tracking-[0.3em] text-gold-500/70">
                The Stone
              </span>

              <div className="h-px w-8 bg-gold-500/50" />
            </div>

            <h2 className="mb-8 text-right font-serif text-[clamp(2.25rem,4vw,4rem)] font-light leading-[1.1] tracking-tight text-ivory">
              We Trace Every
              <br />
              <em className="not-italic text-gold-300">Stone to Its Source.</em>
            </h2>

            <p className="mb-12 ml-auto max-w-[38ch] text-right font-sans text-base font-light leading-relaxed text-ivory/65">
              Beauty has no value if it comes at someone else's cost. Every
              gemstone we use is traceable, responsibly sourced, and chosen by
              someone who knows the difference.
            </p>

            <div className="flex justify-end">
              <LocalizedLink
                href="/about#values"
                className="group inline-flex items-center gap-4"
              >
                <svg
                  width="20"
                  height="10"
                  viewBox="0 0 20 10"
                  fill="none"
                  aria-hidden="true"
                  className="rotate-180 text-ivory/60 transition-all duration-300 group-hover:-translate-x-2 group-hover:text-gold-400"
                >
                  <path
                    d="M0 5H18M13 1L18.5 5L13 9"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span className="border-b border-ivory/40 pb-px font-sans text-xs uppercase tracking-[0.14em] text-ivory/70 transition-all duration-300 group-hover:border-gold-500/50 group-hover:text-gold-300">
                  Our Values
                </span>
              </LocalizedLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
