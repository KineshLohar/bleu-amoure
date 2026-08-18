"use client";

import { LocalizedLink } from "@/lib/LocalizedLink";

export default function AccountError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[60vh] bg-ivory px-6 py-16">
      <div className="mx-auto max-w-lg text-center">
        <p
          className="font-sans uppercase text-gold-700"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
          }}
        >
          My Account
        </p>

        <h1
          className="mt-3 font-serif font-light text-navy-900"
          style={{
            fontSize: "2rem",
          }}
        >
          Something went wrong
        </h1>

        <p className="mt-4 font-sans text-sm leading-relaxed text-ink-muted">
          We couldn't complete your request. Please try again.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-navy-900 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-navy-800"
          >
            Try Again
          </button>

          <LocalizedLink
            href="/account/profile"
            className="rounded-xl border border-pearl bg-white px-6 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-navy-900 hover:bg-ivory-dark"
          >
            My Account
          </LocalizedLink>
        </div>
      </div>
    </main>
  );
}