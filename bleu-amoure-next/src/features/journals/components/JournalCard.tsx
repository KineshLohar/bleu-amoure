import Image from "next/image";

import {
  LocalizedLink,
} from "@/lib/LocalizedLink";

import {
  urlFor,
} from "@/sanity/lib/image";

import type {
  JournalListItem,
} from "@/features/journals/journal.types";

type JournalCardProps = {
  journal: JournalListItem;
};

function formatDate(
  value: string,
) {
  return new Intl.DateTimeFormat(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  ).format(new Date(value));
}

export function JournalCard({
  journal,
}: JournalCardProps) {
  const image = journal.coverImage
    ? urlFor(
        journal.coverImage,
      )
        .width(1200)
        .height(900)
        .fit("crop")
        .auto("format")
        .url()
    : null;

  return (
    <article className="group">
      <LocalizedLink
        href={`/journals/${journal.slug.current}`}
        className="block"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory-dark">
          {image ? (
            <Image
              src={image}
              alt={
                journal.coverImage
                  ?.alt ??
                journal.title
              }
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 400px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : null}
        </div>

        <div className="pt-5">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-600">
            {formatDate(
              journal.publishedAt,
            )}
          </p>

          <h2 className="mt-2 font-serif text-2xl font-light leading-tight text-navy-900 transition-colors group-hover:text-gold-700">
            {journal.title}
          </h2>

          <p className="mt-3 font-sans text-sm leading-7 text-ink-muted">
            {journal.excerpt}
          </p>

          <span className="mt-4 inline-block border-b border-navy-900/20 pb-1 font-sans text-[10px] uppercase tracking-[0.16em] text-navy-900 transition-colors group-hover:border-gold-500 group-hover:text-gold-700">
            Read Journal
          </span>
        </div>
      </LocalizedLink>
    </article>
  );
}