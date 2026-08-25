import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {LocalizedLink} from "@/lib/LocalizedLink";

import type {
  JournalPagination as JournalPaginationData,
} from "@/features/journals/journal.types";

type JournalPaginationProps = {
  pagination: JournalPaginationData;
};

export function JournalPagination({
  pagination,
}: JournalPaginationProps) {
  if (pagination.totalPages <= 1) {
    return null;
  }

  const pages: Array<number | "ellipsis"> = [];

  if (pagination.totalPages <= 7) {
    for (let page = 1; page <= pagination.totalPages; page += 1) {
      pages.push(page);
    }
  } else {
    pages.push(1);

    if (pagination.page > 4) {
      pages.push("ellipsis");
    }

    const start = Math.max(2, pagination.page - 1);
    const end = Math.min(
      pagination.totalPages - 1,
      pagination.page + 1,
    );

    for (let page = start; page <= end; page += 1) {
      pages.push(page);
    }

    if (pagination.page < pagination.totalPages - 3) {
      pages.push("ellipsis");
    }

    pages.push(pagination.totalPages);
  }

  const getHref = (page: number) =>
    page === 1
      ? "/journals"
      : `/journals?page=${page}`;

  return (
    <nav
      aria-label="Journal pagination"
      className="border-t border-pearl py-10"
    >
      <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="w-full sm:w-auto">
          {pagination.hasPrevious ? (
            <LocalizedLink
              href={getHref(pagination.page - 1)}
              className="group inline-flex items-center gap-3 font-sans text-gold-700 transition-colors hover:text-gold-800"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              <ChevronLeft
                size={15}
                strokeWidth={1}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />

              Previous
            </LocalizedLink>
          ) : (
            <span
              className="inline-flex items-center gap-3 font-sans text-ink-muted/30"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              <ChevronLeft
                size={15}
                strokeWidth={1}
              />

              Previous
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {pages.map((item, index) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${index}`}
                className="px-2 font-sans text-ink-muted"
              >
                …
              </span>
            ) : (
              <LocalizedLink
                key={item}
                href={getHref(item)}
                aria-current={
                  item === pagination.page
                    ? "page"
                    : undefined
                }
                className={[
                  "flex h-9 min-w-9 items-center justify-center rounded-full px-3 font-sans text-xs transition-all",
                  item === pagination.page
                    ? "bg-navy-900 text-ivory"
                    : "text-ink-soft hover:bg-ivory-dark hover:text-navy-900",
                ].join(" ")}
              >
                {item}
              </LocalizedLink>
            ),
          )}
        </div>

        <div className="w-full text-right sm:w-auto">
          {pagination.hasNext ? (
            <LocalizedLink
              href={getHref(pagination.page + 1)}
              className="group inline-flex items-center gap-3 font-sans text-gold-700 transition-colors hover:text-gold-800"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Next

              <ChevronRight
                size={15}
                strokeWidth={1}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </LocalizedLink>
          ) : (
            <span
              className="inline-flex items-center gap-3 font-sans text-ink-muted/30"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Next

              <ChevronRight
                size={15}
                strokeWidth={1}
              />
            </span>
          )}
        </div>
      </div>

      <p
        className="mt-6 text-center font-sans text-ink-muted"
        style={{fontSize: "0.7rem"}}
      >
        Page {pagination.page} of {pagination.totalPages}
        {" · "}
        {pagination.total} articles
      </p>
    </nav>
  );
}