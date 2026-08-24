import {
    ChevronLeft,
    ChevronRight,
  } from "lucide-react";
  
  import {
    LocalizedLink,
  } from "@/lib/LocalizedLink";
  
  import type {
    JournalPagination as JournalPaginationData,
  } from "@/features/journals/journal.types";
  
  type JournalPaginationProps = {
    pagination: JournalPaginationData;
  };
  
  export function JournalPagination({
    pagination,
  }: JournalPaginationProps) {
    if (
      pagination.totalPages <=
      1
    ) {
      return null;
    }
  
    const pages = Array.from(
      {
        length:
          pagination.totalPages,
      },
      (_, index) =>
        index + 1,
    );
  
    return (
      <nav
        aria-label="Journal pagination"
        className="mt-16 flex flex-wrap items-center justify-center gap-2"
      >
        {pagination.hasPrevious ? (
          <LocalizedLink
            href={
              pagination.page - 1 ===
              1
                ? "/journals"
                : `/journals?page=${pagination.page - 1}`
            }
            className="flex h-10 items-center gap-2 rounded-full border border-pearl px-4 text-[10px] uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-navy-900/30 hover:text-navy-900"
          >
            <ChevronLeft
              size={14}
            />
            Previous
          </LocalizedLink>
        ) : null}
  
        {pages.map(
          (page) => {
            const active =
              page ===
              pagination.page;
  
            return (
              <LocalizedLink
                key={page}
                href={
                  page === 1
                    ? "/journals"
                    : `/journals?page=${page}`
                }
                aria-current={
                  active
                    ? "page"
                    : undefined
                }
                className={[
                  "flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-xs transition-all",
                  active
                    ? "bg-navy-900 text-ivory"
                    : "border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900",
                ].join(" ")}
              >
                {page}
              </LocalizedLink>
            );
          },
        )}
  
        {pagination.hasNext ? (
          <LocalizedLink
            href={`/journals?page=${pagination.page + 1}`}
            className="flex h-10 items-center gap-2 rounded-full border border-pearl px-4 text-[10px] uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-navy-900/30 hover:text-navy-900"
          >
            Next
            <ChevronRight
              size={14}
            />
          </LocalizedLink>
        ) : null}
      </nav>
    );
  }