/**
 * /account/orders — Bleu Amoure
 *
 * Customer order history.
 * Custom Storefront API auth — NOT context.customerAccount.
 *
 * Loader  → requireCustomerRoute (guards) → getCustomerOrders (service)
 * UI      → order cards, search by order number, pagination, empty state
 */

import {
  Link,
  useLoaderData,
  useSearchParams,
} from 'react-router';
import type {Route} from './+types/account.orders._index';
import { ArrowLeft, ArrowRight} from 'lucide-react';

import {OrderCard}          from '~/components/account/OrderCard';

import {requireCustomerRoute} from '~/lib/auth/customer-session.server';
import {getCustomerOrders}    from '~/lib/customer/customer.service.server';
import type {
  CustomerOrder,
  CustomerOrdersResult,
} from '~/lib/customer/customer.types';

// ── Constants ─────────────────────────────────────────────────────────────────

const PAGE_SIZE = 10;

// ── Meta ──────────────────────────────────────────────────────────────────────

export const meta: Route.MetaFunction = () => [{title: 'Orders — Bleu Amoure'}];

// ── Loader ────────────────────────────────────────────────────────────────────

export async function loader({request, context}: Route.LoaderArgs) {
  // Guard: redirect to login if no valid session
  requireCustomerRoute(context);

  const url   = new URL(request.url);
  const after = url.searchParams.get('after')  ?? undefined;
  // const q     = url.searchParams.get('q')?.trim() ?? '';

  const orders = (await getCustomerOrders(
    context,
    PAGE_SIZE,
    after || undefined,
  )) as CustomerOrdersResult;

  return {orders};
}

// ── Empty state ───────────────────────────────────────────────────────────────

function EmptyOrders() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-7 opacity-10">
        <svg width="52" height="52" viewBox="0 0 52 52" >
          <path
            d="M26 4L30 19H46L33 28L38 44L26 35L14 44L19 28L6 19H22L26 4Z"
            stroke="#0A1628"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      <h3
        className="font-serif text-navy-900 font-light mb-3"
        style={{fontSize: '1.75rem'}}
      >
        No orders yet.
      </h3>

      <p
        className="font-sans text-ink-muted font-light mb-8 max-w-xs"
        style={{fontSize: '0.9375rem', lineHeight: 1.75}}
      >
        When you place an order, it will appear here.
      </p>
        <Link
          to="/collections/all"
          className="font-sans text-navy-900 border-b border-navy-900/30 hover:border-gold-500 hover:text-gold-700 pb-px transition-all"
          style={{fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
        >
          Browse the Collection
        </Link>
    </div>
  );
}

// ── Search bar ────────────────────────────────────────────────────────────────

// function OrderSearch({
//   defaultValue,
//   isSearching,
// }: {
//   defaultValue: string;
//   isSearching:  boolean;
// }) {
//   const [value, setValue] = useState(defaultValue);
//   const [, setSearchParams] = useSearchParams();
//   const inputRef = useRef<HTMLInputElement>(null);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const q = value.trim();
//     if (q) {
//       setSearchParams({q}, {replace: true});
//     } else {
//       setSearchParams({}, {replace: true});
//     }
//   };

//   const handleClear = () => {
//     setValue('');
//     setSearchParams({}, {replace: true});
//     inputRef.current?.focus();
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="flex items-center gap-3 w-full max-w-sm"
//     >
//       <div className="relative flex-1">
//         <Search
//           size={15}
//           className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
//           strokeWidth={1.5}
//         />
//         <input
//           ref={inputRef}
//           type="search"
//           value={value}
//           onChange={(e) => setValue(e.target.value)}
//           placeholder="Search by order number…"
//           className="w-full pl-10 pr-4 py-3 rounded-xl border border-pearl hover:border-navy-900/25 focus:border-gold-500 focus:outline-none bg-white font-sans text-navy-900 placeholder:text-ink-muted/50 transition-all duration-300"
//           style={{fontSize: '0.875rem'}}
//         />
//         {value && (
//           <button
//             type="button"
//             onClick={handleClear}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy-900 transition-colors"
//           >
//             <X size={14} />
//           </button>
//         )}
//       </div>

//       <button
//         type="submit"
//         disabled={isSearching}
//         className="px-4 py-3 bg-navy-900 hover:bg-navy-800 text-ivory rounded-xl font-sans transition-all flex-shrink-0"
//         style={{fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
//       >
//         {isSearching ? (
//           <span className="w-4 h-4 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin block" />
//         ) : (
//           'Search'
//         )}
//       </button>
//     </form>
//   );
// }

// ── Pagination ────────────────────────────────────────────────────────────────

function Pagination({
  pageInfo,
}: {
  pageInfo: CustomerOrdersResult['pageInfo'];
}) {
  const [, setSearchParams] = useSearchParams();

  if (!pageInfo.hasNextPage && !pageInfo.hasPreviousPage) return null;

  return (
    <div className="flex items-center justify-between mt-10 pt-8 border-t border-pearl">
      <button
        onClick={() =>
          setSearchParams(
            (prev) => {
              const next = new URLSearchParams(prev);
              next.delete('after');
              return next;
            },
            {replace: true},
          )
        }
        disabled={!pageInfo.hasPreviousPage}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        style={{fontSize: '0.8rem'}}
      >
        <ArrowLeft size={14} />
        Previous
      </button>

      <button
        onClick={() =>
          setSearchParams(
            (prev) => {
              const next = new URLSearchParams(prev);
              if (pageInfo.endCursor) next.set('after', pageInfo.endCursor);
              return next;
            },
            {replace: true},
          )
        }
        disabled={!pageInfo.hasNextPage}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        style={{fontSize: '0.8rem'}}
      >
        Next
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AccountOrders() {
  const {orders}    = useLoaderData<typeof loader>();
  // const {onMenuOpen}   = useOutletContext<AccountOutletContext>();
  // const navigation     = useNavigation();
  // const isSearching    = navigation.state !== 'idle';

  const nodes     = (orders?.nodes ?? []) as CustomerOrder[];
  const pageInfo  = orders?.pageInfo;
  // const hasSearch = !!q;

  // Client-side filter by order number (search is URL-driven but
  // we can also filter the current page's results by name/number)
  // const filtered = hasSearch
  //   ? nodes.filter((o) =>
  //       String(o.orderNumber).includes(q) ||
  //       o.name?.toLowerCase().includes(q.toLowerCase()),
  //     )
  //   : nodes;


  return (
    <div className="min-h-full">

      {/* ── Page header ──────────────────────────────────────────── */}
      {/* <div className="border-b border-pearl bg-white px-6 lg:px-10 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuOpen}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-soft transition-colors"
            aria-label="Open menu"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
          </button>
          <div>
            <h1
              className="font-serif text-navy-900 font-light tracking-tight"
              style={{fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)', lineHeight: 1.1}}
            >
              Orders
            </h1>
            {nodes.length > 0 && (
              <p className="font-sans text-ink-muted mt-0.5" style={{fontSize: '0.8rem'}}>
                {nodes.length} {nodes.length === 1 ? 'order' : 'orders'}
              </p>
            )}
          </div>
        </div>
        <div className="hidden sm:block">
          <OrderSearch defaultValue={q} isSearching={isSearching} />
        </div>
      </div> */}

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="px-6 lg:px-10- py-8 lg:py-10">

        {/* Search — mobile */}
        {/* <div className="sm:hidden mb-7">
          <OrderSearch defaultValue={q} isSearching={isSearching} />
        </div> */}

        {/* Results */}
        {nodes.length === 0 ? (
          <EmptyOrders />
        ) : (
          <>
            <div className="space-y-4">
              {nodes.map((order, i) => (
                <OrderCard key={order.id} order={order} index={i} />
              ))}
            </div>

            {/* Pagination */}
            {pageInfo && <Pagination pageInfo={pageInfo} />}

            {/* End ornament — last page */}
            {!pageInfo?.hasNextPage && nodes.length > 0 && (
              <div className="flex items-center justify-center gap-3 mt-10 opacity-20">
                <div className="h-px w-12 bg-gold-500" />
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 1L7 4.5H11L8 6.5L9 10L6 8L3 10L4 6.5L1 4.5H5L6 1Z"
                    stroke="#C9A84C"
                    strokeWidth="0.75"
                    fill="none"
                  />
                </svg>
                <div className="h-px w-12 bg-gold-500" />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}




// import {
//   Link,
//   useLoaderData,
//   useNavigation,
//   useSearchParams,
// } from 'react-router';
// import type {Route} from './+types/account.orders._index';
// import {useRef} from 'react';
// import {
//   Money,
//   getPaginationVariables,
//   flattenConnection,
// } from '@shopify/hydrogen';
// import {
//   buildOrderSearchQuery,
//   parseOrderFilters,
//   ORDER_FILTER_FIELDS,
//   type OrderFilterParams,
// } from '~/lib/orderFilters';
// import {CUSTOMER_ORDERS_QUERY} from '~/graphql/customer-account/CustomerOrdersQuery';
// import type {
//   CustomerOrdersFragment,
//   OrderItemFragment,
// } from 'customer-accountapi.generated';
// import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';

// type OrdersLoaderData = {
//   customer: CustomerOrdersFragment;
//   filters: OrderFilterParams;
// };

// export const meta: Route.MetaFunction = () => {
//   return [{title: 'Orders'}];
// };

// export async function loader({request, context}: Route.LoaderArgs) {
//   const {customerAccount} = context;
//   const paginationVariables = getPaginationVariables(request, {
//     pageBy: 20,
//   });

//   const url = new URL(request.url);
//   const filters = parseOrderFilters(url.searchParams);
//   const query = buildOrderSearchQuery(filters);

//   const {data, errors} = await customerAccount.query(CUSTOMER_ORDERS_QUERY, {
//     variables: {
//       ...paginationVariables,
//       query,
//       language: customerAccount.i18n.language,
//     },
//   });

//   if (errors?.length || !data?.customer) {
//     throw Error('Customer orders not found');
//   }

//   return {customer: data.customer, filters};
// }

// export default function Orders() {
//   const {customer, filters} = useLoaderData<OrdersLoaderData>();
//   const {orders} = customer;

//   return (
//     <div className="orders">
//       <OrderSearchForm currentFilters={filters} />
//       <OrdersTable orders={orders} filters={filters} />
//     </div>
//   );
// }

// function OrdersTable({
//   orders,
//   filters,
// }: {
//   orders: CustomerOrdersFragment['orders'];
//   filters: OrderFilterParams;
// }) {
//   const hasFilters = !!(filters.name || filters.confirmationNumber);

//   return (
//     <div className="acccount-orders" aria-live="polite">
//       {orders?.nodes.length ? (
//         <PaginatedResourceSection connection={orders}>
//           {({node: order}) => <OrderItem key={order.id} order={order} />}
//         </PaginatedResourceSection>
//       ) : (
//         <EmptyOrders hasFilters={hasFilters} />
//       )}
//     </div>
//   );
// }

// function EmptyOrders({hasFilters = false}: {hasFilters?: boolean}) {
//   return (
//     <div>
//       {hasFilters ? (
//         <>
//           <p>No orders found matching your search.</p>
//           <br />
//           <p>
//             <Link to="/account/orders">Clear filters →</Link>
//           </p>
//         </>
//       ) : (
//         <>
//           <p>You haven&apos;t placed any orders yet.</p>
//           <br />
//           <p>
//             <Link to="/collections">Start Shopping →</Link>
//           </p>
//         </>
//       )}
//     </div>
//   );
// }

// function OrderSearchForm({
//   currentFilters,
// }: {
//   currentFilters: OrderFilterParams;
// }) {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const navigation = useNavigation();
//   const isSearching =
//     navigation.state !== 'idle' &&
//     navigation.location?.pathname?.includes('orders');
//   const formRef = useRef<HTMLFormElement>(null);

//   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const formData = new FormData(event.currentTarget);
//     const params = new URLSearchParams();

//     const name = formData.get(ORDER_FILTER_FIELDS.NAME)?.toString().trim();
//     const confirmationNumber = formData
//       .get(ORDER_FILTER_FIELDS.CONFIRMATION_NUMBER)
//       ?.toString()
//       .trim();

//     if (name) params.set(ORDER_FILTER_FIELDS.NAME, name);
//     if (confirmationNumber)
//       params.set(ORDER_FILTER_FIELDS.CONFIRMATION_NUMBER, confirmationNumber);

//     setSearchParams(params);
//   };

//   const hasFilters = currentFilters.name || currentFilters.confirmationNumber;

//   return (
//     <form
//       ref={formRef}
//       onSubmit={handleSubmit}
//       className="order-search-form"
//       aria-label="Search orders"
//     >
//       <fieldset className="order-search-fieldset">
//         <legend className="order-search-legend">Filter Orders</legend>

//         <div className="order-search-inputs">
//           <input
//             type="search"
//             name={ORDER_FILTER_FIELDS.NAME}
//             placeholder="Order #"
//             aria-label="Order number"
//             defaultValue={currentFilters.name || ''}
//             className="order-search-input"
//           />
//           <input
//             type="search"
//             name={ORDER_FILTER_FIELDS.CONFIRMATION_NUMBER}
//             placeholder="Confirmation #"
//             aria-label="Confirmation number"
//             defaultValue={currentFilters.confirmationNumber || ''}
//             className="order-search-input"
//           />
//         </div>

//         <div className="order-search-buttons">
//           <button type="submit" disabled={isSearching}>
//             {isSearching ? 'Searching' : 'Search'}
//           </button>
//           {hasFilters && (
//             <button
//               type="button"
//               disabled={isSearching}
//               onClick={() => {
//                 setSearchParams(new URLSearchParams());
//                 formRef.current?.reset();
//               }}
//             >
//               Clear
//             </button>
//           )}
//         </div>
//       </fieldset>
//     </form>
//   );
// }

// function OrderItem({order}: {order: OrderItemFragment}) {
//   const fulfillmentStatus = flattenConnection(order.fulfillments)[0]?.status;
//   return (
//     <>
//       <fieldset>
//         <Link to={`/account/orders/${btoa(order.id)}`}>
//           <strong>#{order.number}</strong>
//         </Link>
//         <p>{new Date(order.processedAt).toDateString()}</p>
//         {order.confirmationNumber && (
//           <p>Confirmation: {order.confirmationNumber}</p>
//         )}
//         <p>{order.financialStatus}</p>
//         {fulfillmentStatus && <p>{fulfillmentStatus}</p>}
//         <Money data={order.totalPrice} />
//         <Link to={`/account/orders/${btoa(order.id)}`}>View Order →</Link>
//       </fieldset>
//       <br />
//     </>
//   );
// }
