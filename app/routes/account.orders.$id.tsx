import {
  redirect,
  useLoaderData,
  Link,
} from 'react-router';
import type {Route} from './+types/account.orders.$id';
import {
  CustomerNotFoundError,
} from '~/lib/customer/customer.errors';
import { mockOrder } from '~/data/mock-orders';
import { cn } from '~/lib/utils';
import { ArrowLeft, ExternalLink, MapPin, Package } from 'lucide-react';

type Money = {
  amount: string;
  currencyCode: string;
};

type DiscountValue =
  | ({
      __typename: 'MoneyV2';
    } & Money)
  | {
      __typename: 'PricingPercentageValue';
      percentage: number;
    };

type DiscountApplication = {
  value: DiscountValue | null;
};

type OrderLineItem = {
  title: string;
  quantity: number;
  variant?: {
    title?: string | null;
    sku?: string | null;
    image?: {
      url: string;
      altText?: string | null;
    } | null;
    price?: Money | null;
    product?: {
      handle: string;
      title: string;
    } | null;
  } | null;
};

type Order = {
  id: string;
  name: string;
  orderNumber: number;
  confirmationNumber?: string | null;
  processedAt: string;

  financialStatus?: string | null;
  fulfillmentStatus?: string | null;
  statusUrl?: string | null;

  currentTotalPrice?: Money | null;
  currentSubtotalPrice?: Money | null;
  currentTotalTax?: Money | null;

  discountApplications: {
    nodes: DiscountApplication[];
  };

  shippingAddress?: {
    firstName?: string | null;
    lastName?: string | null;
    address1?: string | null;
    address2?: string | null;
    city?: string | null;
    province?: string | null;
    country?: string | null;
    zip?: string | null;
    phone?: string | null;
  } | null;

  lineItems: {
    nodes: OrderLineItem[];
  };
};

export const meta: Route.MetaFunction = ({
  data,
}) => {
  const order =
    (data as {order?: {name?: string}})
      ?.order;

  return [
    {
      title: order?.name
        ? `Order ${order.name}`
        : 'Order Details',
    },
  ];
};

export async function loader({
  params,
  context,
}: Route.LoaderArgs) {
  if (!params.id) {
    throw redirect('/account/orders');
  }

  try {
    const {getCustomerOrderById} =
  await import(
    '~/lib/customer/customer.service.server'
  );
    const orderId = atob(params.id);

    const order =
      (await getCustomerOrderById(
        context,
        orderId,
      )) as Order;

    return {order};
  } catch (error) {
    if (error instanceof CustomerNotFoundError) {
      throw redirect('/account/orders');
    }

    throw error;
  }
}

function formatPrice(money?: Money | null): string {
  if (!money) return '—';
  return new Intl.NumberFormat('en-IN', {
    style:                 'currency',
    currency:              money.currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(parseFloat(money.amount));
}
 
function lineTotal(price?: Money | null, qty = 1): string {
  if (!price) return '—';
  const total = parseFloat(price.amount) * qty;
  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: price.currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(total);
}

function formatFinancialStatus(
  status?: string | null,
) {
  switch (status) {
    case 'PAID':
      return 'Paid';

    case 'PENDING':
      return 'Pending Payment';

    case 'PARTIALLY_REFUNDED':
      return 'Partially Refunded';

    case 'REFUNDED':
      return 'Refunded';

    default:
      return status ?? 'Unknown';
  }
}

function formatFulfillmentStatus(s?: string | null): string {
  switch (s) {
    case 'FULFILLED':           return 'Delivered';
    case 'PARTIALLY_FULFILLED': return 'Partially Shipped';
    case 'UNFULFILLED':         return 'Processing';
    case 'IN_TRANSIT':          return 'In Transit';
    default:                    return s ?? 'Processing';
  }
}

function getFinancialVariant(s?: string | null) {
  const lower = s?.toLowerCase() ?? '';
  if (lower === 'paid')                               return 'success';
  if (lower === 'pending')                            return 'pending';
  if (lower.includes('refund'))                       return 'warning';
  return 'neutral';
}

function getFulfillmentVariant(s?: string | null) {
  const lower = s?.toLowerCase() ?? '';
  if (lower === 'fulfilled')                          return 'success';
  if (lower === 'unfulfilled')                        return 'pending';
  if (lower.includes('partial') || lower === 'in_transit') return 'pending';
  return 'neutral';
}

function renderDiscount(
  discount?: DiscountApplication,
) {
  const value = discount?.value;

  if (!value) {
    return null;
  }

  if (value.__typename === 'MoneyV2') {
    return `-${value.amount} ${value.currencyCode}`;
  }

  if (
    value.__typename ===
    'PricingPercentageValue'
  ) {
    return `-${value.percentage}%`;
  }

  return null;
}

function StatusBadge({
  label,
  variant,
}: {
  label: string;
  variant: 'success' | 'pending' | 'warning' | 'neutral';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3.5 py-1.5 rounded-full font-sans font-medium',
        variant === 'success' && 'bg-green-50 text-green-700 border border-green-100',
        variant === 'pending' && 'bg-gold-500/10 text-gold-700 border border-gold-500/20',
        variant === 'warning' && 'bg-amber-50 text-amber-700 border border-amber-100',
        variant === 'neutral' && 'bg-ivory-dark text-ink-soft border border-pearl',
      )}
      style={{fontSize: '0.75rem', letterSpacing: '0.04em'}}
    >
      {label}
    </span>
  );
}

function LineItemCard({item, index}: {item: OrderLineItem; index: number}) {
  return (
    <div
      className="flex gap-5 p-5 bg-white rounded-2xl border border-pearl hover:border-navy-900/12 transition-colors"
      style={{
        animation:      'itemEnter 0.5s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Image */}
      <div className="w-20 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-ivory-dark border border-pearl">
        {item.variant?.image?.url ? (
          <img
            src={item.variant.image.url}
            alt={item.variant.image.altText ?? item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={18} className="text-ink-muted/40" strokeWidth={1.5} />
          </div>
        )}
      </div>
 
      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3
              className="font-sans font-medium text-navy-900 leading-snug"
              style={{fontSize: '0.9375rem'}}
            >
              {item.title}
            </h3>
 
            {item.variant?.title && item.variant.title !== 'Default Title' && (
              <p className="font-sans text-ink-muted mt-1" style={{fontSize: '0.8rem'}}>
                {item.variant.title}
              </p>
            )}
 
            {item.variant?.sku && (
              <p className="font-sans text-ink-muted/60 mt-0.5" style={{fontSize: '0.725rem'}}>
                SKU: {item.variant.sku}
              </p>
            )}
          </div>
 
          {/* Line total */}
          <div className="text-right flex-shrink-0">
            <p
              className="font-serif text-navy-900 font-light"
              style={{fontSize: '1.0625rem'}}
            >
              {lineTotal(item.variant?.price, item.quantity)}
            </p>
            {item.quantity > 1 && (
              <p className="font-sans text-ink-muted mt-0.5" style={{fontSize: '0.75rem'}}>
                {formatPrice(item.variant?.price)} × {item.quantity}
              </p>
            )}
          </div>
        </div>
 
        {/* Qty + View Product */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span
              className="px-3 py-1 bg-ivory-dark border border-pearl rounded-full font-sans text-ink-soft"
              style={{fontSize: '0.75rem'}}
            >
              Qty: {item.quantity}
            </span>
          </div>
 
          {item.variant?.product && (
            <Link
              to={`/products/${item.variant.product.handle}`}
              className="font-sans text-gold-700 hover:text-gold-600 transition-colors border-b border-gold-500/30 hover:border-gold-500 pb-px"
              style={{fontSize: '0.775rem'}}
            >
              View Piece →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailRoute() {
  const {order} = useLoaderData<typeof loader>();
 
  const firstDiscount = order.discountApplications.nodes[0];
  const discountStr   = renderDiscount(firstDiscount);
 
  const dateStr = new Date(order.processedAt).toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'long',
    year:  'numeric',
  });
 
  return (
    <div className="min-h-full">
 
      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="border-b border-pearl bg-white px-6 lg:px-10- py-5">
        {/* Back link */}
        <Link
          to="/account/orders"
          className="inline-flex items-center gap-2 font-sans text-ink-muted hover:text-navy-900 transition-colors group mb-5"
          style={{fontSize: '0.8rem'}}
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
          Back to Orders
        </Link>
 
        {/* Order meta */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1
              className="font-serif text-navy-900 font-light tracking-tight"
              style={{fontSize: 'clamp(1.375rem, 2.5vw, 1.875rem)', lineHeight: 1.1}}
            >
              {order.name}
            </h1>
 
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
              <p className="font-sans text-ink-muted" style={{fontSize: '0.8rem'}}>
                Placed {dateStr}
              </p>
              {order.confirmationNumber && (
                <>
                  <span className="text-pearl hidden sm:block">·</span>
                  <p className="font-sans text-ink-muted" style={{fontSize: '0.8rem'}}>
                    Confirmation #{order.confirmationNumber}
                  </p>
                </>
              )}
            </div>
          </div>
 
          {/* Status badges */}
          <div className="flex flex-wrap gap-2 flex-shrink-0">
            <StatusBadge
              label={formatFinancialStatus(order.financialStatus)}
              variant={getFinancialVariant(order.financialStatus)}
            />
            <StatusBadge
              label={formatFulfillmentStatus(order.fulfillmentStatus)}
              variant={getFulfillmentVariant(order.fulfillmentStatus)}
            />
          </div>
        </div>
      </div>
 
      {/* ── Body ─────────────────────────────────────────────────── */}
      <div className="px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
 
          {/* ── Left: line items ─────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-4">
            <p
              className="font-sans font-semibold text-navy-900 mb-5"
              style={{
                fontSize:      '0.7rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              {order.lineItems.nodes.length}{' '}
              {order.lineItems.nodes.length === 1 ? 'Piece' : 'Pieces'}
            </p>
 
            {order.lineItems.nodes.map((item, i) => (
              <LineItemCard key={i} item={item} index={i} />
            ))}
          </div>
 
          {/* ── Right: summary + address ─────────────────────────── */}
          <div className="space-y-5">
 
            {/* Order Summary */}
            <div
              className="bg-white rounded-2xl border border-pearl overflow-hidden"
              style={{
                animation:      'itemEnter 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s both',
              }}
            >
              {/* Header */}
              <div className="px-6 pt-5 pb-4 border-b border-pearl">
                <h2
                  className="font-serif text-navy-900 font-light"
                  style={{fontSize: '1.25rem'}}
                >
                  Order Summary
                </h2>
              </div>
 
              {/* Line items */}
              <div className="px-6 py-5 space-y-3">
                <div className="flex justify-between">
                  <span className="font-sans text-ink-soft" style={{fontSize: '0.875rem'}}>
                    Subtotal
                  </span>
                  <span className="font-sans text-navy-900" style={{fontSize: '0.875rem'}}>
                    {formatPrice(order.currentSubtotalPrice)}
                  </span>
                </div>
 
                {discountStr && (
                  <div className="flex justify-between">
                    <span className="font-sans text-ink-soft" style={{fontSize: '0.875rem'}}>
                      Discount
                    </span>
                    <span className="font-sans text-gold-700" style={{fontSize: '0.875rem'}}>
                      {discountStr}
                    </span>
                  </div>
                )}
 
                <div className="flex justify-between">
                  <span className="font-sans text-ink-soft" style={{fontSize: '0.875rem'}}>
                    Tax
                  </span>
                  <span className="font-sans text-navy-900" style={{fontSize: '0.875rem'}}>
                    {formatPrice(order.currentTotalTax)}
                  </span>
                </div>
 
                {/* Gold rule */}
                <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent my-1" />
 
                {/* Total */}
                <div className="flex items-baseline justify-between">
                  <span
                    className="font-sans font-medium text-navy-900"
                    style={{fontSize: '0.875rem'}}
                  >
                    Total
                  </span>
                  <span
                    className="font-serif text-navy-900 font-light"
                    style={{fontSize: '1.375rem'}}
                  >
                    {formatPrice(order.currentTotalPrice)}
                  </span>
                </div>
              </div>
 
              {/* Track Order */}
              {order.statusUrl && (
                <div className="px-6 pb-6">
                  <a
                    href={order.statusUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-center gap-2 w-full py-3.5 bg-navy-900 hover:bg-navy-800 text-ivory rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
                    style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
                  >
                    Track Order
                    <ExternalLink
                      size={13}
                      className="opacity-60 group-hover:opacity-100 transition-opacity"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              )}
            </div>
 
            {/* Shipping Address */}
            <div
              className="bg-white rounded-2xl border border-pearl overflow-hidden"
              style={{
                animation:      'itemEnter 0.5s cubic-bezier(0.16,1,0.3,1) 0.18s both',
              }}
            >
              {/* Header */}
              <div className="px-6 pt-5 pb-4 border-b border-pearl flex items-center gap-2.5">
                <MapPin size={15} className="text-gold-600" strokeWidth={1.5} />
                <h2
                  className="font-serif text-navy-900 font-light"
                  style={{fontSize: '1.25rem'}}
                >
                  Shipping Address
                </h2>
              </div>
 
              <div className="px-6 py-5">
                {order.shippingAddress ? (
                  <address
                    className="not-italic font-sans text-ink-soft space-y-1"
                    style={{fontSize: '0.875rem', lineHeight: 1.65}}
                  >
                    {(order.shippingAddress.firstName || order.shippingAddress.lastName) && (
                      <p className="text-navy-900 font-medium">
                        {[order.shippingAddress.firstName, order.shippingAddress.lastName]
                          .filter(Boolean)
                          .join(' ')}
                      </p>
                    )}
                    {order.shippingAddress.address1 && (
                      <p>{order.shippingAddress.address1}</p>
                    )}
                    {order.shippingAddress.address2 && (
                      <p>{order.shippingAddress.address2}</p>
                    )}
                    {(order.shippingAddress.city || order.shippingAddress.province) && (
                      <p>
                        {[order.shippingAddress.city, order.shippingAddress.province]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    )}
                    {(order.shippingAddress.country || order.shippingAddress.zip) && (
                      <p>
                        {[order.shippingAddress.country, order.shippingAddress.zip]
                          .filter(Boolean)
                          .join(' ')}
                      </p>
                    )}
                    {order.shippingAddress.phone && (
                      <p className="text-ink-muted pt-1">{order.shippingAddress.phone}</p>
                    )}
                  </address>
                ) : (
                  <p
                    className="font-sans text-ink-muted italic"
                    style={{fontSize: '0.875rem'}}
                  >
                    No shipping address recorded.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
 
      <style>{`
        @keyframes itemEnter {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// import {redirect, useLoaderData} from 'react-router';
// import type {Route} from './+types/account.orders.$id';
// import {Money, Image} from '@shopify/hydrogen';
// import type {
//   OrderLineItemFullFragment,
//   OrderQuery,
// } from 'customer-accountapi.generated';
// import {CUSTOMER_ORDER_QUERY} from '~/graphql/customer-account/CustomerOrderQuery';

// export const meta: Route.MetaFunction = ({data}) => {
//   return [{title: `Order ${data?.order?.name}`}];
// };

// export async function loader({params, context}: Route.LoaderArgs) {
//   const {customerAccount} = context;
//   if (!params.id) {
//     return redirect('/account/orders');
//   }

//   const orderId = atob(params.id);
//   const {data, errors}: {data: OrderQuery; errors?: Array<{message: string}>} =
//     await customerAccount.query(CUSTOMER_ORDER_QUERY, {
//       variables: {
//         orderId,
//         language: customerAccount.i18n.language,
//       },
//     });

//   if (errors?.length || !data?.order) {
//     throw new Error('Order not found');
//   }

//   const {order} = data;

//   // Extract line items directly from nodes array
//   const lineItems = order.lineItems.nodes;

//   // Extract discount applications directly from nodes array
//   const discountApplications = order.discountApplications.nodes;

//   // Get fulfillment status from first fulfillment node
//   const fulfillmentStatus = order.fulfillments.nodes[0]?.status ?? 'N/A';

//   // Get first discount value with proper type checking
//   const firstDiscount = discountApplications[0]?.value;

//   // Type guard for MoneyV2 discount
//   const discountValue =
//     firstDiscount?.__typename === 'MoneyV2'
//       ? (firstDiscount as Extract<
//           typeof firstDiscount,
//           {__typename: 'MoneyV2'}
//         >)
//       : null;

//   // Type guard for percentage discount
//   const discountPercentage =
//     firstDiscount?.__typename === 'PricingPercentageValue'
//       ? (
//           firstDiscount as Extract<
//             typeof firstDiscount,
//             {__typename: 'PricingPercentageValue'}
//           >
//         ).percentage
//       : null;

//   return {
//     order,
//     lineItems,
//     discountValue,
//     discountPercentage,
//     fulfillmentStatus,
//   };
// }

// export default function OrderRoute() {
//   const {
//     order,
//     lineItems,
//     discountValue,
//     discountPercentage,
//     fulfillmentStatus,
//   } = useLoaderData<typeof loader>();
//   return (
//     <div className="account-order">
//       <h2>Order {order.name}</h2>
//       <p>Placed on {new Date(order.processedAt!).toDateString()}</p>
//       {order.confirmationNumber && (
//         <p>Confirmation: {order.confirmationNumber}</p>
//       )}
//       <br />
//       <div>
//         <table>
//           <thead>
//             <tr>
//               <th scope="col">Product</th>
//               <th scope="col">Price</th>
//               <th scope="col">Quantity</th>
//               <th scope="col">Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {lineItems.map((lineItem, lineItemIndex) => (
//               // eslint-disable-next-line react/no-array-index-key
//               <OrderLineRow key={lineItemIndex} lineItem={lineItem} />
//             ))}
//           </tbody>
//           <tfoot>
//             {((discountValue && discountValue.amount) ||
//               discountPercentage) && (
//               <tr>
//                 <th scope="row" colSpan={3}>
//                   <p>Discounts</p>
//                 </th>
//                 <th scope="row">
//                   <p>Discounts</p>
//                 </th>
//                 <td>
//                   {discountPercentage ? (
//                     <span>-{discountPercentage}% OFF</span>
//                   ) : (
//                     discountValue && <Money data={discountValue!} />
//                   )}
//                 </td>
//               </tr>
//             )}
//             <tr>
//               <th scope="row" colSpan={3}>
//                 <p>Subtotal</p>
//               </th>
//               <th scope="row">
//                 <p>Subtotal</p>
//               </th>
//               <td>
//                 <Money data={order.subtotal!} />
//               </td>
//             </tr>
//             <tr>
//               <th scope="row" colSpan={3}>
//                 Tax
//               </th>
//               <th scope="row">
//                 <p>Tax</p>
//               </th>
//               <td>
//                 <Money data={order.totalTax!} />
//               </td>
//             </tr>
//             <tr>
//               <th scope="row" colSpan={3}>
//                 Total
//               </th>
//               <th scope="row">
//                 <p>Total</p>
//               </th>
//               <td>
//                 <Money data={order.totalPrice!} />
//               </td>
//             </tr>
//           </tfoot>
//         </table>
//         <div>
//           <h3>Shipping Address</h3>
//           {order?.shippingAddress ? (
//             <address>
//               <p>{order.shippingAddress.name}</p>
//               {order.shippingAddress.formatted ? (
//                 <p>{order.shippingAddress.formatted}</p>
//               ) : (
//                 ''
//               )}
//               {order.shippingAddress.formattedArea ? (
//                 <p>{order.shippingAddress.formattedArea}</p>
//               ) : (
//                 ''
//               )}
//             </address>
//           ) : (
//             <p>No shipping address defined</p>
//           )}
//           <h3>Status</h3>
//           <div>
//             <p>{fulfillmentStatus}</p>
//           </div>
//         </div>
//       </div>
//       <br />
//       <p>
//         <a target="_blank" href={order.statusPageUrl} rel="noreferrer">
//           View Order Status →
//         </a>
//       </p>
//     </div>
//   );
// }

// function OrderLineRow({lineItem}: {lineItem: OrderLineItemFullFragment}) {
//   return (
//     <tr key={lineItem.id}>
//       <td>
//         <div>
//           {lineItem?.image && (
//             <div>
//               <Image data={lineItem.image} width={96} height={96} />
//             </div>
//           )}
//           <div>
//             <p>{lineItem.title}</p>
//             <small>{lineItem.variantTitle}</small>
//           </div>
//         </div>
//       </td>
//       <td>
//         <Money data={lineItem.price!} />
//       </td>
//       <td>{lineItem.quantity}</td>
//       <td>
//         <Money data={lineItem.totalDiscount!} />
//       </td>
//     </tr>
//   );
// }
