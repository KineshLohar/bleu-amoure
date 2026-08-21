"use client";

import {
  useState,
} from "react";

import {
  useGiftBuilder,
} from "./GiftBuilderProvider";

const PROMPTS = [
  "With love, on a day worth remembering.",
  "For the woman who has always known exactly who she is.",
  "Worn once for the occasion. Kept for a lifetime.",
  "Because you deserve something that lasts.",
  "From someone who wanted to say more than words allow.",
];

export function GiftBuilderStep4() {
  const {
    state,
    setRecipientName,
    setSenderName,
    setMessage,
  } = useGiftBuilder();

  const [
    focusedField,
    setFocusedField,
  ] = useState<
    "recipient" |
    "sender" |
    "message" |
    null
  >(null);

  const wordCount =
    state.message.trim()
      ? state.message.trim().split(/\s+/)
          .length
      : 0;

  return (
    <section>
      <div className="mb-5">
        <h1 className="mb-1 font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-light leading-[1.08] text-navy-900">
          What do you want to say?
        </h1>

        <p className="max-w-2xl font-sans text-[.84rem] font-light leading-[1.7] text-ink-soft">
          We will write this by hand on
          proper paper and place it inside
          the box. Optional — but most
          people find something worth saying.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <Field
            label="Recipient Name"
            value={state.recipientName}
            maxLength={80}
            placeholder="Who is this for?"
            focused={
              focusedField === "recipient"
            }
            onFocus={() =>
              setFocusedField("recipient")
            }
            onBlur={() =>
              setFocusedField(null)
            }
            onChange={setRecipientName}
          />

          <Field
            label="From"
            value={state.senderName}
            maxLength={80}
            placeholder="Your name"
            focused={
              focusedField === "sender"
            }
            onFocus={() =>
              setFocusedField("sender")
            }
            onBlur={() =>
              setFocusedField(null)
            }
            onChange={setSenderName}
          />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <label
                htmlFor="gift-message"
                className="font-sans text-[.68rem] font-medium uppercase tracking-[.16em] text-navy-900"
              >
                Your Message
              </label>

              <span className="font-sans text-[.7rem] text-ink-muted">
                {state.message.length}/500
              </span>
            </div>

            <textarea
              id="gift-message"
              rows={4}
              maxLength={500}
              value={state.message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              onFocus={() =>
                setFocusedField("message")
              }
              onBlur={() =>
                setFocusedField(null)
              }
              placeholder="Write something that matters. We will write it exactly as you have."
              className={[
                "w-full resize-none rounded-md border bg-white px-5 py-3 font-sans text-[.84rem] leading-[1.8] text-navy-900 outline-none transition-all",
                focusedField === "message"
                  ? "border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,.07)]"
                  : "border-pearl hover:border-navy-900/20",
              ].join(" ")}
            />

            <div className="mt-2">
              <p className="font-sans text-[.72rem] italic text-ink-muted">
                {state.message.length === 0
                  ? "Say something that can be kept."
                  : `${wordCount} ${
                      wordCount === 1
                        ? "word"
                        : "words"
                    } — written by hand inside the box.`}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-3 font-sans text-[.68rem] uppercase tracking-[.12em] text-ink-muted">
              Need a starting point?
            </p>

            <div className="space-y-2">
              {PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() =>
                    setMessage(prompt)
                  }
                  className={[
                    "w-full rounded-xl border px-4 py-3 text-left font-sans text-[.78rem] leading-[1.6] transition-all",
                    state.message === prompt
                      ? "border-gold-500/50 bg-gold-500/5 text-gold-800"
                      : "border-pearl text-ink-soft hover:border-navy-900/25 hover:text-navy-900",
                  ].join(" ")}
                >
                  “{prompt}”
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-4 font-sans text-[.68rem] uppercase tracking-[.12em] text-ink-muted">
            Preview
          </p>

          <div className="relative">
            <div className="relative z-10 rotate-[1deg] rounded-2xl border border-pearl bg-white p-8 shadow-[0_18px_45px_rgba(10,22,40,.08)]">
              <div className="mb-6 flex items-center gap-2.5">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900">
                  <span className="font-serif text-[.75rem] font-light text-gold-400">
                    B
                  </span>
                </div>

                <span className="font-sans text-[.7rem] font-medium tracking-[.1em] text-navy-900">
                  Bleu Amoure
                </span>
              </div>

              <div className="mb-6 h-px w-10 bg-gradient-to-r from-gold-500 to-transparent" />

              {state.recipientName && (
                <p className="mb-4 font-sans text-[.8rem] text-navy-900">
                  To:{" "}
                  <span className="font-medium">
                    {state.recipientName}
                  </span>
                </p>
              )}

              <div className="min-h-[120px] font-serif text-[1rem] font-light italic leading-[1.8] text-navy-900/65">
                {state.message ? (
                  <>“{state.message}”</>
                ) : (
                  <span className="not-italic text-ink-muted/40">
                    Your message will appear
                    here...
                  </span>
                )}
              </div>

              <div className="mt-7 border-t border-pearl pt-5">
                <div className="mb-1.5 h-px w-20 bg-navy-900/10" />

                <p className="font-sans text-[.7rem] tracking-[.08em] text-ink-muted">
                  {state.senderName
                    ? `From ${state.senderName}`
                    : "Your signature here"}
                </p>
              </div>
            </div>

            <div className="absolute inset-2 -z-0 rounded-2xl border border-pearl bg-ivory-dark" />
          </div>

          <p className="mt-8 font-sans text-[.78rem] leading-[1.7] text-ink-muted">
            We write this by hand exactly as
            written. The note is placed inside
            the box before sealing.
          </p>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  maxLength,
  placeholder,
  focused,
  onFocus,
  onBlur,
  onChange,
}: {
  label: string;
  value: string;
  maxLength: number;
  placeholder: string;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="font-sans text-[.68rem] font-medium uppercase tracking-[.16em] text-navy-900">
          {label}
        </label>

        <span className="font-sans text-[.7rem] text-ink-muted">
          {value.length}/{maxLength}
        </span>
      </div>

      <input
        type="text"
        maxLength={maxLength}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        className={[
          "w-full rounded-md border bg-white px-5 py-3 font-sans text-[.9rem] text-navy-900 outline-none transition-all placeholder:text-ink-muted/40",
          focused
            ? "border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,.07)]"
            : "border-pearl hover:border-navy-900/20",
        ].join(" ")}
      />
    </div>
  );
}