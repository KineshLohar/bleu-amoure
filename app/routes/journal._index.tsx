/**
 * /journal — Bleu Amoure
 *
 * Not a blog. A journal.
 * Long-form, honest, photography-led.
 * Written for people who want to understand — not just buy.
 *
 * Sections:
 *   1. Editorial hero header
 *   2. Featured article — large, immersive
 *   3. Secondary articles — 2-column editorial
 *   4. Article grid — 3-column
 *   5. Newsletter strip — dark, minimal
 */

import {Link} from 'react-router';
import {cn} from '~/lib/utils';

// ── Types + Mock Data ─────────────────────────────────────────────────────────

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  tag: string;
}

const ARTICLES: Article[] = [
  {
    slug: 'what-kundan-actually-is',
    title: 'What Kundan Actually Is — And Why It Takes a Lifetime to Learn',
    excerpt:
      'Kundan is not a style. It is a method — one that requires the artisan to work in gold foil, gemstone, and lac simultaneously, layer by layer, without a single step that can be undone. We spent three days in a Jaipur atelier watching it happen.',
    image:
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1800&h=1100&fit=crop&q=95',
    date: 'April 2025',
    readTime: '8 min',
    tag: 'Craft',
  },
  {
    slug: 'how-to-wear-temple-jewelry',
    title: 'How to Wear Temple Jewelry Beyond the Occasion',
    excerpt:
      'Temple jewelry was never meant to live in a box. Here is how women who understand it actually wear it — with jeans, with cotton sarees, with almost nothing at all.',
    image:
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900&h=1100&fit=crop&q=95',
    date: 'March 2025',
    readTime: '5 min',
    tag: 'Wearing',
  },
  {
    slug: 'the-artisans-of-cuttack',
    title: 'The Silver Artisans of Cuttack Are Running Out of Apprentices',
    excerpt:
      'Tarakasi — silver filigree — has been practised in Cuttack for over 500 years. The artisans who remain are, almost without exception, over sixty. We went to find out why.',
    image:
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&h=1100&fit=crop&q=95',
    date: 'February 2025',
    readTime: '11 min',
    tag: 'Stories',
  },
  {
    slug: 'on-giving-jewelry',
    title: 'On Giving Jewelry: What You Are Actually Saying',
    excerpt:
      'A gift of jewelry is unlike any other gift. It does not get used up, worn out, or forgotten in a drawer. It occupies the body of another person. That is a significant act.',
    image:
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=600&fit=crop&q=95',
    date: 'January 2025',
    readTime: '6 min',
    tag: 'Gifting',
  },
  {
    slug: 'polki-vs-diamond',
    title: 'Polki vs Diamond: Why Uncut Is Not a Compromise',
    excerpt:
      'The assumption is that an uncut diamond is an inferior diamond — a stone that was not good enough to be faceted. This is completely wrong, and we want to explain why.',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=600&fit=crop&q=95',
    date: 'December 2024',
    readTime: '7 min',
    tag: 'Materials',
  },
  {
    slug: 'caring-for-your-jewelry',
    title: 'How to Actually Care for Your Jewelry — Without the Jargon',
    excerpt:
      'Most jewelry care advice is written for people who are afraid of their own jewelry. Here is what actually matters, explained simply.',
    image:
      'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=900&h=600&fit=crop&q=95',
    date: 'November 2024',
    readTime: '4 min',
    tag: 'Care',
  },
  {
    slug: 'navratna-nine-stones',
    title: 'The Nine Stones of Navratna and What Each One Carries',
    excerpt:
      'Navratna jewelry is not decoration. Each stone corresponds to a planet, a day, a quality of light. We trace the tradition from ancient texts to the pieces we make today.',
    image:
      'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=900&h=600&fit=crop&q=95',
    date: 'October 2024',
    readTime: '9 min',
    tag: 'Heritage',
  },
];

// ── Tag pill ──────────────────────────────────────────────────────────────────

const TAG_COLORS: Record<string, string> = {
  Craft:    'bg-navy-900/6 text-navy-700',
  Wearing:  'bg-gold-500/10 text-gold-700',
  Stories:  'bg-ivory-dark text-ink-soft border border-pearl',
  Gifting:  'bg-gold-500/10 text-gold-700',
  Materials:'bg-navy-900/6 text-navy-700',
  Care:     'bg-ivory-dark text-ink-soft border border-pearl',
  Heritage: 'bg-gold-500/10 text-gold-700',
};

function Tag({label}: {label: string}) {
  return (
    <span
      className={cn(
        'inline-block px-3 py-1 rounded-full font-sans font-medium',
        TAG_COLORS[label] ?? 'bg-ivory-dark text-ink-soft border border-pearl',
      )}
      style={{fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
    >
      {label}
    </span>
  );
}

// ── Newsletter form ───────────────────────────────────────────────────────────

function NewsletterStrip() {
  return (
    <section className="bg-navy-950 py-20 lg:py-28">
      <div className="container-bleu">
        <div className="max-w-2xl mx-auto text-center">
          {/* Gem */}
          <div className="flex items-center justify-center mb-10">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 1.5L12 7H18L13.5 10.5L15.5 16L10 12.5L4.5 16L6.5 10.5L2 7H8L10 1.5Z"
                stroke="rgba(201,168,76,0.5)"
                strokeWidth="0.75"
                fill="rgba(201,168,76,0.07)"
              />
            </svg>
          </div>

          <span
            className="block font-sans text-gold-500/50 mb-5"
            style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
          >
            New Entries
          </span>

          <h2
            className="font-serif text-ivory font-light leading-tight tracking-tight mb-5"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)'}}
          >
            New articles, when they are ready.
            <br />
            <em className="not-italic text-gold-300">Not before.</em>
          </h2>

          <p
            className="font-sans text-ivory/35 font-light mb-10"
            style={{fontSize: '0.9375rem', lineHeight: 1.75}}
          >
            We write when we have something to say.
            Only then will you hear from us.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-ivory placeholder:text-ivory/25 font-sans text-sm focus:outline-none focus:border-gold-500/50 transition-all duration-300"
            />
            <button
              type="submit"
              className="flex-shrink-0 px-8 py-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-900 font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
              style={{fontSize: '0.7rem', letterSpacing: '0.15em'}}
            >
              Subscribe
            </button>
          </form>

          <p
            className="mt-4 font-sans text-ivory/20"
            style={{fontSize: '0.7rem', letterSpacing: '0.04em'}}
          >
            No noise. Just the journal, when there is something worth reading.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function JournalIndex() {
  const [featured, secondary1, secondary2, ...grid] = ARTICLES;

  return (
    <div className="min-h-screen bg-ivory">

      {/* ── 1. Header ────────────────────────────────────────────── */}
      <div className="bg-ivory-dark border-b border-pearl">
        <div className="container-bleu py-16 lg:py-20">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="h-px w-8 bg-gold-500/50" />
                <span
                  className="font-sans text-gold-600"
                  style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
                >
                  The Journal
                </span>
              </div>
              <h1
                className="font-serif text-navy-900 font-light tracking-tight"
                style={{fontSize: 'clamp(2.25rem, 5vw, 4rem)', lineHeight: 1.08}}
              >
                What we think about
                <br />
                <em className="not-italic text-gold-600">when we think about jewelry.</em>
              </h1>
            </div>

            {/* Tag filters — all tag pills, no active state needed for now */}
            <div className="hidden lg:flex items-center gap-2 self-end pb-1">
              {['All', 'Craft', 'Wearing', 'Stories', 'Materials', 'Gifting'].map((t) => (
                <button
                  key={t}
                  className={cn(
                    'px-4 py-2 rounded-full font-sans text-xs tracking-wide transition-all',
                    t === 'All'
                      ? 'bg-navy-900 text-ivory'
                      : 'border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-bleu">

        {/* ── 2. Featured article ──────────────────────────────── */}
        <div className="py-14 lg:py-16 border-b border-pearl">
          <Link
            to={`/journal/${featured.slug}`}
            className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Image — left 7 cols */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-2xl"
              style={{aspectRatio: '16/10'}}
            >
              <img
                src={featured.image}
                alt={featured.title}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
              />
              {/* Subtle vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content — right 5 cols */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-6">
                <Tag label={featured.tag} />
                <span
                  className="font-sans text-ink-muted"
                  style={{fontSize: '0.775rem'}}
                >
                  {featured.date} · {featured.readTime} read
                </span>
              </div>

              <h2
                className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-5 group-hover:text-gold-800 transition-colors duration-300"
                style={{fontSize: 'clamp(1.625rem, 2.5vw, 2.5rem)', lineHeight: 1.2}}
              >
                {featured.title}
              </h2>

              <p
                className="font-sans text-ink-soft font-light leading-relaxed mb-8"
                style={{fontSize: '0.9375rem', lineHeight: 1.8}}
              >
                {featured.excerpt}
              </p>

              <div className="flex items-center gap-3 group-hover:gap-5 transition-all duration-300">
                <span
                  className="font-sans text-gold-700 border-b border-gold-500/40 group-hover:border-gold-500 pb-px transition-colors"
                  style={{fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
                >
                  Read Article
                </span>
                <svg
                  width="16" height="8" viewBox="0 0 16 8" fill="none"
                  className="text-gold-600 group-hover:translate-x-1 transition-transform duration-300"
                >
                  <path d="M0 4H14M10 1L14.5 4L10 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* ── 3. Secondary articles — 2-col editorial ─────────── */}
        <div className="py-14 lg:py-16 border-b border-pearl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {[secondary1, secondary2].filter(Boolean).map((article, i) => (
              <Link
                key={article.slug}
                to={`/journal/${article.slug}`}
                className="group flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-6 items-start"
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden rounded-xl flex-shrink-0 w-full sm:w-44 lg:w-full xl:w-44"
                  style={{aspectRatio: '1/1'}}
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Tag label={article.tag} />
                    <span
                      className="font-sans text-ink-muted"
                      style={{fontSize: '0.725rem'}}
                    >
                      {article.date}
                    </span>
                  </div>
                  <h3
                    className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-3 group-hover:text-gold-800 transition-colors duration-300"
                    style={{fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)', lineHeight: 1.25}}
                  >
                    {article.title}
                  </h3>
                  <p
                    className="font-sans text-ink-soft font-light leading-relaxed mb-4"
                    style={{fontSize: '0.8125rem', lineHeight: 1.75, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}
                  >
                    {article.excerpt}
                  </p>
                  <span
                    className="font-sans text-gold-700"
                    style={{fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
                  >
                    {article.readTime} read
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── 4. Article grid ──────────────────────────────────── */}
        <div className="py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {grid.map((article, i) => (
              <Link
                key={article.slug}
                to={`/journal/${article.slug}`}
                className="group"
                style={{
                  animation: 'cardEnter 0.6s cubic-bezier(0.16,1,0.3,1) both',
                  animationDelay: `${i * 70}ms`,
                }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-5">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-navy-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <Tag label={article.tag} />
                  <span
                    className="font-sans text-ink-muted"
                    style={{fontSize: '0.725rem'}}
                  >
                    {article.date} · {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-3 group-hover:text-gold-800 transition-colors duration-300"
                  style={{fontSize: 'clamp(1.0625rem, 1.5vw, 1.25rem)', lineHeight: 1.3}}
                >
                  {article.title}
                </h3>

                {/* Excerpt — 3 lines max */}
                <p
                  className="font-sans text-ink-soft font-light leading-relaxed"
                  style={{
                    fontSize: '0.875rem',
                    lineHeight: 1.75,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {article.excerpt}
                </p>

                {/* Gold underline on hover */}
                <div className="mt-4 h-[1.5px] w-0 group-hover:w-10 bg-gold-500/60 transition-all duration-500" />
              </Link>
            ))}
          </div>

          {/* Load more — quiet link, no button */}
          <div className="text-center mt-16 pt-10 border-t border-pearl">
            <div className="flex items-center justify-center gap-4 mb-6 opacity-20">
              <div className="h-px w-14 bg-gold-500" />
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1L7 4.5H11L8 6.5L9 10L6 8L3 10L4 6.5L1 4.5H5L6 1Z"
                  stroke="#C9A84C" strokeWidth="0.75" fill="none" />
              </svg>
              <div className="h-px w-14 bg-gold-500" />
            </div>
            <p className="font-sans text-ink-muted" style={{fontSize: '0.8125rem'}}>
              {ARTICLES.length} articles · More coming soon
            </p>
          </div>
        </div>
      </div>

      {/* ── 5. Newsletter ─────────────────────────────────────────── */}
      <NewsletterStrip />

      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}