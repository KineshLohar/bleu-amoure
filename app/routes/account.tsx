/**
 * /account — Bleu Amoure
 *
 * Single protected layout route for all /account/* sub-pages.
 *
 * Routing pattern (underscore = bypasses this layout):
 *   account_.login.tsx            → /account/login        (own full-page layout)
 *   account_.register.tsx         → /account/register     (own full-page layout)
 *   account_.forgot-password.tsx  → /account/forgot-password
 *   account_.logout.tsx           → /account/logout
 *
 *   account.tsx           ← THIS FILE (layout shell)
 *   account.orders.tsx          → /account/orders       (renders inside Outlet)
 *   account.addresses.tsx       → /account/addresses    (renders inside Outlet)
 *   account.profile.tsx         → /account/profile      (renders inside Outlet)
 *
 * What this file owns:
 *   - Customer data fetch (once, shared across all child routes)
 *   - Sidebar (desktop sticky, mobile slide-over)
 *   - Mobile top bar (hamburger + logo)
 *   - Loading bar on navigation
 *   - Welcome toast on first login after registration
 *   - <Outlet /> (child route content renders here)
 *
 * Child routes use:
 *   const {customer, onMenuOpen} = useOutletContext<AccountOutletContext>();
 */

import { useState, useEffect } from 'react';
import {
  data as remixData,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigation,
  Link,
} from 'react-router';
import type { Route } from './+types/account';
import { Menu } from 'lucide-react';

import { AccountSidebar } from '~/components/account/AccountSidebar';
import { CUSTOMER_PROFILE_QUERY } from '~/graphql/customer-queries';
import { requireCustomerRoute } from '~/lib/auth/customer-session.server';
import { executeShopifyQuery } from '~/lib/infrastructure/shopify-client.server';


interface CustomerProfileResponse {
  customer: {
    id: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
    acceptsMarketing?: boolean;
    createdAt?: string;
  } | null;
}

// ── Outlet context — exported so child routes can import the type ─────────────

export interface AccountOutletContext {
  customer: ReturnType<typeof useLoaderData<typeof loader>>['customer'];
  onMenuOpen: () => void;
}

// ── Loader ────────────────────────────────────────────────────────────────────

export function shouldRevalidate() {
  return true;
}

export async function loader({ context }: Route.LoaderArgs) {
  const customerAccessToken =
    requireCustomerRoute(context);

  const result = await executeShopifyQuery<CustomerProfileResponse>(
    context,
    CUSTOMER_PROFILE_QUERY,
    {
      customerAccessToken,
    },
    {
      operation: 'customer_profile',
    },
  );
  console.log("RESULT", JSON.stringify(result));

  if (!result.customer) {
    throw new Error('Customer not found');
  }

  return remixData(
    { customer: result.customer },
    {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    },
  );
}

// export async function loader({context}: Route.LoaderArgs) {
//   const {customerAccount} = context;

//   const {data, errors} = await customerAccount.query(
//     CUSTOMER_PROFILE_QUERY,
//     {
//       variables: {language: customerAccount.i18n.language},
//     },
//   );

//   if (errors?.length || !data?.customer) {
//     throw new Error('Customer not found');
//   }

//   return remixData(
//     {customer: data.customer},
//     {headers: {'Cache-Control': 'no-cache, no-store, must-revalidate'}},
//   );
// }

// ── Loading bar ───────────────────────────────────────────────────────────────

function TopLoadingBar({ active }: { active: boolean }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none" aria-hidden>
      <div
        className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300"
        style={{
          width: active ? '85%' : '0%',
          opacity: active ? 1 : 0,
          transition: active
            ? 'width 1.8s cubic-bezier(0.16,1,0.3,1)'
            : 'opacity 0.3s ease',
        }}
      />
    </div>
  );
}

// ── Welcome toast ─────────────────────────────────────────────────────────────

function WelcomeToast({
  name,
  onDismiss,
}: {
  name?: string | null;
  onDismiss: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4500);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-4 pl-4 pr-5 py-4 bg-navy-900 rounded-2xl shadow-luxury max-w-xs w-full"
      style={{ animation: 'toastEnter 0.5s cubic-bezier(0.16,1,0.3,1) both' }}
    >
      {/* Gold gem */}
      <div className="w-9 h-9 rounded-full bg-gold-500/12 border border-gold-500/25 flex items-center justify-center flex-shrink-0">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
            stroke="#C9A84C" strokeWidth="0.75" fill="rgba(201,168,76,0.1)"
          />
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-sans font-medium text-ivory" style={{ fontSize: '0.875rem' }}>
          {name ? `Welcome, ${name}.` : 'Welcome to Bleu Amoure.'}
        </p>
        <p className="font-sans text-ivory/40 mt-0.5" style={{ fontSize: '0.75rem' }}>
          Your account is ready.
        </p>
      </div>

      <button
        onClick={onDismiss}
        aria-label="Dismiss"
        className="flex-shrink-0 text-ivory/30 hover:text-ivory/70 transition-colors"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Account() {
  const { customer } = useLoaderData<typeof loader>();
  const location = useLocation();
  const navigation = useNavigation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(
    () => new URLSearchParams(location.search).get('welcome') === 'true',
  );

  // Close mobile sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <>
      <TopLoadingBar active={navigation.state === 'loading'} />

      {showWelcome && (
        <WelcomeToast
          name={customer?.firstName}
          onDismiss={() => setShowWelcome(false)}
        />
      )}

      <div
        className="flex min-h-screen bg-ivory"
        style={{ animation: 'layoutFade 0.35s ease both' }}
      >
        {/* ── Sidebar ────────────────────────────────────────────── */}
        <AccountSidebar
          customer={{
            firstName: customer?.firstName,
            lastName: customer?.lastName,
            email: customer?.email ?? '',
          }}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* ── Main area ──────────────────────────────────────────── */}
        <div className="flex-1 min-w-0 flex flex-col">

          {/* Mobile-only sticky top bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-4 bg-white border-b border-pearl">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSidebarOpen(true)}
                aria-label="Open account menu"
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-soft hover:text-navy-900 transition-colors"
              >
                <Menu size={20} strokeWidth={1.5} />
              </button>

              <Link
                to="/"
                className="flex items-baseline gap-1"
                aria-label="Go to homepage"
              >
                <span className="font-serif text-lg font-light text-navy-900">
                  Bleu
                </span>
                <span className="font-serif text-lg font-light text-gold-500 ml-0.5">
                  Amoure
                </span>
              </Link>
            </div>

            <Link
              to="/collections/all"
              className="font-sans text-[11px] tracking-[0.14em] uppercase text-ink-soft hover:text-navy-900 transition-colors"
            >
              Shop
            </Link>
          </div>

          {/* Child route renders here */}
          <main id="account-main" className="flex-1">
            <Outlet
              context={
                {
                  customer,
                  onMenuOpen: () => setSidebarOpen(true),
                } satisfies AccountOutletContext
              }
            />
          </main>
        </div>
      </div>

      <style>{`
        @keyframes layoutFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes toastEnter {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}


// import {
//   data as remixData,
//   Form,
//   NavLink,
//   Outlet,
//   useLoaderData,
// } from 'react-router';
// import type {Route} from './+types/account';
// import {CUSTOMER_DETAILS_QUERY} from '~/graphql/customer-account/CustomerDetailsQuery';

// export function shouldRevalidate() {
//   return true;
// }

// export async function loader({context}: Route.LoaderArgs) {
//   const {customerAccount} = context;
//   const {data, errors} = await customerAccount.query(CUSTOMER_DETAILS_QUERY, {
//     variables: {
//       language: customerAccount.i18n.language,
//     },
//   });

//   if (errors?.length || !data?.customer) {
//     throw new Error('Customer not found');
//   }

//   return remixData(
//     {customer: data.customer},
//     {
//       headers: {
//         'Cache-Control': 'no-cache, no-store, must-revalidate',
//       },
//     },
//   );
// }

// export default function AccountLayout() {
//   const {customer} = useLoaderData<typeof loader>();

//   const heading = customer
//     ? customer.firstName
//       ? `Welcome, ${customer.firstName}`
//       : `Welcome to your account.`
//     : 'Account Details';

//   return (
//     <div className="account">
//       <h1>{heading}</h1>
//       <br />
//       <AccountMenu />
//       <br />
//       <br />
//       <Outlet context={{customer}} />
//     </div>
//   );
// }

// function AccountMenu() {
//   function isActiveStyle({
//     isActive,
//     isPending,
//   }: {
//     isActive: boolean;
//     isPending: boolean;
//   }) {
//     return {
//       fontWeight: isActive ? 'bold' : undefined,
//       color: isPending ? 'grey' : 'black',
//     };
//   }

//   return (
//     <nav role="navigation">
//       <NavLink to="/account/orders" style={isActiveStyle}>
//         Orders &nbsp;
//       </NavLink>
//       &nbsp;|&nbsp;
//       <NavLink to="/account/profile" style={isActiveStyle}>
//         &nbsp; Profile &nbsp;
//       </NavLink>
//       &nbsp;|&nbsp;
//       <NavLink to="/account/addresses" style={isActiveStyle}>
//         &nbsp; Addresses &nbsp;
//       </NavLink>
//       &nbsp;|&nbsp;
//       <Logout />
//     </nav>
//   );
// }

// function Logout() {
//   return (
//     <Form className="account-logout" method="POST" action="/account/logout">
//       &nbsp;<button type="submit">Sign out</button>
//     </Form>
//   );
// }
