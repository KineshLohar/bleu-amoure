import Image from "next/image";

import {
  JournalBody,
} from "./JournalBody";

import {
  urlFor,
} from "@/sanity/lib/image";

import type {
  Journal,
} from "@/features/journals/journal.types";

function formatDate(
  value: string,
) {
  return new Intl.DateTimeFormat(
    "en-IN",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    },
  ).format(new Date(value));
}

export function JournalArticle({
  journal,
}: {
  journal: Journal;
}) {
  const cover = journal.coverImage
    ? urlFor(
        journal.coverImage,
      )
        .width(1800)
        .height(1100)
        .fit("crop")
        .auto("format")
        .url()
    : null;

  return (
    <main className="min-h-screen bg-ivory">
      <header className="mx-auto max-w-5xl px-6 pb-12 pt-16 text-center lg:px-10 lg:pt-24">
        <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold-600">
          Journal
        </p>

        <h1 className="mx-auto mt-5 max-w-4xl font-serif text-4xl font-light leading-[1.08] tracking-tight text-navy-900 lg:text-6xl">
          {journal.title}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-serif text-base italic leading-7 text-ink-muted">
          {journal.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          <span>
            {formatDate(
              journal.publishedAt,
            )}
          </span>

          {journal.author ? (
            <>
              <span className="h-1 w-1 rounded-full bg-gold-500" />
              <span>
                {journal.author}
              </span>
            </>
          ) : null}
        </div>
      </header>

      {cover ? (
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
            <Image
              src={cover}
              alt={
                journal.coverImage
                  ?.alt ??
                journal.title
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      ) : null}

      <div className="px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-16">
        <JournalBody
          value={journal.body}
        />
      </div>
    </main>
  );
}