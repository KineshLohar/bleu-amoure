"use client";

import { useState } from "react";
import {
  CheckCircle,
  Clock,
  Mail,
  MessageCircle,
} from "lucide-react";

import { LocalizedLink } from "@/lib/LocalizedLink";

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Every piece is made to order. Standard delivery is 7–10 business days after your piece is completed. Expedited options are available at checkout.",
  },
  {
    q: "Can I get a custom size?",
    a: "Yes. Rings, bangles, and necklace lengths can all be customised. Add a note at checkout with your measurements, or message us before ordering and we will help you figure out the right size.",
  },
  {
    q: "What is your return policy?",
    a: "We accept returns within 30 days of delivery — unused, in original packaging. Custom-sized pieces are non-returnable unless they arrive incorrectly made.",
  },
  {
    q: "How durable is the gold plating?",
    a: "Our pieces use 22K gold plating on brass. With proper care — storing in the velvet pouch and keeping away from moisture and chemicals — the plating lasts years of regular wear.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we ship across India. International shipping to select countries is coming soon.",
  },
];

const SUBJECTS = [
  "Order enquiry",
  "Custom sizing",
  "Gifting help",
  "Return request",
  "Something else",
];

function SectionLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex items-center gap-4">
      <div className="h-px w-8 bg-gold-500/50" />
      <span className="eyebrow text-gold-600">
        {children}
      </span>
    </div>
  );
}

function FaqItem({
  q,
  a,
}: {
  q: string;
  a: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-pearl">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="group flex w-full items-start justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="pr-8 text-[0.9375rem] font-medium leading-snug text-navy-900 transition-colors group-hover:text-gold-700">
          {q}
        </span>

        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className={`mt-1 shrink-0 text-ink-muted transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          <path
            d="M7 1V13M1 7H13"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        className={`overflow-hidden transition-all ${
          open ? "max-h-56 pb-5" : "max-h-0"
        }`}
        style={{
          transitionDuration: "350ms",
          transitionTimingFunction:
            "cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <p className="text-[0.9rem] leading-[1.85] text-ink-soft">
          {a}
        </p>
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [focused, setFocused] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [sent, setSent] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  function fieldClass(field: string) {
    return [
      "w-full rounded-xl border bg-white px-5 py-4 font-sans text-navy-900 placeholder:text-ink-muted/45 focus:outline-none transition-all duration-300",
      focused === field
        ? "border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.07)]"
        : "border-pearl hover:border-navy-900/20",
    ].join(" ");
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError(null);
    setLoading(true);

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            "Unable to send message. Please try again later.",
        );
      }

      setSent(true);

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to send message. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/25 bg-gold-500/10">
          <CheckCircle
            size={22}
            className="text-gold-500"
          />
        </div>

        <h3 className="mb-3 font-serif text-[1.75rem] font-light text-navy-900">
          We have your message.
        </h3>

        <p className="text-[0.9375rem] text-ink-soft">
          Expect a reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2.5 block text-[0.7rem] uppercase tracking-[0.12em] text-navy-900"
          >
            Your Name
          </label>

          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                name: event.target.value,
              }))
            }
            onFocus={() =>
              setFocused("name")
            }
            onBlur={() =>
              setFocused(null)
            }
            placeholder="Priya Mehta"
            required
            className={fieldClass("name")}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2.5 block text-[0.7rem] uppercase tracking-[0.12em] text-navy-900"
          >
            Email Address
          </label>

          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            onFocus={() =>
              setFocused("email")
            }
            onBlur={() =>
              setFocused(null)
            }
            placeholder="priya@email.com"
            required
            className={fieldClass("email")}
          />
        </div>
      </div>

      <div>
        <p className="mb-3 text-[0.7rem] uppercase tracking-[0.12em] text-navy-900">
          What is this about?
        </p>

        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((subject) => (
            <button
              key={subject}
              type="button"
              onClick={() =>
                setForm((current) => ({
                  ...current,
                  subject,
                }))
              }
              className={`rounded-full border px-4 py-2 text-[0.8125rem] transition-all duration-200 ${
                form.subject === subject
                  ? "border-navy-900 bg-navy-900 text-ivory"
                  : "border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900"
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2.5 block text-[0.7rem] uppercase tracking-[0.12em] text-navy-900"
        >
          Your Message
        </label>

        <textarea
          id="contact-message"
          value={form.message}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
          onFocus={() =>
            setFocused("message")
          }
          onBlur={() =>
            setFocused(null)
          }
          placeholder="Tell us what you need. We read everything."
          required
          rows={5}
          className={`${fieldClass("message")} resize-none`}
        />
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">
            {error}
          </p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={
          loading ||
          !form.name ||
          !form.email ||
          !form.message
        }
        className="w-full rounded-xl bg-navy-900 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" />
            Sending
          </span>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <section className="border-b border-pearl bg-ivory-dark">
        <div className="container-bleu py-16 lg:py-20">
          <SectionLabel>
            Contact
          </SectionLabel>

          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.05] tracking-tight text-navy-900">
            We are here.
            <br />
            <em className="not-italic text-gold-600">
              Talk to us.
            </em>
          </h1>

          <p className="mt-5 max-w-[38ch] text-[1rem] font-light leading-[1.85] text-ink-soft">
            Real people. No bots. No ticket numbers.
            Every message is read by someone who cares
            about your experience.
          </p>
        </div>
      </section>

      <section className="container-bleu py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-pearl bg-white p-6 transition-all duration-300 hover:border-[#25D366]/40 hover:shadow-luxury"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/10 transition-colors group-hover:bg-[#25D366]/15">
                  <MessageCircle
                    size={20}
                    className="text-[#25D366]"
                  />
                </div>

                <p className="mb-1 text-[0.9375rem] font-semibold text-navy-900">
                  WhatsApp
                </p>

                <p className="mb-4 flex-1 text-[0.875rem] font-light leading-[1.7] text-ink-soft">
                  Fastest response. Mon–Sat, 10am – 7pm IST.
                </p>

                <div className="flex items-center gap-2 text-[#25D366]">
                  <Clock size={13} />
                  <span className="text-[0.75rem]">
                    Replies in under 2 hours
                  </span>
                </div>
              </a>

              <a
                href="mailto:hello@bleuamoure.com"
                className="group flex flex-col rounded-2xl border border-pearl bg-white p-6 transition-all duration-300 hover:border-gold-500/30 hover:shadow-luxury"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 transition-colors group-hover:bg-gold-500/15">
                  <Mail
                    size={20}
                    className="text-gold-600"
                  />
                </div>

                <p className="mb-1 text-[0.9375rem] font-semibold text-navy-900">
                  Email
                </p>

                <p className="mb-4 flex-1 text-[0.875rem] font-light leading-[1.7] text-ink-soft">
                  hello@bleuamoure.com — for detailed enquiries,
                  custom requests, or anything that needs thought.
                </p>

                <div className="flex items-center gap-2 text-gold-600">
                  <Clock size={13} />
                  <span className="text-[0.75rem]">
                    Replies within 1 business day
                  </span>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-pearl" />
              <span className="text-[0.75rem] tracking-[0.1em] text-ink-muted">
                or
              </span>
              <div className="h-px flex-1 bg-pearl" />
            </div>

            <div>
              <h2 className="mb-8 font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-light tracking-tight text-navy-900">
                Send us a message.
              </h2>

              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="mb-8 font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-light tracking-tight text-navy-900">
                Common questions.
              </h2>

              <div>
                {FAQS.map((faq) => (
                  <FaqItem
                    key={faq.q}
                    q={faq.q}
                    a={faq.a}
                  />
                ))}
              </div>

              <div className="mt-8 border-t border-pearl pt-6">
                <p className="text-[0.875rem] text-ink-soft">
                  More detailed answers in our{" "}
                  <LocalizedLink
                    href="/policies/shipping"
                    className="border-b border-gold-500/40 pb-px text-gold-700 transition-colors hover:border-gold-500 hover:text-gold-600"
                  >
                    policies.
                  </LocalizedLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gold-500/8 bg-navy-950 py-14">
        <div className="container-bleu mx-auto max-w-xl text-center">
          <p className="font-serif text-[clamp(1rem,1.8vw,1.2rem)] font-light italic leading-[1.65] text-ivory/50">
            “We are a small team. When you write to us,
            a person reads it — not a system. That matters to us.”
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-px w-10 bg-gold-500/20" />

            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ivory/20">
              Bleu Amoure
            </span>

            <div className="h-px w-10 bg-gold-500/20" />
          </div>
        </div>
      </section>
    </main>
  );
}