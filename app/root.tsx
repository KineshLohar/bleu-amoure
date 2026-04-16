import {Analytics, getShopAnalytics, useNonce} from '@shopify/hydrogen';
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
import type {Route} from './+types/root';
import favicon from '~/assets/favicon.svg';
import {FOOTER_QUERY, HEADER_QUERY} from '~/lib/fragments';
import resetStyles from '~/styles/reset.css?url';
import appStyles from '~/styles/app.css?url';
import tailwindCss from './styles/tailwind.css?url';
import {PageLayout} from './components/PageLayout';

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
    {
      rel: 'preconnect',
      href: 'https://cdn.shopify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://shop.app',
    },
    {rel: 'icon', type: 'image/svg+xml', href: favicon},
  ];
}

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  const {storefront, env} = args.context;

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
  // const {storefront} = context;

  // const [header] = await Promise.all([
  //   storefront.query(HEADER_QUERY, {
  //     cache: storefront.CacheLong(),
  //     variables: {
  //       headerMenuHandle: 'main-menu', // Adjust to your header menu handle
  //     },
  //   }),
  //   // Add other queries here, so that they are loaded in parallel
  // ]);

  return {
    // header
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  const {storefront, customerAccount, cart} = context;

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
  //     return null;
  //   });
  return {
    cart: cart.get(),
    isLoggedIn: customerAccount.isLoggedIn(),
    // footer,
  };
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="theme-color" content="#0A1628" />
        <link rel="stylesheet" href={tailwindCss}></link>
        <link rel="stylesheet" href={resetStyles}></link>
        <link rel="stylesheet" href={appStyles}></link>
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
      {/* <PageLayout {...data}> */}
        <Outlet />
      {/* </PageLayout> */}
    </Analytics.Provider>
  );
}

export function ErrorBoundary() {
  const error     = useRouteError();
  const is404     = isRouteErrorResponse(error) && error.status === 404;
  const errorMsg  = isRouteErrorResponse(error)
    ? (error?.data?.message ?? error.data)
    : error instanceof Error
      ? error.message
      : 'Unknown error';

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{ background: 'var(--color-navy-900)' }}
    >
      {/* Gold ornament */}
      <div className="flex items-center gap-4 mb-12">
        <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.5))' }} />
        <span className="eyebrow" style={{ color: 'var(--color-gold-500)' }}>Bleu Amoure</span>
        <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(201,168,76,0.5))' }} />
      </div>

      <div className="text-center max-w-lg" style={{ animation: 'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both' }}>
        {is404 ? (
          <>
            <h1 className="font-serif text-5xl mb-4" style={{ color: 'var(--color-ivory)' }}>
              This path leads nowhere.
            </h1>
            <p className="text-lg font-light mb-10" style={{ color: 'rgba(250,247,242,0.6)' }}>
              But love is never lost — let's find you something beautiful.
            </p>
          </>
        ) : (
          <>
            <h1 className="font-serif text-5xl mb-4" style={{ color: 'var(--color-ivory)' }}>
              Something went wrong.
            </h1>
            <p className="text-lg font-light mb-4" style={{ color: 'rgba(250,247,242,0.6)' }}>
              We're restoring the calm. Please try again.
            </p>
            {process.env.NODE_ENV === 'development' && (
              <pre className="text-xs text-left p-4 rounded-lg mb-8 overflow-auto"
                style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(250,247,242,0.5)' }}>
                {errorMsg}
              </pre>
            )}
          </>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-sans text-xs font-medium tracking-wider uppercase transition-all duration-300"
            style={{ background: 'var(--color-gold-500)', color: 'var(--color-navy-900)' }}
          >
            Back Home
          </Link>
          <Link
            to="/collections"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-sans text-xs font-medium tracking-wider uppercase transition-all duration-300"
            style={{
              border: '1px solid rgba(201,168,76,0.3)',
              color: 'var(--color-ivory)',
            }}
          >
            Explore Collections
          </Link>
        </div>
      </div>
    </div>
  );
}
