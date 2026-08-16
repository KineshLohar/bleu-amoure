import Link from "next/link";

type EmptyStateProps = {
  clearUrl?: string;
};

export function EmptyState({
  clearUrl = "/collections/all",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-36 text-center">
      <div className="mb-8 opacity-10">
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
        >
          <path
            d="M28 4L33 20H50L36.5 30L42 46L28 37L14 46L19.5 30L6 20H23L28 4Z"
            stroke="#0A1628"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      <h3
        className="mb-3 font-serif font-light text-navy-900"
        style={{fontSize: "1.875rem"}}
      >
        No pieces found.
      </h3>

      <p
        className="mb-8 font-sans text-ink-muted"
        style={{fontSize: "0.9rem"}}
      >
        Try a different filter or browse the full collection.
      </p>

      <Link
        href={clearUrl}
        prefetch
        className="border-b border-gold-500/40 pb-px font-sans text-gold-700 transition-all hover:border-gold-500 hover:text-gold-600"
        style={{
          fontSize: "0.75rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        Clear All Filters
      </Link>
    </div>
  );
}