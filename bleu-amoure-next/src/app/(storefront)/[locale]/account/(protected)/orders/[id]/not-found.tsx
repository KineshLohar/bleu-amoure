import { LocalizedLink } from "@/lib/LocalizedLink";

export default function OrderNotFound() {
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
          Order not found
        </h1>

        <p className="mt-4 font-sans text-sm leading-relaxed text-ink-muted">
          We couldn't find this order in your account.
        </p>

        <div className="mt-8 flex justify-center">
          <LocalizedLink
            href="/account/orders"
            className="rounded-xl bg-navy-900 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-navy-800"
          >
            Back to Orders
          </LocalizedLink>
        </div>
      </div>
    </main>
  );
}