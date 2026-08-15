/**
 * RELATED COLLECTIONS — Bleu Amoure
 * Bottom-of-page editorial strip linking to other collections
 * Minimal, cinematic, not "you might also like"
 */

import {Link} from 'react-router';
import {COLLECTION_META} from '~/data/mock-collections';

interface RelatedCollectionsProps {
  handles: string[];
  currentHandle: string;
}

export function RelatedCollections({handles, currentHandle}: RelatedCollectionsProps) {
  const collections = handles
    .filter((h) => h !== currentHandle)
    .slice(0, 3)
    .map((h) => COLLECTION_META[h])
    .filter(Boolean);

  if (collections.length === 0) return null;

  return (
    <section className="bg-navy-950 py-20 lg:py-28">

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mb-16 lg:mb-20" />

      <div className="container-bleu">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span
              className="block font-sans text-gold-500/60 mb-3"
              style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
            >
              Continue Exploring
            </span>
            <h2
              className="font-serif text-ivory font-light tracking-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)'}}
            >
              More Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="hidden md:flex items-center gap-3 group pb-1"
          >
            <span
              className="font-sans text-ivory/30 group-hover:text-gold-400 border-b border-ivory/15 group-hover:border-gold-500/40 pb-px transition-all duration-300"
              style={{fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
            >
              All Collections
            </span>
            <svg width="14" height="7" viewBox="0 0 14 7" fill="none" className="text-ivory/30 group-hover:text-gold-400 group-hover:translate-x-1 transition-all duration-300">
              <path d="M0 3.5H12M8.5 1L12.5 3.5L8.5 6" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Cards */}
        <div className={`grid gap-4 ${collections.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
          {collections.map((col, i) => (
            <Link
              key={col.handle}
              to={`/collections/${col.handle}`}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{
                height: 'clamp(260px, 32vw, 400px)',
                animationDelay: `${i * 80}ms`,
              }}
            >
              {/* Image */}
              <img
                src={col.hero.image.desktop}
                alt={col.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
                  transform: 'scale(1.0)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
              />

              {/* Gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.2) 50%, rgba(10,22,40,0) 100%)',
                }}
              />

              {/* Gold line slide-in */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
                <div
                  className="h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                  style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
                />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <p
                      className="font-sans text-ivory/40 mb-1"
                      style={{fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase'}}
                    >
                      {col.mood}
                    </p>
                    <h3
                      className="font-serif text-ivory font-light tracking-tight group-hover:text-gold-200 transition-colors duration-300"
                      style={{fontSize: 'clamp(1.375rem, 2.5vw, 2rem)', lineHeight: 1.1}}
                    >
                      {col.title}
                    </h3>
                  </div>

                  {/* Arrow circle */}
                  <div className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 flex-shrink-0 ml-4">
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" className="text-gold-400">
                      <path d="M0 4H12M8.5 1L12.5 4L8.5 7" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}