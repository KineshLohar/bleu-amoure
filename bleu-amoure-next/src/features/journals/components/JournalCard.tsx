import Image from "next/image";

import {LocalizedLink} from "@/lib/LocalizedLink";
import {urlFor} from "@/sanity/lib/image";

import type {JournalListItem} from "@/features/journals/journal.types";

type JournalCardProps = {
  journal: JournalListItem;
  variant?: "featured" | "secondary" | "grid";
  animationDelay?: number;
};

function formatFullDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function getImage(
  journal: JournalListItem,
  width: number,
  height: number,
) {
  if (!journal.coverImage) {
    return null;
  }

  return urlFor(journal.coverImage)
    .width(width)
    .height(height)
    .fit("crop")
    .auto("format")
    .url();
}

function Meta({
  journal,
  featured = false,
}: {
  journal: JournalListItem;
  featured?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="inline-block rounded-full bg-gold-500/10 px-3 py-1 font-sans font-medium text-gold-700"
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        Journal
      </span>

      <span
        className="font-sans text-ink-muted"
        style={{
          fontSize: featured ? "0.775rem" : "0.725rem",
        }}
      >
        {formatFullDate(journal.publishedAt)}
      </span>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      width="16"
      height="8"
      viewBox="0 0 16 8"
      fill="none"
      className="text-gold-600 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M0 4H14M10 1L14.5 4L10 7"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JournalCard({
  journal,
  variant = "grid",
  animationDelay = 0,
}: JournalCardProps) {
  if (variant === "featured") {
    const image = getImage(journal, 1800, 1100);

    return (
      <LocalizedLink
        href={`/journals/${journal.slug.current}`}
        className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div
          className="relative overflow-hidden rounded-2xl lg:col-span-7"
          style={{aspectRatio: "16 / 10"}}
        >
          {image ? (
            <Image
              src={image}
              alt={journal.coverImage?.alt ?? journal.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="h-full w-full bg-ivory-dark" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="lg:col-span-5">
          <div className="mb-6">
            <Meta journal={journal} featured />
          </div>

          <h2
            className="mb-5 font-serif font-light leading-tight tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-gold-800"
            style={{
              fontSize: "clamp(1.625rem, 2.5vw, 2.5rem)",
              lineHeight: 1.2,
            }}
          >
            {journal.title}
          </h2>

          <p
            className="mb-8 font-sans font-light leading-relaxed text-ink-soft"
            style={{
              fontSize: "0.9375rem",
              lineHeight: 1.8,
            }}
          >
            {journal.excerpt}
          </p>

          <div className="flex items-center gap-3 transition-all duration-300 group-hover:gap-5">
            <span
              className="border-b border-gold-500/40 pb-px font-sans text-gold-700 transition-colors group-hover:border-gold-500"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Read Journal
            </span>

            <Arrow />
          </div>
        </div>
      </LocalizedLink>
    );
  }

  if (variant === "secondary") {
    const image = getImage(journal, 900, 900);

    return (
      <LocalizedLink
        href={`/journals/${journal.slug.current}`}
        className="group flex flex-col items-start gap-6 sm:flex-row lg:flex-col xl:flex-row"
      >
        <div
          className="relative w-full flex-shrink-0 overflow-hidden rounded-xl bg-ivory-dark sm:w-44 lg:w-full xl:w-44"
          style={{aspectRatio: "1 / 1"}}
        >
          {image ? (
            <Image
              src={image}
              alt={journal.coverImage?.alt ?? journal.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 176px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
          ) : null}
        </div>

        <div className="flex-1">
          <div className="mb-3">
            <Meta journal={journal} />
          </div>

          <h3
            className="mb-3 font-serif font-light leading-tight tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-gold-800"
            style={{
              fontSize: "clamp(1.125rem, 1.5vw, 1.375rem)",
              lineHeight: 1.25,
            }}
          >
            {journal.title}
          </h3>

          <p
            className="mb-4 font-sans font-light leading-relaxed text-ink-soft"
            style={{
              fontSize: "0.8125rem",
              lineHeight: 1.75,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {journal.excerpt}
          </p>

          <span
            className="font-sans text-gold-700"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Read Journal
          </span>
        </div>
      </LocalizedLink>
    );
  }

  const image = getImage(journal, 900, 675);

  return (
    <LocalizedLink
      href={`/journals/${journal.slug.current}`}
      className="group"
      style={{
        animation:
          "journalCardEnter 0.6s cubic-bezier(0.16,1,0.3,1) both",
        animationDelay: `${animationDelay}ms`,
      }}
    >
      <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-ivory-dark">
        {image ? (
          <Image
            src={image}
            alt={journal.coverImage?.alt ?? journal.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : null}

        <div className="absolute inset-0 bg-navy-950/10 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
      </div>

      <div className="mb-3">
        <Meta journal={journal} />
      </div>

      <h3
        className="mb-3 font-serif font-light leading-tight tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-gold-800"
        style={{
          fontSize: "clamp(1.0625rem, 1.5vw, 1.25rem)",
          lineHeight: 1.3,
        }}
      >
        {journal.title}
      </h3>

      <p
        className="font-sans font-light leading-relaxed text-ink-soft"
        style={{
          fontSize: "0.875rem",
          lineHeight: 1.75,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {journal.excerpt}
      </p>

      <div className="mt-4 h-[1.5px] w-0 bg-gold-500/60 transition-all duration-500 group-hover:w-10" />
    </LocalizedLink>
  );
}