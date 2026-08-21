"use client";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { useGiftBuilder } from "./GiftBuilderProvider";

const PROMPTS = [
  "With love, on a day worth remembering.",
  "Because you deserve something that lasts.",
  "For someone who makes life more beautiful.",
  "A little something to remind you how loved you are.",
  "From someone who wanted to say more than words allow.",
];

export function GiftBuilderStep4() {
  const {
    state,
    setRecipientName,
    setSenderName,
    setMessage,
    nextStep,
    previousStep,
  } = useGiftBuilder();

  const wordCount =
    state.message.trim()
      ? state.message
          .trim()
          .split(/\s+/).length
      : 0;

  return (
    <section>
      <div className="mb-9">
        <p className="mb-3 font-sans text-[.62rem] uppercase tracking-[.3em] text-gold-600">
          Step Four
        </p>

        <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.08] text-navy-900">
          What do you want
          <br />
          to <em className="not-italic text-gold-600">say?</em>
        </h1>

        <p className="mt-4 max-w-xl font-sans text-[.88rem] leading-[1.8] text-ink-muted">
          Optional, but we think the
          smallest words can make a gift
          feel completely personal.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <label
              htmlFor="gift-recipient"
              className="mb-2 block font-sans text-[.62rem] font-medium uppercase tracking-[.18em] text-navy-900"
            >
              Recipient
            </label>

            <input
              id="gift-recipient"
              value={
                state.recipientName
              }
              onChange={(event) =>
                setRecipientName(
                  event.target.value,
                )
              }
              maxLength={80}
              placeholder="Their name"
              className="h-12 w-full border-b border-pearl bg-transparent px-0 font-sans text-[.9rem] text-navy-900 outline-none transition-colors placeholder:text-ink-muted/60 focus:border-gold-500"
            />

            <div className="mt-2 text-right font-sans text-[.62rem] text-ink-muted">
              {
                state.recipientName
                  .length
              }
              /80
            </div>
          </div>

          <div>
            <label
              htmlFor="gift-sender"
              className="mb-2 block font-sans text-[.62rem] font-medium uppercase tracking-[.18em] text-navy-900"
            >
              From
            </label>

            <input
              id="gift-sender"
              value={
                state.senderName
              }
              onChange={(event) =>
                setSenderName(
                  event.target.value,
                )
              }
              maxLength={80}
              placeholder="Your name"
              className="h-12 w-full border-b border-pearl bg-transparent px-0 font-sans text-[.9rem] text-navy-900 outline-none transition-colors placeholder:text-ink-muted/60 focus:border-gold-500"
            />

            <div className="mt-2 text-right font-sans text-[.62rem] text-ink-muted">
              {
                state.senderName
                  .length
              }
              /80
            </div>
          </div>

          <div>
            <label
              htmlFor="gift-message"
              className="mb-2 block font-sans text-[.62rem] font-medium uppercase tracking-[.18em] text-navy-900"
            >
              Message
            </label>

            <textarea
              id="gift-message"
              value={state.message}
              onChange={(event) =>
                setMessage(
                  event.target.value,
                )
              }
              maxLength={500}
              rows={7}
              placeholder="Write something meaningful..."
              className="w-full resize-none border border-pearl bg-white p-4 font-sans text-[.88rem] leading-[1.7] text-navy-900 outline-none transition-colors placeholder:text-ink-muted/60 focus:border-gold-500"
            />

            <div className="mt-2 flex justify-between font-sans text-[.62rem] text-ink-muted">
              <span>
                {wordCount} words
              </span>

              <span>
                {state.message.length}
                /500
              </span>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-4 font-sans text-[.62rem] uppercase tracking-[.18em] text-gold-600">
            Need a little inspiration?
          </p>

          <div className="space-y-2">
            {PROMPTS.map(
              (prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() =>
                    setMessage(
                      prompt,
                    )
                  }
                  className="w-full border border-pearl bg-white p-4 text-left font-serif text-[.92rem] font-light italic leading-[1.5] text-navy-900 transition-colors hover:border-gold-400/50"
                >
                  {prompt}
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-pearl pt-7">
        <button
          type="button"
          onClick={previousStep}
          className="flex items-center gap-3 font-sans text-[.68rem] uppercase tracking-[.18em] text-ink-muted hover:text-navy-900"
        >
          <ArrowLeft size={14} />
          Back
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="group flex items-center gap-4"
        >
          <span className="font-sans text-[.68rem] uppercase tracking-[.18em] text-navy-900">
            Review your gift
          </span>

          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-gold-300 transition-transform group-hover:translate-x-1">
            <ArrowRight size={15} />
          </span>
        </button>
      </div>
    </section>
  );
}