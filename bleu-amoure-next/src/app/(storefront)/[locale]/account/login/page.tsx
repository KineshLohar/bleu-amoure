import { getCustomerProfileSafe } from "@/features/customer/customer-account.service";
import { LocalizedLink } from "@/lib/LocalizedLink";
import { redirect } from "next/navigation";

export default async function AccountLoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const customer = await getCustomerProfileSafe();

  if (customer) {
    redirect(`/${locale}/account/profile`);
  }

  return (
    <main className="min-h-[70vh] bg-ivory flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
          <span
            className="font-sans text-gold-700 uppercase"
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.25em",
            }}
          >
            Bleu Amoure
          </span>
        </div>

        <h1
          className="font-serif text-navy-900 font-light"
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
          }}
        >
          Welcome back
        </h1>

        <p className="mt-4 text-ink-soft font-sans leading-relaxed">
          Sign in to view your orders, manage your account and keep your Bleu
          Amoure experience connected.
        </p>

        <a
          href="/api/customer/login"
          className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-navy-900 px-6 py-4 text-ivory font-sans uppercase transition-colors hover:bg-navy-800"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.16em",
          }}
        >
          Continue to sign in
        </a>

        <LocalizedLink
          href="/"
          className="mt-6 inline-block font-sans text-ink-muted hover:text-navy-900 transition-colors"
          style={{
            fontSize: "0.75rem",
          }}
        >
          Continue shopping
        </LocalizedLink>
      </div>
    </main>
  );
}
