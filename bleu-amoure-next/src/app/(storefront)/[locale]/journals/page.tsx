import type { Metadata } from "next";

import { getJournals } from "@/features/journals/journal.service";
import { JournalGrid } from "@/features/journals/components/JournalGrid";
import { JournalPagination } from "@/features/journals/components/JournalPagination";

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
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const { journals, pagination } = await getJournals(requestedPage);

  return (
    <main className="min-h-screen bg-ivory">
      <section className="border-b border-pearl bg-ivory">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center lg:px-10 lg:py-24">
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold-600">
            Bleu Amoure
          </p>

          <h1 className="mt-4 font-serif text-5xl font-light leading-tight text-navy-900 lg:text-6xl">
            Journal
          </h1>

          <p className="mx-auto mt-5 max-w-2xl font-serif text-base italic leading-7 text-ink-muted">
            Stories, perspectives and quiet details worth keeping.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
        {journals.length ? (
          <>
            <JournalGrid journals={journals} />

            <JournalPagination  pagination={pagination} />
          </>
        ) : (
          <div className="rounded-2xl border border-pearl bg-white px-6 py-20 text-center">
            <h2 className="font-serif text-2xl font-light text-navy-900">
              No journals yet
            </h2>

            <p className="mt-3 text-sm text-ink-muted">
              Please check back soon.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
