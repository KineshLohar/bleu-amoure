import Image from "next/image";
import { LocalizedLink } from "@/lib/LocalizedLink";
import { urlFor } from "@/sanity/lib/image";
import { JournalBody } from "./JournalBody";
import type { Journal } from "@/features/journals/journal.types";

const TAG_COLORS: Record<string, string> = {
  Craft: "bg-navy-900/6 text-navy-700",
  Wearing: "bg-gold-500/10 text-gold-700",
  Stories: "bg-ivory-dark text-ink-soft border border-pearl",
  Gifting: "bg-gold-500/10 text-gold-700",
  Materials: "bg-navy-900/6 text-navy-700",
  Care: "bg-ivory-dark text-ink-soft border border-pearl",
  Heritage: "bg-gold-500/10 text-gold-700",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function Tag({ label }: { label: string }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.12em] ${
        TAG_COLORS[label] ??
        "border border-pearl bg-ivory-dark text-ink-soft"
      }`}
    >
      {label}
    </span>
  );
}

export function JournalArticle({
  journal,
}: {
  journal: Journal;
}) {
  const cover = journal.coverImage
    ? urlFor(journal.coverImage)
        .width(1800)
        .height(1100)
        .fit("crop")
        .auto("format")
        .url()
    : null;

  return (
    <main className="min-h-screen bg-ivory">
      {cover ? (
        <div
          className="relative overflow-hidden"
          style={{
            height: "clamp(400px, 55vh, 680px)",
          }}
        >
          <Image
            src={cover}
            alt={journal.coverImage?.alt ?? journal.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/40 to-transparent" />
        </div>
      ) : null}

      <div
        className={`relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10 ${
          cover ? "-mt-16" : "pt-16 lg:pt-24"
        }`}
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 flex items-center justify-center gap-2">
            <LocalizedLink
              href="/journals"
              className="font-sans text-xs text-ink-muted transition-colors hover:text-navy-900"
            >
              Journal
            </LocalizedLink>

            <span className="text-xs text-pearl">/</span>

            <span className="font-sans text-xs text-navy-900">
              {journal.author ?? "Stories"}
            </span>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            <Tag label={journal.author ?? "Stories"} />

            <span className="font-sans text-[12px] text-ink-muted">
              {formatDate(journal.publishedAt)}
            </span>
          </div>

          <h1 className="font-serif text-4xl font-light leading-[1.15] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.25rem]">
            {journal.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-serif text-base font-light italic leading-7 text-navy-900/55 sm:text-lg">
            {journal.excerpt}
          </p>

          <div className="mx-auto mt-10 h-px w-14 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
        </div>
      </div>

      <div className="px-6 pb-12 pt-14 lg:px-10 lg:pt-16">
        <JournalBody value={journal.body} />
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-16 lg:px-10">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/30" />

          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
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

        <div className="mt-8 text-center">
          <LocalizedLink
            href="/journals"
            className="group inline-flex items-center gap-3"
          >
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              className="text-ink-muted transition-all duration-300 group-hover:-translate-x-1 group-hover:text-gold-600"
            >
              <path
                d="M14 4H2M5.5 1L1 4L5.5 7"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="border-b border-ink-muted/30 pb-px font-sans text-[10px] uppercase tracking-[0.12em] text-ink-muted transition-all group-hover:border-gold-500/40 group-hover:text-gold-700">
              Back to Journal
            </span>
          </LocalizedLink>
        </div>
      </div>
    </main>
  );
}