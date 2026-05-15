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

function formatFulfillmentStatus(
  status?: string | null,
) {
  switch (status) {
    case 'FULFILLED':
      return 'Delivered';

    case 'PARTIALLY_FULFILLED':
      return 'Partially Shipped';

    case 'UNFULFILLED':
      return 'Processing';

    default:
      return status ?? 'Unknown';
  }
}

function calculateLineTotal(
  price?: Money | null,
  quantity = 1,
) {
  if (!price) {
    return null;
  }

  return (
    Number(price.amount) * quantity
  ).toFixed(2);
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

export default function OrderDetailRoute() {
  const {order} =
    useLoaderData<typeof loader>();

  const firstDiscount =
    order.discountApplications.nodes[0];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <Link
          to="/account/orders"
          className="text-sm text-ink-muted hover:text-navy-900"
        >
          ← Back to Orders
        </Link>

        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-serif text-navy-900">
              {order.name}
            </h1>

            <p className="mt-2 text-sm text-ink-muted">
              Placed on{' '}
              {new Date(
                order.processedAt,
              ).toLocaleDateString()}
            </p>

            {order.confirmationNumber && (
              <p className="mt-2 text-sm text-ink-muted">
                Confirmation:{' '}
                {order.confirmationNumber}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 rounded-full border border-pearl text-sm">
              {formatFinancialStatus(
                order.financialStatus,
              )}
            </span>

            <span className="px-4 py-2 rounded-full border border-pearl text-sm">
              {formatFulfillmentStatus(
                order.fulfillmentStatus,
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-5">
          {order.lineItems.nodes.map(
            (item, index) => {
              const lineTotal =
                calculateLineTotal(
                  item.variant?.price,
                  item.quantity,
                );

              return (
                <div
                  key={index}
                  className="flex gap-5 rounded-2xl border border-pearl bg-white p-5"
                >
                  {item.variant?.image && (
                    <img
                      src={
                        item.variant.image.url
                      }
                      alt={
                        item.variant.image
                          .altText ??
                        item.title
                      }
                      className="h-24 w-24 rounded-xl object-cover"
                    />
                  )}

                  <div className="flex-1">
                    <h3 className="text-base font-medium text-navy-900">
                      {item.title}
                    </h3>

                    {item.variant?.title && (
                      <p className="mt-1 text-sm text-ink-muted">
                        {
                          item.variant.title
                        }
                      </p>
                    )}

                    <p className="mt-2 text-sm text-ink-muted">
                      Qty: {item.quantity}
                    </p>

                    {item.variant?.price && (
                      <div className="mt-3 text-sm">
                        <p>
                          Unit:{' '}
                          {
                            item.variant.price
                              .amount
                          }{' '}
                          {
                            item.variant.price
                              .currencyCode
                          }
                        </p>

                        <p className="font-medium text-navy-900">
                          Line Total:{' '}
                          {lineTotal}{' '}
                          {
                            item.variant.price
                              .currencyCode
                          }
                        </p>
                      </div>
                    )}

                    {item.variant?.product && (
                      <Link
                        to={`/products/${item.variant.product.handle}`}
                        className="mt-3 inline-block text-sm text-navy-900 hover:text-gold-600"
                      >
                        View Product →
                      </Link>
                    )}
                  </div>
                </div>
              );
            },
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-pearl bg-white p-6">
            <h2 className="mb-5 font-serif text-xl text-navy-900">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  {
                    order.currentSubtotalPrice
                      ?.amount
                  }{' '}
                  {
                    order.currentSubtotalPrice
                      ?.currencyCode
                  }
                </span>
              </div>

              {firstDiscount && (
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>
                    {renderDiscount(
                      firstDiscount,
                    )}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Tax</span>
                <span>
                  {
                    order.currentTotalTax
                      ?.amount
                  }{' '}
                  {
                    order.currentTotalTax
                      ?.currencyCode
                  }
                </span>
              </div>

              <div className="flex justify-between border-t border-pearl pt-3 font-medium">
                <span>Total</span>
                <span>
                  {
                    order.currentTotalPrice
                      ?.amount
                  }{' '}
                  {
                    order.currentTotalPrice
                      ?.currencyCode
                  }
                </span>
              </div>
            </div>

            {order.statusUrl && (
              <a
                href={order.statusUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 block w-full rounded-xl bg-navy-900 px-5 py-3 text-center text-sm text-white hover:bg-navy-800"
              >
                Track Order
              </a>
            )}
          </div>

          <div className="rounded-2xl border border-pearl bg-white p-6">
            <h2 className="mb-5 font-serif text-xl text-navy-900">
              Shipping Address
            </h2>

            {order.shippingAddress ? (
              <address className="not-italic space-y-1 text-sm text-ink-muted">
                <p>
                  {
                    order.shippingAddress
                      .firstName
                  }{' '}
                  {
                    order.shippingAddress
                      .lastName
                  }
                </p>

                <p>
                  {
                    order.shippingAddress
                      .address1
                  }
                </p>

                {order.shippingAddress
                  .address2 && (
                  <p>
                    {
                      order.shippingAddress
                        .address2
                    }
                  </p>
                )}

                <p>
                  {
                    order.shippingAddress.city
                  }
                  ,{' '}
                  {
                    order.shippingAddress
                      .province
                  }
                </p>

                <p>
                  {
                    order.shippingAddress
                      .country
                  }{' '}
                  {
                    order.shippingAddress.zip
                  }
                </p>

                {order.shippingAddress
                  .phone && (
                  <p>
                    {
                      order.shippingAddress
                        .phone
                    }
                  </p>
                )}
              </address>
            ) : (
              <p className="text-sm text-ink-muted">
                No shipping address available.
              </p>
            )}
          </div>
        </div>
      </div>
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
