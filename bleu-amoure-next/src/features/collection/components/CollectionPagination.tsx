import { LocalizedLink } from "@/lib/LocalizedLink";
import { cn } from "@/lib/utils";

type CollectionPaginationProps = {
  previousUrl: string | null;
  nextUrl: string | null;
};

export function CollectionPagination({
  previousUrl,
  nextUrl,
}: CollectionPaginationProps) {
  if (!previousUrl && !nextUrl) {
    return null;
  }

  return (
    <div className="mt-16 flex items-center justify-end gap-3 border-t border-pearl pt-10">
      <LocalizedLink
        href={previousUrl ?? "#"}
        scroll={false}
        aria-disabled={!previousUrl}
        tabIndex={previousUrl ? undefined : -1}
        className={cn(
          "flex items-center gap-2 rounded-md border px-6 py-3 font-sans transition-all duration-200",
          previousUrl
            ? "border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900"
            : "pointer-events-none cursor-not-allowed border-pearl/40 text-ink-muted/30",
        )}
        style={{
          fontSize: "0.775rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path
            d="M14 4H2M5.5 1L1 4L5.5 7"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Previous
      </LocalizedLink>

      <LocalizedLink
        href={nextUrl ?? "#"}
        scroll={false}
        aria-disabled={!nextUrl}
        tabIndex={nextUrl ? undefined : -1}
        className={cn(
          "flex items-center gap-2 rounded-md border px-6 py-3 font-sans transition-all duration-200",
          nextUrl
            ? "border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900"
            : "pointer-events-none cursor-not-allowed border-pearl/40 text-ink-muted/30",
        )}
        style={{
          fontSize: "0.775rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Next
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path
            d="M0 4H12M8.5 1L13 4L8.5 7"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </LocalizedLink>
    </div>
  );
}
