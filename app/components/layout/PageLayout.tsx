/**
 * PAGE LAYOUT — Bleu Amoure
 * Main layout wrapper with Aside.Provider for cart/mobile/search
 */

import type { CartReturn } from '@shopify/hydrogen';
import { Suspense, useState } from 'react';
import { Await, useLocation } from 'react-router';
import { Aside } from '../Aside';
import { CartMain } from '../cart/CartMain';
import { AnnouncementBar } from './AnnouncementBar';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { SearchOverlay } from './SearchOverlay';

interface PageLayoutProps {
  // footer: Promise<FooterData | null>;
  cart: Promise<CartReturn | null>;
  isLoggedIn: boolean;
  children: React.ReactNode;
}

export function PageLayout({ cart, isLoggedIn, children }: PageLayoutProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  const location = useLocation();

  const isAccountRoute =
    location.pathname.startsWith('/account');

  return (
    <Aside.Provider>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <div className="flex flex-col min-h-screen p-0">
        {/* Announcement Bar */}
        {!isAccountRoute && <AnnouncementBar />}

        {!isAccountRoute && (
          <Header
            cart={cart}
            isLoggedIn={isLoggedIn}
            onSearchOpen={() => setSearchOpen(true)}
          />
        )}
        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <Footer />
        {/* <Suspense
          fallback={
            <div className="h-96 bg-navy-950" />
          }
        >
          <Await resolve={footer} errorElement={<FooterFallback />}>
            {(resolvedFooter) => <Footer footer={Promise.resolve(resolvedFooter)} />}
          </Await>
        </Suspense> */}
      </div>

      {/* Aside Panels */}

      {/* Mobile Navigation */}
      <Aside type="mobile" heading="Menu">
        <Suspense fallback={<div className="p-6">Loading...</div>}>
          <Await resolve={isLoggedIn} errorElement={null}>
            {(loggedIn) => (
              <MobileNav isLoggedIn={!!loggedIn} />
            )}
          </Await>
        </Suspense>
      </Aside>

      {/* Search */}
      <Aside type="search" heading="Search">
        <div className="p-6">
          <input
            type="search"
            placeholder="Search jewelry, collections..."
            autoFocus
            className="w-full px-4 py-3 bg-ivory-dark border border-pearl rounded-xl text-ink placeholder:text-ink-muted focus:border-gold-500/50 focus:outline-none transition-colors"
          />
          <p className="mt-4 text-sm text-ink-muted">
            Try searching for "kundan", "earrings", or "bridal"
          </p>
        </div>
      </Aside>

      {/* Cart */}
      <Aside type="cart" heading="Your Cart">
        <Suspense
          fallback={
            <div className="p-6">
              <div className="h-24 bg-ivory-dark rounded-xl animate-pulse" />
            </div>
          }
        >
          <Await resolve={cart} errorElement={<CartError />}>
            {(cartData) => {
              console.log("RESOLVED CART", cartData);
              
              return (
              <>
                <CartMain
                  layout="aside"
                  cart={cartData}
                />

                {/* <div className="p-6">
                {!cartData || cartData.totalQuantity === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-ink-soft mb-4">Your cart is empty</p>
                    <a
                      href="/collections"
                      className="inline-flex items-center justify-center px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-900 rounded-xl text-sm font-sans font-semibold tracking-wider uppercase transition-colors"
                    >
                      Start Shopping
                    </a>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-ink-soft">
                      {cartData.totalQuantity} {cartData.totalQuantity === 1 ? 'item' : 'items'} in
                      cart
                    </p>
                  </div>
                )}
              </div> */}
              </>
            )}}
          </Await>
        </Suspense>
      </Aside>
    </Aside.Provider>
  );
}

function CartError() {
  return (
    <div className="p-6 text-center">
      <p className="text-ink-soft text-sm">Unable to load cart</p>
    </div>
  );
}

// function FooterFallback() {
//   return (
//     <footer className="bg-navy-950 py-12 text-center border-t border-gold-500/10">
//       <div className="font-serif text-xl text-ivory mb-2">
//         <span>Bleu</span>
//         <span className="text-gold-400 ml-1">Amoure</span>
//       </div>
//       <p className="text-ivory/30 text-sm">
//         © {new Date().getFullYear()} Bleu Amoure. All rights reserved.
//       </p>
//     </footer>
//   );
// }





// import {Await, Link} from 'react-router';
// import {Suspense, useId} from 'react';
// import type {
//   CartApiQueryFragment,
//   FooterQuery,
//   HeaderQuery,
// } from 'storefrontapi.generated';
// import {Aside} from '~/components/Aside';
// import {Footer} from '~/components/layout/Footer';
// import {Header, HeaderMenu} from '~/components/layout/Header';
// import {CartMain} from '~/components/CartMain';
// import {
//   SEARCH_ENDPOINT,
//   SearchFormPredictive,
// } from '~/components/SearchFormPredictive';
// import {SearchResultsPredictive} from '~/components/SearchResultsPredictive';

// interface PageLayoutProps {
//   cart: Promise<CartApiQueryFragment | null>;
//   footer: Promise<FooterQuery | null>;
//   header: HeaderQuery;
//   isLoggedIn: Promise<boolean>;
//   publicStoreDomain: string;
//   children?: React.ReactNode;
// }

// export function PageLayout({
//   cart,
//   children = null,
//   footer,
//   header,
//   isLoggedIn,
//   publicStoreDomain,
// }: PageLayoutProps) {
//   return (
//     <Aside.Provider>
//       <CartAside cart={cart} />
//       <SearchAside />
//       <MobileMenuAside header={header} publicStoreDomain={publicStoreDomain} />
//       {header && (
//         <Header
//           header={header}
//           cart={cart}
//           isLoggedIn={isLoggedIn}
//           publicStoreDomain={publicStoreDomain}
//         />
//       )}
//       <main>{children}</main>
//       <Footer
//         footer={footer}
//         header={header}
//         publicStoreDomain={publicStoreDomain}
//       />
//     </Aside.Provider>
//   );
// }

// function CartAside({cart}: {cart: PageLayoutProps['cart']}) {
//   return (
//     <Aside type="cart" heading="CART">
//       <Suspense fallback={<p>Loading cart ...</p>}>
//         <Await resolve={cart}>
//           {(cart) => {
//             return <CartMain cart={cart} layout="aside" />;
//           }}
//         </Await>
//       </Suspense>
//     </Aside>
//   );
// }

// function SearchAside() {
//   const queriesDatalistId = useId();
//   return (
//     <Aside type="search" heading="SEARCH">
//       <div className="predictive-search">
//         <br />
//         <SearchFormPredictive>
//           {({fetchResults, goToSearch, inputRef}) => (
//             <>
//               <input
//                 name="q"
//                 onChange={fetchResults}
//                 onFocus={fetchResults}
//                 placeholder="Search"
//                 ref={inputRef}
//                 type="search"
//                 list={queriesDatalistId}
//               />
//               &nbsp;
//               <button onClick={goToSearch}>Search</button>
//             </>
//           )}
//         </SearchFormPredictive>

//         <SearchResultsPredictive>
//           {({items, total, term, state, closeSearch}) => {
//             const {articles, collections, pages, products, queries} = items;

//             if (state === 'loading' && term.current) {
//               return <div>Loading...</div>;
//             }

//             if (!total) {
//               return <SearchResultsPredictive.Empty term={term} />;
//             }

//             return (
//               <>
//                 <SearchResultsPredictive.Queries
//                   queries={queries}
//                   queriesDatalistId={queriesDatalistId}
//                 />
//                 <SearchResultsPredictive.Products
//                   products={products}
//                   closeSearch={closeSearch}
//                   term={term}
//                 />
//                 <SearchResultsPredictive.Collections
//                   collections={collections}
//                   closeSearch={closeSearch}
//                   term={term}
//                 />
//                 <SearchResultsPredictive.Pages
//                   pages={pages}
//                   closeSearch={closeSearch}
//                   term={term}
//                 />
//                 <SearchResultsPredictive.Articles
//                   articles={articles}
//                   closeSearch={closeSearch}
//                   term={term}
//                 />
//                 {term.current && total ? (
//                   <Link
//                     onClick={closeSearch}
//                     to={`${SEARCH_ENDPOINT}?q=${term.current}`}
//                   >
//                     <p>
//                       View all results for <q>{term.current}</q>
//                       &nbsp; →
//                     </p>
//                   </Link>
//                 ) : null}
//               </>
//             );
//           }}
//         </SearchResultsPredictive>
//       </div>
//     </Aside>
//   );
// }

// function MobileMenuAside({
//   header,
//   publicStoreDomain,
// }: {
//   header: PageLayoutProps['header'];
//   publicStoreDomain: PageLayoutProps['publicStoreDomain'];
// }) {
//   return (
//     header.menu &&
//     header.shop.primaryDomain?.url && (
//       <Aside type="mobile" heading="MENU">
//         <HeaderMenu
//           menu={header.menu}
//           viewport="mobile"
//           primaryDomainUrl={header.shop.primaryDomain.url}
//           publicStoreDomain={publicStoreDomain}
//         />
//       </Aside>
//     )
//   );
// }
