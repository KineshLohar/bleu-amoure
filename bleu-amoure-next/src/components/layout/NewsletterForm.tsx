"use client";

import { ArrowRight, Heart } from "lucide-react";
import { FormEvent, useState } from "react";

type SubscribeResponse = {
  success: boolean;
  message: string;
};

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubscribeResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim() || !consent || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setResult(null);

    try {
      const response = await fetch("/api/marketing/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          consent,
        }),
      });

      const data = (await response.json()) as SubscribeResponse;

      setResult(data);

      if (data.success) {
        setEmail("");
        setConsent(false);
      }
    } catch {
      setResult({
        success: false,
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result?.success) {
    return (
      <div
        role="status"
        className="
          flex items-center gap-2
          rounded-xl
          border border-gold-500/25
          bg-gold-500/10
          px-4 py-3
        "
      >
        <Heart
          size={14}
          className="shrink-0 text-gold-400"
          fill="currentColor"
        />

        <span className="font-sans text-sm text-gold-300">
          {result.message}
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Email */}
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>

        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="your@email.com"
          required
          disabled={isSubmitting}
          className="
            min-w-0 flex-1
            rounded-xl
            border border-gold-500/20
            bg-white/5
            px-4 py-2.5
            font-sans text-sm
            text-ivory
            placeholder:text-ivory/30
            outline-none
            transition-colors
            focus:border-gold-500/60
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        />

        <button
          type="submit"
          disabled={isSubmitting || !email.trim() || !consent}
          aria-label={isSubmitting ? "Subscribing..." : "Subscribe"}
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
            bg-gold-500
            text-navy-900
            transition-all duration-300
            hover:bg-gold-400
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {isSubmitting ? (
            <span
              className="
                h-4 w-4
                animate-spin
                rounded-full
                border-2
                border-navy-900/30
                border-t-navy-900
              "
              aria-hidden="true"
            />
          ) : (
            <ArrowRight size={16} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Error */}
      {result && !result.success && (
        <p role="alert" className="font-sans text-xs text-red-400">
          {result.message}
        </p>
      )}

      {/* Consent */}
      <label className="flex items-start gap-2">
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          disabled={isSubmitting}
          className="mt-1 accent-gold-500"
        />

        <span className="font-sans text-xs leading-relaxed text-ivory/45">
          I agree to receive marketing emails, product launches, journal
          stories and updates from Bleu Amoure.
        </span>
      </label>

      <p className="font-sans text-xs tracking-wide text-ivory/40">
        No spam. Just blue love notes and new arrivals.
      </p>
    </form>
  );
}