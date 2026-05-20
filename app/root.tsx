import { Analytics, getShopAnalytics, useNonce } from '@shopify/hydrogen';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
  Link,
} from 'react-router';
// import type { Route } from './+types/root';
import favicon from '~/assets/favicon.svg';
import { FOOTER_QUERY, HEADER_QUERY } from '~/lib/fragments';
import resetStyles from '~/styles/reset.css?url';
import appStyles from '~/styles/app.css?url';
import tailwindCss from './styles/tailwind.css?url';
import { PageLayout } from './components/layout/PageLayout';
import { MOCK_FOOTER, MOCK_HEADER } from './data/mock-nav';
import type { Route } from './routes/+types/$';
import { getCustomerAuthState } from './lib/auth/auth.service.server';

export type RootLoader = typeof loader;

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') return true;

  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) return true;

  // Defaulting to no revalidation for root loader data to improve performance.
  // When using this feature, you risk your UI getting out of sync with your server.
  // Use with caution. If you are uncomfortable with this optimization, update the
  // line below to `return defaultShouldRevalidate` instead.
  // For more details see: https://remix.run/docs/en/main/route/should-revalidate
  return false;
};

/**
 * The main and reset stylesheets are added in the Layout component
 * to prevent a bug in development HMR updates.
 *
 * This avoids the "failed to execute 'insertBefore' on 'Node'" error
 * that occurs after editing and navigating to another page.
 *
 * It's a temporary fix until the issue is resolved.
 * https://github.com/remix-run/remix/issues/9242
 */
export function links() {
  return [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300;1,9..40,400&display=swap',
    },
    {
      rel: 'preconnect',
      href: 'https://cdn.shopify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://shop.app',
    },
    { rel: 'icon', type: 'image/svg+xml', href: favicon },
  ];
}

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  const { storefront, env } = args.context;

  return {
    ...deferredData,
    ...criticalData,
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    shop: getShopAnalytics({
      storefront,
      publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
    }),
    consent: {
      checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      withPrivacyBanner: false,
      // localize the privacy banner
      country: args.context.storefront.i18n.country,
      language: args.context.storefront.i18n.language,
    },
  };
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context}: Route.LoaderArgs) {
  const {storefront} = context;
 
  try {
    // ── When Shopify is connected, this runs ──────────────────────────
    // const [header] = await Promise.all([
    //   storefront.query(HEADER_QUERY, {
    //     cache: storefront.CacheLong(),
    //     variables: {headerMenuHandle: 'main-menu'},
    //   }),
    // ]);
    return {header: MOCK_HEADER};
  } catch {
    // ── Fall back to mock data while building without Shopify ─────────
    // Remove this catch block (and keep the try body) when connecting Shopify
    console.warn('[Bleu Amoure] Using mock nav data — connect Shopify to use live data');
    return {header: MOCK_HEADER};
  }
}
/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
async function loadDeferredData({ context }: Route.LoaderArgs) {
  const { cart } = context;

  const { isAuthenticated } = await getCustomerAuthState(context)

  // defer the footer query (below the fold)
  // const footer = storefront
  //   .query(FOOTER_QUERY, {
  //     cache: storefront.CacheLong(),
  //     variables: {
  //       footerMenuHandle: 'footer', // Adjust to your footer menu handle
  //     },
  //   })
  //   .catch((error: Error) => {
  //     // Log query errors, but don't throw them so the page can still render
  //     console.error(error);
  //     return MOCK_FOOTER;
  //   });
  return {
    cart: cart.get(),
    // isLoggedIn: customerAccount.isLoggedIn(),
    isLoggedIn: isAuthenticated,
    footer:MOCK_FOOTER,
  };
}

export function Layout({ children }: { children?: React.ReactNode }) {
  const nonce = useNonce();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="theme-color" content="#0A1628" />
        <link rel="stylesheet" href={tailwindCss}></link>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  const data = useRouteLoaderData<RootLoader>('root');

  if (!data) {
    return <Outlet />;
  }

  return (
    <Analytics.Provider
      cart={data.cart}
      shop={data.shop}
      consent={data.consent}
    >
      <PageLayout {...data}>
      <Outlet />
      </PageLayout>
    </Analytics.Provider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const is404 = isRouteErrorResponse(error) && error.status === 404;
  const isDev = process.env.NODE_ENV === 'development';
  const errorMsg = isRouteErrorResponse(error)
    ? (error?.data?.message ?? String(error.data))
    : error instanceof Error
    ? error.message
    : 'Unknown error';
 
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-navy-900">
      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      />
 
      {/* Background glow */}
      <div
        className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />
 
      <div className="relative z-10 text-center max-w-2xl animate-fade-up">
        {/* Gold ornament divider */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500/50" />
          <span className="eyebrow text-gold-500">Bleu Amoure</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500/50" />
        </div>
 
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/20 bg-gold-500/5">
          <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
          <span className="text-gold-300 text-xs font-sans tracking-wider uppercase">
            {is404 ? 'Page Not Found' : 'Error Occurred'}
          </span>
        </div>
 
        {/* Main heading */}
        {is404 ? (
          <>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-ivory mb-6 font-light tracking-tight">
              This path leads nowhere.
            </h1>
            <p className="text-ivory/60 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl mx-auto">
              But love is never lost — let's find you something beautiful.
            </p>
          </>
        ) : (
          <>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-ivory font-light tracking-tight">
              Something went wrong.
            </h1>
            <p className="text-ivory/60 text-lg md:text-xl font-light leading-relaxed mb-6 max-w-xl mx-auto">
              We're working to restore the calm. Please try again shortly.
            </p>
 
            {/* Error details (dev only) */}
            {isDev && (
              <div className="mt-3 mb-6 text-left">
                <details className="group">
                  <summary className="ml-5 cursor-pointer text-gold-400/70 text-sm font-sans tracking-wide mb-3 hover:text-gold-300 transition-colors">
                    {/* <span className="inline-block group-open:rotate-90 transition-transform mr-2">▶</span> */}
                    Error Details
                  </summary>
                  <pre className="text-xs text-left p-4 rounded-xl bg-white/5 text-ivory/50 overflow-auto max-h-48 border border-gold-500/10 font-mono leading-relaxed">
                    {errorMsg}
                  </pre>
                </details>
              </div>
            )}
          </>
        )}
 
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-3">
          <Link
            to="/"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 rounded-md font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 shadow-gold-sm hover:shadow-gold"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
 
          <Link
            to="/collections"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 border border-gold-500/30 hover:border-gold-500/70 hover:bg-gold-500/10 rounded-md font-sans text-xs font-medium tracking-wider uppercase transition-all duration-300 "
          >
            <span className='text-white'>Explore Collections</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
 
        {/* Help text */}
        <p className="mt-10 text-ivory/30- text-white/70 text-sm font-sans tracking-wide">
          Need help? Contact us at{' '}
          <a
            href="mailto:hello@bleuamoure.com"
            className="text-gold-600! underline underline-offset-2 transition-colors"
          >
            hello@bleuamoure.com
          </a>
        </p>
      </div>
 
      {/* Decorative elements */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gold-500/20"
            style={{
              animation: `pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
