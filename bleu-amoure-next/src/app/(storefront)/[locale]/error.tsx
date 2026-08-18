"use client";

import { LocalizedLink } from "@/lib/LocalizedLink";

export default function StorefrontError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[60vh] bg-ivory px-6 py-16">
      <div className="mx-auto max-w-lg text-center">
        <h1 className="font-serif text-3xl font-light text-navy-900">
          Something went wrong
        </h1>

        <p className="mt-4 text-sm text-ink-muted">
          Please try again.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-navy-900 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory"
          >
            Try Again
          </button>

          <LocalizedLink
            href="/"
            className="rounded-xl border border-pearl bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Continue Shopping
          </LocalizedLink>
        </div>
      </div>
    </main>
  );
}