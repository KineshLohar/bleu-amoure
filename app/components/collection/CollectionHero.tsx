import {Link} from 'react-router';

interface CollectionHeroProps {
  collection: {
    title: string;
    description: string;
    subtitle: string | null;
    philosophy: string | null;

    image: {
      url: string;
      altText: string | null;
      width: number | null;
      height: number | null;
    } | null;
  };

  productCount?: number;
}

function inferMood(
  title: string,
) {
  const normalized =
    title.toLowerCase();

  if (
    normalized.includes(
      'bridal',
    )
  ) {
    return 'Bridal';
  }

  if (
    normalized.includes(
      'royal',
    )
  ) {
    return 'Royal';
  }

  if (
    normalized.includes(
      'heritage',
    )
  ) {
    return 'Heritage';
  }

  if (
    normalized.includes(
      'modern',
    )
  ) {
    return 'Modern';
  }

  if (
    normalized.includes(
      'temple',
    )
  ) {
    return 'Sacred';
  }

  return 'Curated';
}

function inferEyebrow(
  subtitle: string | null,
) {
  if (subtitle) {
    return subtitle;
  }

  return 'Collection';
}

export function CollectionHero({
  collection,
  productCount,
}: CollectionHeroProps) {
  // const mood =
  //   inferMood(
  //     collection.title,
  //   );

  const eyebrow =
    inferEyebrow(
      collection.subtitle,
    );

  const hasImage =
    !!collection.image;

  return (
    <section
      className="relative w-full overflow-hidden bg-navy-950"
      style={{
        height:
          'clamp(520px, 80vh, 720px)',
      }}
    >
      {/* Background */}
      {hasImage ? (
        <div className="absolute inset-0">
          <img
            src={
              collection.image!
                .url
            }
            alt={
              collection.image
                ?.altText ??
              collection.title
            }
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      ) : null}

      {/* Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            hasImage
              ? 'linear-gradient(to right, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.42) 55%, rgba(10,22,40,0.08) 100%)'
              : 'linear-gradient(135deg, #0A1628 0%, #13233C 50%, #0A1628 100%)',
        }}
      />

      {/* Breadcrumb */}
      <div className="absolute top-6 left-0 right-0 z-10">
        <div className="container-bleu">
          <div className="flex items-center gap-2">
            <Link
              to="/collections"
              className="font-sans text-ivory/40 hover:text-ivory/70 transition-colors"
              style={{
                fontSize:
                  '0.7rem',
                letterSpacing:
                  '0.1em',
              }}
            >
              Collections
            </Link>

            <span
              className="text-ivory/25"
              style={{
                fontSize:
                  '0.7rem',
              }}
            >
              /
            </span>

            <span
              className="font-sans text-ivory/60"
              style={{
                fontSize:
                  '0.7rem',
                letterSpacing:
                  '0.1em',
              }}
            >
              {
                collection.title
              }
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-end pb-16">
        <div className="container-bleu">
          <div
            className="max-w-2xl"
            style={{
              animation:
                'heroEnter 0.9s cubic-bezier(0.16,1,0.3,1) both',
            }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-gold-500/50" />

              <span
                className="font-sans text-gold-400/90 uppercase"
                style={{
                  fontSize:
                    '0.6rem',
                  letterSpacing:
                    '0.3em',
                }}
              >
                {eyebrow}
              </span>
            </div>

            {/* Title */}
            <h1
              className="font-serif text-ivory font-light leading-[1.08] tracking-tight mb-5"
              style={{
                fontSize:
                  'clamp(2.25rem, 5.5vw, 5rem)',
                textShadow:
                  '0 2px 24px rgba(10,22,40,0.4)',
              }}
            >
              {
                collection.title
              }
            </h1>

            {/* Description */}
            {collection.description ? (
              <p
                className="text-ivory/50 font-sans font-light mb-8"
                style={{
                  fontSize:
                    '0.9375rem',
                  lineHeight:
                    1.7,
                  maxWidth:
                    '40ch',
                }}
              >
                {
                  collection.description
                }
              </p>
            ) : null}

            {/* Stats */}
            {/* <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-full bg-white/8 backdrop-blur-sm border border-white/12">
                <span
                  className="font-sans text-ivory/70"
                  style={{
                    fontSize:
                      '0.7rem',
                    letterSpacing:
                      '0.1em',
                  }}
                >
                  {productCount}{' '}
                  {productCount ===
                  1
                    ? 'piece'
                    : 'pieces'}
                </span>
              </div>

              <div className="px-4 py-2 rounded-full bg-gold-500/12 border border-gold-500/25">
                <span
                  className="font-sans text-gold-300 uppercase"
                  style={{
                    fontSize:
                      '0.7rem',
                    letterSpacing:
                      '0.15em',
                  }}
                >
                  {mood}
                </span>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

// import {Link} from 'react-router';
// import {cn} from '~/lib/utils';
// import type {CollectionMeta} from '~/data/mock-collections';

// interface CollectionHeroProps {
//   collection: CollectionMeta;
//   productCount: number;
// }

// export function CollectionHero({collection, productCount}: CollectionHeroProps) {
//   const {hero, mood, title} = collection;
//   const isCenter = hero.textAlign === 'center';
//   const isRight = hero.textAlign === 'right';

//   return (
//     <section className=" relative w-full overflow-hidden bg-navy-950" style={{height: 'clamp(520px, 80vh, 720px)'}}>

//       {/* ── Background image ──────────────────────────────────── */}
//       <div className="absolute inset-0">
//         <img
//           src={hero.image.desktop}
//           alt={title}
//           className="hidden md:block w-full h-full object-cover"
//           loading="eager"
//           fetchPriority="high"
//         />
//         <img
//           src={hero.image.mobile}
//           alt={title}
//           className="md:hidden w-full h-full object-cover"
//           loading="eager"
//         />
//       </div>

//       {/* ── Gradient — direction follows text alignment ────────── */}
//       <div
//         className="absolute inset-0"
//         style={{
//           background: isCenter
//             ? 'linear-gradient(to top, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.3) 55%, rgba(10,22,40,0.55) 100%)'
//             : isRight
//             ? 'linear-gradient(to left, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.4) 55%, rgba(10,22,40,0) 100%)'
//             : 'linear-gradient(to right, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.4) 55%, rgba(10,22,40,0) 100%)',
//         }}
//       />

//       {/* ── Breadcrumb ────────────────────────────────────────── */}
//       <div className="absolute top-6 left-0 right-0 z-10">
//         <div className="container-bleu">
//           <div className="flex items-center gap-2">
//             <Link
//               to="/collections"
//               className="font-sans text-ivory/40 hover:text-ivory/70 transition-colors"
//               style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
//             >
//               Collections
//             </Link>
//             <span className="text-ivory/25" style={{fontSize: '0.7rem'}}>/</span>
//             <span
//               className="font-sans text-ivory/60"
//               style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
//             >
//               {title}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* ── Content ───────────────────────────────────────────── */}
//       <div className={cn(
//         'relative z-10 h-full flex items-end pb-16',
//         isCenter ? 'justify-center text-center' : 'justify-start',
//       )}>
//         <div className="container-bleu">
//           <div
//             className={cn(
//               'max-w-2xl',
//               isCenter ? 'mx-auto' : '',
//               isRight ? 'ml-auto' : '',
//             )}
//             style={{animation: 'heroEnter 0.9s cubic-bezier(0.16,1,0.3,1) both'}}
//           >
//             {/* Mood badge */}
//             <div className={cn('flex items-center gap-3 mb-5', isCenter && 'justify-center')}>
//               <div className="h-px w-8 bg-gold-500/50" />
//               <span
//                 className="font-sans text-gold-400/90"
//                 style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
//               >
//                 {hero.eyebrow}
//               </span>
//             </div>

//             {/* Headline */}
//             <h1
//               className="font-serif text-ivory font-light leading-[1.08] tracking-tight mb-5"
//               style={{
//                 fontSize: 'clamp(2.25rem, 5.5vw, 5rem)',
//                 textShadow: '0 2px 24px rgba(10,22,40,0.4)',
//               }}
//             >
//               {hero.headline.map((line, i) => (
//                 <span key={i} className="block">
//                   {i === hero.headline.length - 1 && hero.headline.length > 1 ? (
//                     <em className="not-italic text-gold-300">{line}</em>
//                   ) : line}
//                 </span>
//               ))}
//             </h1>

//             {/* Sub */}
//             <p
//               className="text-ivory/50 font-sans font-light mb-8"
//               style={{fontSize: '0.9375rem', lineHeight: 1.7, maxWidth: '40ch'}}
//             >
//               {hero.sub}
//             </p>

//             {/* Count + mood pill */}
//             <div className={cn('flex items-center gap-4', isCenter && 'justify-center')}>
//               <div className="px-4 py-2 rounded-full bg-white/8 backdrop-blur-sm border border-white/12">
//                 <span
//                   className="font-sans text-ivory/70"
//                   style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
//                 >
//                   {productCount} {productCount === 1 ? 'piece' : 'pieces'}
//                 </span>
//               </div>
//               <div className="px-4 py-2 rounded-full bg-gold-500/12 border border-gold-500/25">
//                 <span
//                   className="font-sans text-gold-300"
//                   style={{fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase'}}
//                 >
//                   {mood}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Animation keyframe ────────────────────────────────── */}
//       <style>{`
//         @keyframes heroEnter {
//           from { opacity: 0; transform: translateY(16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </section>
//   );
// }