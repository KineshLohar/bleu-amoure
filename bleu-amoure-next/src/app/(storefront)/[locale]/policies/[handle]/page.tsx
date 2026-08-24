import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LocalizedLink } from "@/lib/LocalizedLink";
import {
  getPolicy,
} from "@/features/policies/policies.service";

type PolicyPageProps = {
  params: Promise<{
    locale: string;
    handle: string;
  }>;
};

export async function generateMetadata({
  params,
}: PolicyPageProps): Promise<Metadata> {
  const { handle } =
    await params;

  const policy =
    await getPolicy(handle);

  if (!policy) {
    return {
      title: "Policy | Bleu Amoure",
    };
  }

  return {
    title: `${policy.title} | Bleu Amoure`,
    description: policy.title,
  };
}

export default async function PolicyPage({
  params,
}: PolicyPageProps) {
  const { handle } =
    await params;

  const policy =
    await getPolicy(handle);

  if (!policy) {
    notFound();
  }

  const policyLinks = [
    {
      handle: "shipping",
      label: "Shipping",
    },
    {
      handle: "returns",
      label: "Returns",
    },
    {
      handle: "privacy",
      label: "Privacy",
    },
    {
      handle: "terms",
      label: "Terms",
    },
  ];

  return (
    <main className="min-h-screen bg-ivory">
      <div className="border-b border-pearl bg-ivory-dark">
        <div className="container-bleu py-14 lg:py-16">
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-gold-500/50" />

            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-600">
              Policies
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-light tracking-tight text-navy-900 sm:text-5xl">
            {policy.title}
          </h1>
        </div>
      </div>

      <div className="container-bleu py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav className="lg:col-span-2">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-28 lg:flex-col lg:overflow-visible">
              {policyLinks.map(
                (link) => (
                  <LocalizedLink
                    key={link.handle}
                    href={`/policies/${link.handle}`}
                    className={
                      `shrink-0 rounded-xl px-4 py-2.5 text-sm transition-colors ` +
                      (
                        link.handle === handle
                          ? "bg-navy-900 text-ivory"
                          : "text-ink-soft hover:bg-navy-900/5 hover:text-navy-900"
                      )
                    }
                  >
                    {link.label}
                  </LocalizedLink>
                ),
              )}
            </div>
          </nav>

          <article className="lg:col-span-8">
            <div
              className="
                policy-content
                font-sans
                text-sm
                font-light
                leading-8
                text-ink-soft
                [&_h1]:mb-6
                [&_h1]:font-serif
                [&_h1]:text-3xl
                [&_h1]:font-light
                [&_h1]:text-navy-900
                [&_h2]:mb-4
                [&_h2]:mt-10
                [&_h2]:font-sans
                [&_h2]:text-base
                [&_h2]:font-semibold
                [&_h2]:tracking-wide
                [&_h2]:text-navy-900
                [&_h3]:mb-3
                [&_h3]:mt-8
                [&_h3]:font-sans
                [&_h3]:font-semibold
                [&_h3]:text-navy-900
                [&_p]:mb-5
                [&_ul]:mb-6
                [&_ul]:list-disc
                [&_ul]:space-y-2
                [&_ul]:pl-6
                [&_ol]:mb-6
                [&_ol]:list-decimal
                [&_ol]:space-y-2
                [&_ol]:pl-6
                [&_a]:text-gold-700
                [&_a]:underline
                [&_strong]:font-semibold
                [&_strong]:text-navy-900
              "
              dangerouslySetInnerHTML={{
                __html: policy.body,
              }}
            />

            <div className="mt-14 border-t border-pearl pt-8">
              <p className="text-sm text-ink-muted">
                Questions about this policy?{" "}
                <LocalizedLink
                  href="/contact"
                  className="text-gold-700 underline"
                >
                  Contact us.
                </LocalizedLink>
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}