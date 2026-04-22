/**
 * HOMEPAGE — Bleu Amoure
 * Minimal test page to verify layout works
 */

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <div className="min-h-screen -mt-[72px] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-4xl animate-fade-up">
          <p className="text-[0.625rem] font-sans font-medium tracking-[0.25em] uppercase text-gold-500/70 mb-6">
            Premium Jewelry · Handpicked with Love
          </p>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-ivory font-light leading-tight tracking-tight mb-6">
            Where Every Gem Tells a{' '}
            <span className="text-gold-gradient">Blue Love Story.</span>
          </h1>

          <p className="text-ivory/55 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            Jewelry that feels like calm. Crafted for the love you deserve.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/collections"
              className="inline-flex items-center justify-center px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 rounded-xl text-xs font-sans font-semibold tracking-wider uppercase transition-all hover:-translate-y-0.5 shadow-gold-sm"
            >
              Explore Collections
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 border border-gold-500/30 hover:border-gold-500/70 text-ivory hover:bg-gold-500/10 rounded-xl text-xs font-sans font-medium tracking-wider uppercase transition-all"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in opacity-40">
          <span className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-500/40">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-gold-500/40 to-transparent" />
        </div>
      </div>

      {/* Layout test section */}
      <div className="py-24 px-6 max-w-3xl mx-auto text-center">
        <p className="text-[0.6875rem] tracking-[0.2em] uppercase text-gold-600 mb-4">
          Layout Test ✓
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-navy-900 font-light mb-6">
          Navigation is rendering correctly.
        </h2>
        <p className="text-ink-soft text-lg leading-relaxed">
          The header is transparent on this page. Scroll down to see it transition to frosted.
          Click the menu icon on mobile to test the slide-over navigation.
          The footer newsletter and social links are below.
        </p>
      </div>

      {/* Spacer for scroll test */}
      <div className="h-[60vh] bg-ivory-dark" />
    </div>
  );
}








// import {Await, useLoaderData, Link} from 'react-router';
// import type {Route} from './+types/_index';
// import {Suspense} from 'react';
// import {Image} from '@shopify/hydrogen';
// import type {
//   FeaturedCollectionFragment,
//   RecommendedProductsQuery,
// } from 'storefrontapi.generated';
// import {ProductItem} from '~/components/ProductItem';
// import {MockShopNotice} from '~/components/MockShopNotice';

// export const meta: Route.MetaFunction = () => {
//   return [{title: 'Hydrogen | Home'}];
// };

// export async function loader(args: Route.LoaderArgs) {
//   // Start fetching non-critical data without blocking time to first byte
//   const deferredData = loadDeferredData(args);

//   // Await the critical data required to render initial state of the page
//   const criticalData = await loadCriticalData(args);

//   return {...deferredData, ...criticalData};
// }

// /**
//  * Load data necessary for rendering content above the fold. This is the critical data
//  * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
//  */
// async function loadCriticalData({context}: Route.LoaderArgs) {
//   const [{collections}] = await Promise.all([
//     context.storefront.query(FEATURED_COLLECTION_QUERY),
//     // Add other queries here, so that they are loaded in parallel
//   ]);

//   return {
//     isShopLinked: Boolean(context.env.PUBLIC_STORE_DOMAIN),
//     featuredCollection: collections.nodes[0],
//   };
// }

// /**
//  * Load data for rendering content below the fold. This data is deferred and will be
//  * fetched after the initial page load. If it's unavailable, the page should still 200.
//  * Make sure to not throw any errors here, as it will cause the page to 500.
//  */
// function loadDeferredData({context}: Route.LoaderArgs) {
//   const recommendedProducts = context.storefront
//     .query(RECOMMENDED_PRODUCTS_QUERY)
//     .catch((error: Error) => {
//       // Log query errors, but don't throw them so the page can still render
//       console.error(error);
//       return null;
//     });

//   return {
//     recommendedProducts,
//   };
// }

// export default function Homepage() {
//   const data = useLoaderData<typeof loader>();
//   return (
//     <div className="home">
//       {data.isShopLinked ? null : <MockShopNotice />}
//       <FeaturedCollection collection={data.featuredCollection} />
//       <RecommendedProducts products={data.recommendedProducts} />
//     </div>
//   );
// }

// function FeaturedCollection({
//   collection,
// }: {
//   collection: FeaturedCollectionFragment;
// }) {
//   if (!collection) return null;
//   const image = collection?.image;
//   return (
//     <Link
//       className="featured-collection"
//       to={`/collections/${collection.handle}`}
//     >
//       {image && (
//         <div className="featured-collection-image">
//           <Image
//             data={image}
//             sizes="100vw"
//             alt={image.altText || collection.title}
//           />
//         </div>
//       )}
//       <h1>{collection.title}</h1>
//     </Link>
//   );
// }

// function RecommendedProducts({
//   products,
// }: {
//   products: Promise<RecommendedProductsQuery | null>;
// }) {
//   return (
//     <section
//       className="recommended-products"
//       aria-labelledby="recommended-products"
//     >
//       <h2 id="recommended-products">Recommended Products</h2>
//       <Suspense fallback={<div>Loading...</div>}>
//         <Await resolve={products}>
//           {(response) => (
//             <div className="recommended-products-grid">
//               {response
//                 ? response.products.nodes.map((product) => (
//                     <ProductItem key={product.id} product={product} />
//                   ))
//                 : null}
//             </div>
//           )}
//         </Await>
//       </Suspense>
//       <br />
//     </section>
//   );
// }

// const FEATURED_COLLECTION_QUERY = `#graphql
//   fragment FeaturedCollection on Collection {
//     id
//     title
//     image {
//       id
//       url
//       altText
//       width
//       height
//     }
//     handle
//   }
//   query FeaturedCollection($country: CountryCode, $language: LanguageCode)
//     @inContext(country: $country, language: $language) {
//     collections(first: 1, sortKey: UPDATED_AT, reverse: true) {
//       nodes {
//         ...FeaturedCollection
//       }
//     }
//   }
// ` as const;

// const RECOMMENDED_PRODUCTS_QUERY = `#graphql
//   fragment RecommendedProduct on Product {
//     id
//     title
//     handle
//     priceRange {
//       minVariantPrice {
//         amount
//         currencyCode
//       }
//     }
//     featuredImage {
//       id
//       url
//       altText
//       width
//       height
//     }
//   }
//   query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
//     @inContext(country: $country, language: $language) {
//     products(first: 4, sortKey: UPDATED_AT, reverse: true) {
//       nodes {
//         ...RecommendedProduct
//       }
//     }
//   }
// ` as const;
