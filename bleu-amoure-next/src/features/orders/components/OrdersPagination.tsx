import { LocalizedLink } from "@/lib/LocalizedLink";

type OrdersPaginationProps = {
  locale: string;
  after?: string | null;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
  endCursor: string | null;
};

export function OrdersPagination({
  locale,
  after,
  hasNextPage,
  hasPreviousPage,
  startCursor,
  endCursor,
}: OrdersPaginationProps) {
  if (!hasNextPage && !hasPreviousPage) {
    return null;
  }

  const basePath = `/account/orders`;

  return (
    <div className="flex items-center justify-between border-t border-pearl px-6 py-5 lg:px-10">
      {hasPreviousPage && startCursor ? (
        <LocalizedLink
          href={`${basePath}?before=${encodeURIComponent(startCursor)}`}
          className="rounded-lg border border-pearl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900 transition-colors hover:border-navy-900"
        >
          Previous
        </LocalizedLink>
      ) : (
        <span className="rounded-lg border border-pearl/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted/40">
          Previous
        </span>
      )}

      <span className="text-xs text-ink-muted">
        Orders
      </span>

      {hasNextPage && endCursor ? (
        <LocalizedLink
          href={`${basePath}?after=${encodeURIComponent(endCursor)}`}
          className="rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-navy-800"
        >
          Next
        </LocalizedLink>
      ) : (
        <span className="rounded-lg bg-navy-900/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted/40">
          Next
        </span>
      )}
    </div>
  );
}