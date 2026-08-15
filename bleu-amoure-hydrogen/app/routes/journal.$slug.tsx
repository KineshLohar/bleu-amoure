/**
 * /journal/$slug — Bleu Amoure
 *
 * Full article page.
 * Typography-first. Long-form. No sidebar ads, no "you might like" interruptions.
 * Related articles only at the very end.
 *
 * When connecting to Shopify Blogs:
 *   Replace ARTICLE_CONTENT with storefront.query(ARTICLE_QUERY, {variables: {blogHandle: 'journal', articleHandle: slug}})
 */

import {useParams, Link} from 'react-router';
import {cn} from '~/lib/utils';

// ── Article data ──────────────────────────────────────────────────────────────

interface ArticleFull {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  tag: string;
  body: React.ReactNode;
  related: string[]; // slugs
}

// ── Full article content ──────────────────────────────────────────────────────

const ARTICLES: Record<string, ArticleFull> = {
  'what-kundan-actually-is': {
    slug: 'what-kundan-actually-is',
    title: 'What Kundan Actually Is — And Why It Takes a Lifetime to Learn',
    excerpt:
      'Kundan is not a style. It is a method — one that requires the artisan to work in gold foil, gemstone, and lac simultaneously, layer by layer, without a single step that can be undone.',
    image:
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1800&h=900&fit=crop&q=95',
    date: 'April 2025',
    readTime: '8 min',
    tag: 'Craft',
    related: ['the-artisans-of-cuttack', 'polki-vs-diamond'],
    body: (
      <>
        <p>
          The word Kundan means &ldquo;pure gold.&rdquo; But to call Kundan jewelry simply
          &ldquo;gold jewelry&rdquo; is like calling a Mughal miniature painting simply
          &ldquo;a small picture.&rdquo; The word captures one ingredient and misses everything
          that matters.
        </p>

        <p>
          We spent three days in a workshop in Jaipur&apos;s old city watching a Kundan
          artisan named Ramesh Soni work on a single choker. He is fifty-eight years old and
          has been doing this since he was twelve. He learned from his father, who learned
          from his father. The skill is not taught in schools.
        </p>

        <h2>The Process, in Sequence</h2>

        <p>
          Kundan work begins with the gold framework — a structure of pure gold sheets bent
          and soldered into the shape of the finished piece. This alone takes days. The gold
          must be pure enough (24K, or very close to it) to be malleable without cracking,
          but structured enough to hold its shape under the pressure of what comes next.
        </p>

        <p>
          Into the framework goes lac — a natural resin derived from the secretions of the
          lac insect, heated until liquid and poured into the cells of the gold structure.
          The lac hardens as it cools, creating a firm base. It is also what gives Kundan
          pieces their characteristic weight — that satisfying heaviness when you hold one
          in your palm.
        </p>

        <p>
          Then the gems. This is where Ramesh spends most of his time. Each stone is set
          into its cell individually, pressed into place with a burnishing tool, and then
          surrounded by a thin ribbon of pure gold foil — pushed down over the edge of the
          stone to hold it. No adhesive. No prongs. The gold itself is the setting.
        </p>

        <blockquote>
          &ldquo;You cannot rush the gold. If you push too hard, it tears.
          If you push too soft, the stone moves. You learn the pressure
          over years.&rdquo;
          <cite>— Ramesh Soni, Jaipur</cite>
        </blockquote>

        <p>
          The reverse side of a Kundan piece is finished in meenakari — enamel work in
          intricate patterns, often in colors that complement the stones on the front.
          This is the part almost no one sees. It exists because the artisans believe
          a piece should be complete, even in the parts that face inward.
        </p>

        <h2>Why It Cannot Be Automated</h2>

        <p>
          The burnishing of gold foil around each individual stone requires a sensitivity
          that no machine has yet been able to replicate. The pressure required varies
          depending on the hardness of the stone, the thickness of the foil, and the
          ambient temperature of the workshop. Ramesh adjusts constantly, without
          thinking about it, the way a musician adjusts their grip mid-phrase.
        </p>

        <p>
          There are machines that can set stones in cast-metal jewelry using prong or
          bezel settings. But the Kundan method — foil against stone, pressed by hand —
          has no mechanical equivalent. Each piece requires a human being with a particular
          kind of attentiveness that is cultivated over decades.
        </p>

        <h2>What You Are Buying</h2>

        <p>
          When you buy a Kundan piece from Bleu Amoure, you are buying somewhere between
          forty and one hundred and forty hours of a craftsman&apos;s time, depending on
          the complexity. You are buying material that has been sourced and checked.
          You are buying a method that is older than most of the institutions that currently
          govern the country where it was made.
        </p>

        <p>
          You are also buying something that cannot be made more efficiently without
          ceasing to be what it is. That is not a limitation. That is the point.
        </p>
      </>
    ),
  },

  'the-artisans-of-cuttack': {
    slug: 'the-artisans-of-cuttack',
    title: 'The Silver Artisans of Cuttack Are Running Out of Apprentices',
    excerpt:
      'Tarakasi — silver filigree — has been practised in Cuttack for over 500 years. The artisans who remain are, almost without exception, over sixty.',
    image:
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1800&h=900&fit=crop&q=95',
    date: 'February 2025',
    readTime: '11 min',
    tag: 'Stories',
    related: ['what-kundan-actually-is', 'caring-for-your-jewelry'],
    body: (
      <>
        <p>
          Cuttack is called the Silver City. It has been called that for centuries — not
          metaphorically, but literally. The city&apos;s old craftsmen district, called
          Nayasarak, has been home to silver filigree workers since the Mughal period.
          The craft is called Tarakasi, from the Sanskrit words for wire and pull.
        </p>

        <p>
          The process begins with pure silver being drawn through a series of progressively
          smaller holes until it becomes a wire finer than a human hair. This wire is then
          twisted, bent, and soldered into patterns of extraordinary delicacy — flowers,
          geometric lattices, the forms of gods — without any backing structure to support
          it. The finished piece holds its shape through the precision of its joinery alone.
        </p>

        <blockquote>
          &ldquo;My father taught me. His father taught him. I have three sons.
          None of them wanted to learn. This is the situation.&rdquo;
          <cite>— Master craftsman, Nayasarak, Cuttack</cite>
        </blockquote>

        <p>
          The master craftsman we spoke to — he asked us not to use his name — is
          sixty-seven. He has been working in Tarakasi since he was fourteen. His hands
          move with the confidence of someone who has performed the same precise motions
          for fifty years. He earns approximately ₹400 per day for work that takes ten
          hours and requires a lifetime of skill to do at all.
        </p>

        <h2>Why It Is Disappearing</h2>

        <p>
          The economics are not difficult to understand, even if they are difficult to
          accept. A young person in Cuttack today can earn more in a call center, a
          factory, or a delivery job than they can in the first decade of learning Tarakasi.
          The craft takes years to become profitable for the artisan. Most young people
          are not willing, or cannot afford, to wait.
        </p>

        <p>
          There is also a perception problem. Machine-made silver jewelry — cast, not
          wrought — is available at a fraction of the price of Tarakasi. For buyers who
          cannot see the difference, or for whom the difference does not matter, the
          choice is obvious. This compresses prices further. The craftsmen who remain
          are caught between buyers who want low prices and young people who cannot
          survive on those prices long enough to learn the skill.
        </p>

        <h2>What We Are Doing</h2>

        <p>
          Every silver piece we sell at Bleu Amoure is made by Tarakasi craftsmen in
          Cuttack. We pay above market rate — not because it is a marketing position,
          but because below-market rates are what is killing the craft. We are not
          alone in doing this, but we are not yet numerous enough to matter at scale.
        </p>

        <p>
          We do not know how to solve this problem entirely. We know how to make sure
          that the craftsmen who make our pieces are paid well enough to continue doing
          so, and that when you buy a silver piece from us, you are participating in
          something that is, in a small way, worth preserving.
        </p>
      </>
    ),
  },

  'on-giving-jewelry': {
    slug: 'on-giving-jewelry',
    title: 'On Giving Jewelry: What You Are Actually Saying',
    excerpt:
      'A gift of jewelry is unlike any other gift. It does not get used up, worn out, or forgotten in a drawer. It occupies the body of another person. That is a significant act.',
    image:
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=1800&h=900&fit=crop&q=95',
    date: 'January 2025',
    readTime: '6 min',
    tag: 'Gifting',
    related: ['what-kundan-actually-is', 'how-to-wear-temple-jewelry'],
    body: (
      <>
        <p>
          Consider what happens when you give someone a piece of jewelry. The object moves
          from your hands to theirs. They open it — or you place it on them. And then it
          becomes part of how they move through the world. It sits at their throat, their
          wrist, their finger. It catches light in meetings and in ordinary mornings.
          It is there when other people are not.
        </p>

        <p>
          This is different from giving a book, which will be read and shelved.
          Different from clothing, which will be worn and eventually discarded.
          Jewelry, given correctly, is kept for life. Often for longer.
        </p>

        <h2>What You Are Saying</h2>

        <p>
          Every gift communicates something. A gift of jewelry communicates something
          that most people cannot quite put into words, which is perhaps why jewelry
          exists as a category of gift at all — it says things that language does not
          do efficiently.
        </p>

        <p>
          It says: I thought about what would last. I thought about what would suit you
          specifically, not just anyone. I thought about what would be present even when
          I am not. I thought about the future, not just the occasion.
        </p>

        <blockquote>
          &ldquo;We gift things we want to say but cannot quite find the words for.
          Jewelry says it without speaking — and says it again, every time it is worn.&rdquo;
        </blockquote>

        <h2>The Piece Matters</h2>

        <p>
          Not all jewelry says these things equally. A piece chosen with genuine attention
          to the person — their style, the way they dress, what they already own, what would
          fill a gap — carries a different weight than something chosen quickly from a display.
          The recipient almost always knows the difference.
        </p>

        <p>
          This is why we wrote the gifting guide we did. Not to make it easier to buy
          something, but to make it more likely that what you buy will be right.
          A gift of jewelry that is wrong is not a neutral event. It is a missed
          opportunity to say something that mattered.
        </p>
      </>
    ),
  },

  'how-to-wear-temple-jewelry': {
    slug: 'how-to-wear-temple-jewelry',
    title: 'How to Wear Temple Jewelry Beyond the Occasion',
    excerpt:
      'Temple jewelry was never meant to live in a box. Here is how women who understand it actually wear it.',
    image:
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1800&h=900&fit=crop&q=95',
    date: 'March 2025',
    readTime: '5 min',
    tag: 'Wearing',
    related: ['what-kundan-actually-is', 'on-giving-jewelry'],
    body: (
      <>
        <p>
          There is a particular kind of jewelry owner who keeps their best pieces
          in boxes for occasions that feel worthy enough. The temple jhumkas come out
          for weddings, for Diwali, for family events. The rest of the year, they sit.
        </p>

        <p>
          We understand the impulse. But we think it is wrong — not morally, but
          practically. Jewelry kept in boxes does not get worn. Jewelry that does not
          get worn does not do what it was made to do.
        </p>

        <h2>The Case for Wearing It More</h2>

        <p>
          Temple jewelry was not originally ceremonial in the sense of being reserved
          for rare occasions. It was worn by devadasis and court women as part of daily
          dress — heavy, gold, present. The idea that it belongs only to special moments
          is a modern restriction, not a traditional one.
        </p>

        <p>
          The women who wear temple jewelry most confidently — the ones whose pieces
          look like they belong rather than like a costume — wear them frequently enough
          that they have forgotten to think about wearing them. The earrings go on with
          the coffee. The pendant is straightened in the elevator. This is the relationship
          with jewelry worth having.
        </p>

        <h2>What Works</h2>

        <p>
          Temple jhumkas with a plain white cotton kurta. The contrast is not a mistake —
          it is the point. The simplicity of the fabric makes the craftsmanship visible.
        </p>

        <p>
          A temple pendant with dark denim and a silk shirt. The gold reads as intentional
          rather than dressy. It grounds the outfit rather than elevating it.
        </p>

        <p>
          A single temple bangle with everything. Alone, it is quieter than a set. It says
          that you know what you are doing.
        </p>
      </>
    ),
  },

  'polki-vs-diamond': {
    slug: 'polki-vs-diamond',
    title: 'Polki vs Diamond: Why Uncut Is Not a Compromise',
    excerpt:
      'The assumption is that an uncut diamond is an inferior diamond. This is completely wrong.',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1800&h=900&fit=crop&q=95',
    date: 'December 2024',
    readTime: '7 min',
    tag: 'Materials',
    related: ['what-kundan-actually-is', 'caring-for-your-jewelry'],
    body: (
      <>
        <p>
          The word &ldquo;uncut&rdquo; in gemstone terminology carries an unfortunate
          connotation — it sounds like something unfinished, something that has not yet
          become what it is supposed to be. This is exactly backwards.
        </p>

        <p>
          A Polki stone is a diamond in its natural form — the shape it emerged from
          the earth in, cleaned and polished on its surfaces but not faceted. What
          faceting does is redirect light — it creates the spectacular fire and
          brilliance we associate with modern diamonds. What it removes is the natural
          character of the stone itself.
        </p>

        <h2>Different Kinds of Light</h2>

        <p>
          A faceted diamond and a Polki stone interact with light in fundamentally
          different ways. The faceted stone reflects and refracts — it throws light back
          at you from multiple angles simultaneously, creating sparkle. The Polki stone
          absorbs and diffuses — it glows rather than sparkles, with a softer, warmer
          quality that changes dramatically depending on the light around it.
        </p>

        <p>
          In candlelight, a Polki piece is extraordinary. In morning sun, it is
          extraordinary differently. In a fluorescent office, it is quiet. This is not
          a weakness. It is how natural stones behave.
        </p>

        <blockquote>
          &ldquo;Polki has a human quality. It responds to its environment.
          A brilliant-cut diamond looks the same everywhere. That is its
          virtue and its limitation.&rdquo;
        </blockquote>

        <h2>The Price Question</h2>

        <p>
          Polki is less expensive than cut diamonds of equivalent carat weight. This
          sometimes leads buyers to assume they are choosing a lesser thing. They are
          choosing a different thing. The labor of Kundan-style Polki setting is
          extraordinary — far more intensive than the prong or bezel settings used
          for most diamond jewelry. What you save on the stone, you gain in the craft.
        </p>
      </>
    ),
  },

  'caring-for-your-jewelry': {
    slug: 'caring-for-your-jewelry',
    title: 'How to Actually Care for Your Jewelry — Without the Jargon',
    excerpt:
      'Most jewelry care advice is written for people who are afraid of their own jewelry. Here is what actually matters.',
    image:
      'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=1800&h=900&fit=crop&q=95',
    date: 'November 2024',
    readTime: '4 min',
    tag: 'Care',
    related: ['what-kundan-actually-is', 'the-artisans-of-cuttack'],
    body: (
      <>
        <p>
          Most jewelry care advice amounts to: put it in a box, never touch it, never
          wear it near water, keep it away from chemicals, air, and light, and one day
          give it to your grandchildren in perfect condition. This is not useful advice.
          Jewelry exists to be worn.
        </p>

        <h2>The Actual Rules</h2>

        <p>
          <strong>Chemicals are the real enemy.</strong> Perfume, hairspray, sunscreen,
          and cleaning products damage plating and dull stones over time. Put your
          jewelry on last, after everything else. Take it off first when you get home.
          This single habit extends the life of a piece more than anything else.
        </p>

        <p>
          <strong>Water is complicated.</strong> Fresh water will not immediately damage
          most jewelry, but repeated exposure — showering with your pieces on every day —
          gradually affects gold plating and can weaken adhesives if any are used.
          Swimming pools are genuinely bad: chlorine is harsh on most metals. Salt water
          is harsh in a different way. The rule is simple: take your jewelry off before
          water activities.
        </p>

        <p>
          <strong>Storage matters more than cleaning.</strong> The main risk with stored
          jewelry is pieces scratching each other. Keep them separate — in the velvet
          pouches they came in, or in a lined jewelry box with individual compartments.
          This is a more practical concern than humidity or temperature for most pieces.
        </p>

        <h2>Cleaning — Simply</h2>

        <p>
          For gold-plated pieces: a soft, dry cloth after wearing. That is usually enough.
          For a deeper clean: a cloth barely dampened with plain water, then dried
          immediately. No ultrasonic cleaners, no commercial jewelry cleaners, no
          toothbrushes — these are all too harsh for plated surfaces.
        </p>

        <p>
          For silver pieces: a silver polishing cloth when they start to look dull.
          This is the correct tool for the job. A small amount of tarnish is normal and
          can be reversed easily. The goal is not to be anxious about tarnish — it is
          to know that when it appears, you know how to address it.
        </p>
      </>
    ),
  },

  'navratna-nine-stones': {
    slug: 'navratna-nine-stones',
    title: 'The Nine Stones of Navratna and What Each One Carries',
    excerpt:
      'Navratna jewelry is not decoration. Each stone corresponds to a planet, a day, a quality of light.',
    image:
      'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=1800&h=900&fit=crop&q=95',
    date: 'October 2024',
    readTime: '9 min',
    tag: 'Heritage',
    related: ['what-kundan-actually-is', 'polki-vs-diamond'],
    body: (
      <>
        <p>
          Navratna means &ldquo;nine gems.&rdquo; The tradition of grouping these specific
          nine stones — ruby, pearl, red coral, emerald, yellow sapphire, diamond, blue
          sapphire, hessonite, and cat&apos;s eye — predates most of the religious and
          philosophical texts we still read today. The specific arrangement is described
          in the Agni Purana, the Garuda Purana, and several Ayurvedic texts, each
          giving slightly different accounts of why these nine and not others.
        </p>

        <p>
          The organizing principle is the Navagraha — the nine celestial bodies that
          Vedic astrology holds to influence human experience. Each stone corresponds
          to one of these bodies, and wearing the stone is understood to modulate
          the influence of its corresponding planet.
        </p>

        <h2>The Nine, in Brief</h2>

        <p>
          <strong>Ruby</strong> corresponds to the Sun — vitality, authority, the self.
          It is traditionally set at the center of the Navratna piece. <strong>Pearl</strong>
          corresponds to the Moon — emotional life, intuition, the tides of feeling.
          <strong>Red coral</strong> corresponds to Mars — energy, courage, action.
        </p>

        <p>
          <strong>Emerald</strong> corresponds to Mercury — communication, intellect, trade.
          <strong>Yellow sapphire</strong> corresponds to Jupiter — wisdom, prosperity,
          good fortune. <strong>Diamond</strong> (or white sapphire as a substitute)
          corresponds to Venus — beauty, pleasure, creative expression.
        </p>

        <p>
          <strong>Blue sapphire</strong> corresponds to Saturn — discipline, karma, time.
          It is considered the most powerful and sometimes the most difficult of the nine.
          <strong>Hessonite</strong> corresponds to Rahu, the North Node of the moon —
          ambition, worldly desire, unconventional paths. <strong>Cat&apos;s eye</strong>
          corresponds to Ketu, the South Node — spiritual seeking, past lives, detachment.
        </p>

        <h2>What This Means for the Piece</h2>

        <p>
          A Navratna piece is not merely decorative. It is understood to be functional —
          to contain and moderate the energies of all nine celestial influences
          simultaneously. This is why the arrangement of stones matters: traditionally,
          the ruby is central, surrounded by the others in a specific order.
        </p>

        <p>
          Whether you hold these beliefs is, of course, your own matter. What is
          undeniable is that a Navratna piece, made with genuine stones set in gold by
          a craftsman who understands the tradition, is an object of extraordinary
          richness — in color, in meaning, in weight. You do not have to believe in the
          planets to appreciate that something so considered is worth wearing.
        </p>
      </>
    ),
  },
};

// ── Sibling articles list (for related section) ───────────────────────────────

const ARTICLE_INDEX: Record<string, {title: string; image: string; date: string; readTime: string; tag: string}> = Object.fromEntries(
  Object.entries(ARTICLES).map(([slug, art]) => [
    slug,
    {title: art.title, image: art.image, date: art.date, readTime: art.readTime, tag: art.tag},
  ]),
);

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

// ── Page ──────────────────────────────────────────────────────────────────────

export default function JournalArticle() {
  const {slug = ''} = useParams<{slug: string}>();
  const article = ARTICLES[slug];

  if (!article) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="mb-8 opacity-10">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            <path d="M28 4L33 20H50L36.5 30L42 46L28 37L14 46L19.5 30L6 20H23L28 4Z"
              stroke="#0A1628" strokeWidth="1" fill="none" />
          </svg>
        </div>
        <h1 className="font-serif text-navy-900 font-light mb-4" style={{fontSize: '2.5rem'}}>
          This article doesn&apos;t exist.
        </h1>
        <Link
          to="/journal"
          className="font-sans text-gold-700 border-b border-gold-500/40 pb-px transition-colors text-sm tracking-widest uppercase"
        >
          Back to the Journal
        </Link>
      </div>
    );
  }

  const relatedArticles = article.related
    .map((s) => ARTICLE_INDEX[s])
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-ivory">

      {/* ── Hero image ───────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden"
        style={{height: 'clamp(400px, 55vh, 680px)'}}
      >
        <img
          src={article.image}
          alt={article.title}
          loading="eager"
          className="w-full h-full object-cover"
          style={{
            animation: 'heroZoom 8s cubic-bezier(0.16,1,0.3,1) both',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(250,247,242,1) 0%, rgba(250,247,242,0.4) 40%, rgba(250,247,242,0) 100%)',
          }}
        />
        <style>{`
          @keyframes heroZoom {
            from { transform: scale(1.04); }
            to   { transform: scale(1); }
          }
        `}</style>
      </div>

      {/* ── Article header ───────────────────────────────────────── */}
      <div className="container-bleu -mt-16 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 mb-7">
            <Link
              to="/journal"
              className="font-sans text-ink-muted hover:text-navy-900 transition-colors"
              style={{fontSize: '0.75rem'}}
            >
              Journal
            </Link>
            <span className="text-pearl" style={{fontSize: '0.75rem'}}>/</span>
            <span className="font-sans text-navy-900" style={{fontSize: '0.75rem'}}>
              {article.tag}
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 mb-6">
            <Tag label={article.tag} />
            <span
              className="font-sans text-ink-muted"
              style={{fontSize: '0.775rem'}}
            >
              {article.date} · {article.readTime} read
            </span>
          </div>

          <h1
            className="font-serif text-navy-900 font-light leading-tight tracking-tight mb-8"
            style={{fontSize: 'clamp(1.875rem, 4vw, 3.25rem)', lineHeight: 1.15}}
          >
            {article.title}
          </h1>

          <p
            className="font-serif text-navy-900/55 font-light italic leading-relaxed"
            style={{fontSize: 'clamp(1rem, 1.8vw, 1.1875rem)', lineHeight: 1.65}}
          >
            {article.excerpt}
          </p>

          {/* Gold rule */}
          <div className="h-px w-14 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent mx-auto mt-10" />
        </div>
      </div>

      {/* ── Article body ─────────────────────────────────────────── */}
      <div className="container-bleu py-14 lg:py-16">
        <div
          className={cn(
            'mx-auto font-sans text-ink font-light leading-relaxed',
            // Prose styles applied via className on children
          )}
          style={{maxWidth: '680px'}}
        >
          <div className="journal-body">
            {article.body}
          </div>
        </div>
      </div>

      {/* ── End ornament ─────────────────────────────────────────── */}
      <div className="container-bleu pb-12">
        <div className="max-w-[680px] mx-auto">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/30" />
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
                stroke="#C9A84C" strokeWidth="0.75" fill="rgba(201,168,76,0.08)" />
            </svg>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/30" />
          </div>

          {/* Back link */}
          <div className="text-center mt-8">
            <Link
              to="/journal"
              className="inline-flex items-center gap-3 group"
            >
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none"
                className="text-ink-muted group-hover:text-gold-600 group-hover:-translate-x-1 transition-all duration-300">
                <path d="M14 4H2M5.5 1L1 4L5.5 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span
                className="font-sans text-ink-muted group-hover:text-gold-700 border-b border-ink-muted/30 group-hover:border-gold-500/40 pb-px transition-all"
                style={{fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
              >
                Back to Journal
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Related articles ─────────────────────────────────────── */}
      {relatedArticles.length > 0 && (
        <section className="bg-ivory-dark border-t border-pearl py-16 lg:py-20">
          <div className="container-bleu">
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px w-8 bg-gold-500/50" />
              <span
                className="font-sans text-gold-600"
                style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
              >
                Continue Reading
              </span>
            </div>

            <div className={`grid gap-8 ${relatedArticles.length === 1 ? 'max-w-md' : 'grid-cols-1 sm:grid-cols-2'}`}>
              {relatedArticles.map((rel, i) => {
                const relSlug = article.related[i];
                return (
                  <Link
                    key={relSlug}
                    to={`/journal/${relSlug}`}
                    className="group flex gap-5 items-start"
                  >
                    <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Tag label={rel.tag} />
                        <span className="font-sans text-ink-muted" style={{fontSize: '0.7rem'}}>{rel.readTime}</span>
                      </div>
                      <h3
                        className="font-serif text-navy-900 font-light leading-snug group-hover:text-gold-800 transition-colors"
                        style={{fontSize: '1rem', lineHeight: 1.35}}
                      >
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Prose styles ─────────────────────────────────────────── */}
      <style>{`
        .journal-body p {
          font-size: clamp(1rem, 1.5vw, 1.0625rem);
          line-height: 1.85;
          color: #4A4A4A;
          margin-bottom: 1.75rem;
        }
        .journal-body h2 {
          font-family: var(--font-serif);
          font-size: clamp(1.375rem, 2vw, 1.75rem);
          font-weight: 300;
          color: #0A1628;
          line-height: 1.25;
          letter-spacing: -0.01em;
          margin-top: 3rem;
          margin-bottom: 1.25rem;
        }
        .journal-body blockquote {
          border-left: 2px solid rgba(201,168,76,0.5);
          margin: 2.5rem 0;
          padding: 0.5rem 0 0.5rem 1.75rem;
        }
        .journal-body blockquote p {
          font-family: var(--font-serif);
          font-size: clamp(1.125rem, 1.8vw, 1.375rem);
          font-style: italic;
          color: rgba(10,22,40,0.7);
          font-weight: 300;
          line-height: 1.5;
          margin-bottom: 0.5rem;
        }
        .journal-body blockquote cite {
          display: block;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-style: normal;
          color: rgba(10,22,40,0.4);
          letter-spacing: 0.06em;
          margin-top: 0.75rem;
        }
        .journal-body strong {
          font-weight: 600;
          color: #0A1628;
        }
        .journal-body a {
          color: #A67C1A;
          border-bottom: 1px solid rgba(166,124,26,0.3);
          padding-bottom: 1px;
          transition: border-color 0.2s;
        }
        .journal-body a:hover {
          border-color: rgba(166,124,26,0.7);
        }
      `}</style>
    </div>
  );
}