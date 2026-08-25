import type {Metadata} from "next";

import {getJournals} from "@/features/journals/journal.service";
import {JournalGrid} from "@/features/journals/components/JournalGrid";
import {JournalPagination} from "@/features/journals/components/JournalPagination";

type JournalsPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export const metadata: Metadata = {
  title: "Journal | Bleu Amoure",
  description: "Stories, ideas and moments from Bleu Amoure.",
};

export default async function JournalsPage({
  searchParams,
}: JournalsPageProps) {
  const params = await searchParams;

  const parsedPage = Number(params.page);

  const requestedPage =
    Number.isInteger(parsedPage) && parsedPage > 0
      ? parsedPage
      : 1;

  const {journals, pagination} = await getJournals(requestedPage);

  return (
    <main className="min-h-screen bg-ivory">
      <section className="border-b border-pearl bg-ivory-dark">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex items-end justify-between gap-8">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <div className="h-px w-8 bg-gold-500/50" />

                <span
                  className="font-sans text-gold-600"
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                  }}
                >
                  The Journal
                </span>
              </div>

              <h1
                className="font-serif font-light tracking-tight text-navy-900"
                style={{
                  fontSize: "clamp(2.25rem, 5vw, 4rem)",
                  lineHeight: 1.08,
                }}
              >
                What we think about
                <br />
                <em className="not-italic text-gold-600">
                  when we think about jewelry.
                </em>
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        {journals.length > 0 ? (
          <>
            <JournalGrid journals={journals} />

            <JournalPagination pagination={pagination} />
          </>
        ) : (
          <div className="py-24 text-center">
            <p
              className="font-sans text-gold-600"
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              The Journal
            </p>

            <h2 className="mt-5 font-serif text-3xl font-light text-navy-900">
              No journals yet
            </h2>

            <p className="mt-3 font-sans text-sm text-ink-muted">
              Please check back soon.
            </p>
          </div>
        )}
      </section>

      <section className="mt-20 bg-navy-950 py-20 lg:mt-28 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-10 flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 1.5L12 7H18L13.5 10.5L15.5 16L10 12.5L4.5 16L6.5 10.5L2 7H8L10 1.5Z"
                  stroke="rgba(201,168,76,0.5)"
                  strokeWidth="0.75"
                  fill="rgba(201,168,76,0.07)"
                />
              </svg>
            </div>

            <span
              className="mb-5 block font-sans text-gold-500/50"
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              New Entries
            </span>

            <h2
              className="mb-5 font-serif font-light leading-tight tracking-tight text-ivory"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.75rem)",
              }}
            >
              New articles, when they are ready.
              <br />
              <em className="not-italic text-gold-300">Not before.</em>
            </h2>

            <p
              className="mb-10 font-sans font-light text-ivory/35"
              style={{
                fontSize: "0.9375rem",
                lineHeight: 1.75,
              }}
            >
              We write when we have something to say.
              <br />
              Only then will you hear from us.
            </p>

            <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="your@email.com"
                aria-label="Email address"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-5 py-4 font-sans text-sm text-ivory placeholder:text-ivory/25 transition-all duration-300 hover:border-white/20 focus:border-gold-500/50 focus:outline-none"
              />

              <button
                type="button"
                className="flex-shrink-0 rounded-xl bg-gold-500 px-8 py-4 font-sans font-semibold uppercase tracking-wider text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400"
                style={{
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                }}
              >
                Subscribe
              </button>
            </div>

            <p
              className="mt-4 font-sans text-ivory/20"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.04em",
              }}
            >
              No noise. Just the journal, when there is something worth
              reading.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}