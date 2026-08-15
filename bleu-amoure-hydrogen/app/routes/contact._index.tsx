
import { useState } from 'react';
import { Link, useFetcher } from 'react-router';
import { MessageCircle, Mail, Clock, CheckCircle } from 'lucide-react';
import { cn } from '~/lib/utils';
import { submitContactForm } from '~/lib/contact/contact.service.server';
import type { Route } from './+types/contact._index';
import { captureException } from '~/lib/infrastructure/monitoring.server';
import { ContactFormSchema } from '~/lib/contact/contact.validation';

export async function action({
  request,
}: Route.ActionArgs) {

  try {

    const formData =
      await request.formData();

    /*
      Honeypot
    */
    const website =
      String(
        formData.get(
          'website',
        ) ?? '',
      );

    if (
      website
    ) {
      return Response.json({
        success: true,
      });
    }

    const parsed =
      ContactFormSchema.safeParse(
        {
          name:
            formData.get(
              'name',
            ),

          email:
            formData.get(
              'email',
            ),

          subject:
            formData.get(
              'subject',
            ),

          message:
            formData.get(
              'message',
            ),
        },
      );

    if (
      !parsed.success
    ) {

      return Response.json(
        {
          success:
            false,

          error:
            parsed.error
              .issues[0]
              ?.message ??
            'Invalid form data',
        },
        {
          status: 400,
        },
      );
    }

    await submitContactForm(
      parsed.data,
    );

    return Response.json({
      success: true,
    });

  } catch (
  error
  ) {

    captureException(
      error,
      {
        metadata: {
          operation:
            'contact_form_action',
        },
      },
    );

    return Response.json(
      {
        success:
          false,

        error:
          'Unable to send message. Please try again later.',
      },
      {
        status: 500,
      },
    );
  }
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-4 mb-7">
      <div className="h-px w-8 bg-gold-500/50" />
      <span
        className="font-sans text-gold-600"
        style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}
      >
        {children}
      </span>
    </div>
  );
}

// ── FAQ data ──────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: 'How long does delivery take?',
    a: 'Every piece is made to order. Standard delivery is 7–10 business days after your piece is completed. Expedited options (1–2 days after dispatch) are available at checkout.',
  },
  {
    q: 'Can I get a custom size?',
    a: 'Yes. Rings, bangles, and necklace lengths can all be customised. Add a note at checkout with your measurements, or message us before ordering and we will help you figure out the right size.',
  },
  {
    q: 'What is your return policy?',
    a: 'We accept returns within 30 days of delivery — unused, in original packaging. We cover return shipping. Custom-sized pieces are non-returnable unless they arrive incorrectly made, in which case we remake them immediately.',
  },
  {
    q: 'How durable is the gold plating?',
    a: 'Our pieces use 22K gold plating on brass. With proper care — storing in the velvet pouch, keeping away from moisture and chemicals — the plating lasts years of regular wear.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Currently we ship across India. International shipping to select countries is coming soon. If you are ordering from outside India, email us and we will do our best to accommodate.',
  },
];

// ── FAQ Item ──────────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-pearl">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between py-5 text-left group"
        aria-expanded={open}
      >
        <span
          className="font-sans font-medium text-navy-900 group-hover:text-gold-700 transition-colors pr-8 leading-snug"
          style={{ fontSize: '0.9375rem' }}
        >
          {q}
        </span>
        {/* Plus → × */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className={cn(
            'flex-shrink-0 mt-1 text-ink-muted transition-transform duration-300',
            open && 'rotate-45',
          )}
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
        className={cn(
          'overflow-hidden transition-all',
          open ? 'max-h-56 pb-5' : 'max-h-0',
        )}
        style={{
          transitionDuration: '350ms',
          transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <p
          className="font-sans text-ink-soft leading-relaxed"
          style={{ fontSize: '0.9rem', lineHeight: 1.85 }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

// ── Contact Form ──────────────────────────────────────────────────────────────

const SUBJECTS = [
  'Order enquiry',
  'Custom sizing',
  'Gifting help',
  'Return request',
  'Something else',
];

function ContactForm() {
  const fetcher = useFetcher<{
    success: boolean;
    error?: string;
  }>();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [focused, setFocused] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const sending = fetcher.state !== 'idle';

  const fieldClass = (field: string) =>
    cn(
      'w-full px-5 py-4 rounded-xl border bg-white font-sans text-navy-900 placeholder:text-ink-muted/45 focus:outline-none transition-all duration-300',
      focused === field
        ? 'border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.07)]'
        : 'border-pearl hover:border-navy-900/20',
    );

  if (fetcher.data?.success) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/25 flex items-center justify-center mb-6">
          <CheckCircle size={22} className="text-gold-500" />
        </div>
        <h3
          className="font-serif text-navy-900 font-light mb-3"
          style={{ fontSize: '1.75rem' }}
        >
          We have your message.
        </h3>
        <p className="font-sans text-ink-soft" style={{ fontSize: '0.9375rem' }}>
          Expect a reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <fetcher.Form method='post' className="space-y-5">
      <div
        aria-hidden="true"
        className="hidden"
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-sans text-navy-900 mb-2.5"
            style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            name='name'
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
            placeholder="Priya Mehta"
            required
            className={fieldClass('name')}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block font-sans text-navy-900 mb-2.5"
            style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            name='email'
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
            placeholder="priya@email.com"
            required
            className={fieldClass('email')}
          />
        </div>
      </div>
      <input
        type="hidden"
        name="subject"
        value={form.subject}
      />
      {/* Subject pills */}
      <div>
        <p
          className="font-sans text-navy-900 mb-3"
          style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
        >
          What is this about?
        </p>
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setForm((f) => ({ ...f, subject: s }))}
              className={cn(
                'px-4 py-2 rounded-full border font-sans transition-all duration-200',
                form.subject === s
                  ? 'bg-navy-900 border-navy-900 text-ivory'
                  : 'border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
              )}
              style={{ fontSize: '0.8125rem' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block font-sans text-navy-900 mb-2.5"
          style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
        >
          Your Message
        </label>
        <textarea
          id="contact-message"
          name='message'
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
          placeholder="Tell us what you need. We read everything."
          required
          rows={5}
          className={cn(fieldClass('message'), 'resize-none')}
        />
      </div>
      {fetcher.data?.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">
            {
              fetcher.data.error
            }
          </p>
        </div>
      )}
      <button
        type="submit"
        disabled={sending || !form.name || !form.email || !form.message}
        className="w-full py-4 bg-navy-900 hover:bg-navy-800 text-ivory rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        style={{ fontSize: '0.75rem', letterSpacing: '0.15em' }}
      >
        {sending ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
            Sending
          </span>
        ) : (
          'Send Message'
        )}
      </button>
    </fetcher.Form>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Contact() {
  return (
    <div className="min-h-screen bg-ivory">

      {/* ─────────────────────────────────────────────────────────────
          1. HEADER — no image, text only
          The restraint is intentional.
          ───────────────────────────────────────────────────────────── */}
      <div className="bg-ivory-dark border-b border-pearl">
        <div className="container-bleu py-16 lg:py-20">
          <SectionLabel>Contact</SectionLabel>
          <h1
            className="font-serif text-navy-900 font-light tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.05 }}
          >
            We are here.
            <br />
            <em className="not-italic text-gold-600">Talk to us.</em>
          </h1>
          <p
            className="mt-5 font-sans text-ink-soft font-light"
            style={{ fontSize: '1rem', maxWidth: '38ch', lineHeight: 1.85 }}
          >
            Real people. No bots. No ticket numbers.
            Every message is read by someone who cares about your experience.
          </p>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. BODY — form left, FAQ right
          ───────────────────────────────────────────────────────────── */}
      <div className="container-bleu py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* ── Left: channels + form ──────────────────────────────── */}
          <div className="lg:col-span-7 space-y-10">

            {/* Direct channels */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-6 rounded-2xl border border-pearl bg-white hover:border-[#25D366]/40 hover:shadow-luxury transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/10 flex items-center justify-center mb-5 group-hover:bg-[#25D366]/15 transition-colors">
                  <MessageCircle size={20} className="text-[#25D366]" />
                </div>
                <p
                  className="font-sans font-semibold text-navy-900 mb-1"
                  style={{ fontSize: '0.9375rem' }}
                >
                  WhatsApp
                </p>
                <p
                  className="font-sans text-ink-soft font-light leading-relaxed flex-1 mb-4"
                  style={{ fontSize: '0.875rem', lineHeight: 1.7 }}
                >
                  Fastest response. Mon–Sat, 10am – 7pm IST.
                </p>
                <div className="flex items-center gap-2 text-[#25D366]">
                  <Clock size={13} />
                  <span className="font-sans" style={{ fontSize: '0.75rem' }}>
                    Replies in under 2 hours
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@bleuamoure.com"
                className="group flex flex-col p-6 rounded-2xl border border-pearl bg-white hover:border-gold-500/30 hover:shadow-luxury transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/15 transition-colors">
                  <Mail size={20} className="text-gold-600" />
                </div>
                <p
                  className="font-sans font-semibold text-navy-900 mb-1"
                  style={{ fontSize: '0.9375rem' }}
                >
                  Email
                </p>
                <p
                  className="font-sans text-ink-soft font-light leading-relaxed flex-1 mb-4"
                  style={{ fontSize: '0.875rem', lineHeight: 1.7 }}
                >
                  hello@bleuamoure.com — for detailed enquiries, custom requests, or anything that needs thought.
                </p>
                <div className="flex items-center gap-2 text-gold-600">
                  <Clock size={13} />
                  <span className="font-sans" style={{ fontSize: '0.75rem' }}>
                    Replies within 1 business day
                  </span>
                </div>
              </a>
            </div>

            {/* Separator */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-pearl" />
              <span
                className="font-sans text-ink-muted"
                style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}
              >
                or
              </span>
              <div className="h-px flex-1 bg-pearl" />
            </div>

            {/* Form */}
            <div>
              <h2
                className="font-serif text-navy-900 font-light tracking-tight mb-8"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Send us a message.
              </h2>
              <ContactForm />
            </div>
          </div>

          {/* ── Right: FAQ — sticky on desktop ─────────────────────── */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2
                className="font-serif text-navy-900 font-light tracking-tight mb-8"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Common questions.
              </h2>

              <div>
                {FAQS.map((faq) => (
                  <FaqItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-pearl">
                <p className="font-sans text-ink-soft" style={{ fontSize: '0.875rem' }}>
                  More detailed answers in our{' '}
                  <Link
                    to="/policies/shipping"
                    className="text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-colors"
                  >
                    policies.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CLOSING NOTE
          Dark. Human. No CTA. Just the truth.
          ───────────────────────────────────────────────────────────── */}
      <div className="bg-navy-950 py-14 border-t border-gold-500/8">
        <div className="container-bleu text-center max-w-xl mx-auto">
          <p
            className="font-serif text-ivory/50 font-light italic leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', lineHeight: 1.65 }}
          >
            &ldquo;We are a small team. When you write to us,
            a person reads it — not a system. That matters to us.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-px w-10 bg-gold-500/20" />
            <span
              className="font-sans text-ivory/20"
              style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
            >
              Bleu Amoure
            </span>
            <div className="h-px w-10 bg-gold-500/20" />
          </div>
        </div>
      </div>

    </div>
  );
}