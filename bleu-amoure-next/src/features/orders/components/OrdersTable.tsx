
import { LocalizedLink } from "@/lib/LocalizedLink";
import type { CustomerOrder } from "../orders.types";

type OrdersTableProps = {
  orders: CustomerOrder[];
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function formatMoney(
  amount: string,
  currencyCode: string,
) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

function getOrderStatus(
  order: CustomerOrder,
) {
  if (order.cancelledAt) {
    return "Cancelled";
  }

  switch (order.fulfillmentStatus) {
    case "FULFILLED":
      return "Fulfilled";

    case "PARTIALLY_FULFILLED":
      return "Partially fulfilled";

    case "IN_PROGRESS":
      return "In progress";

    case "ON_HOLD":
      return "On hold";

    case "SCHEDULED":
      return "Scheduled";

    case "PENDING_FULFILLMENT":
      return "Pending fulfillment";

    case "UNFULFILLED":
    case "OPEN":
    case "RESTOCKED":
    default:
      return "Processing";
  }
}

function getTrackingStatus(
  order: CustomerOrder,
) {
  if (order.cancelledAt) {
    return "—";
  }

  const fulfillments = order.fulfillments.nodes;

  if (!fulfillments.length) {
    return "Not shipped";
  }

  const statuses = fulfillments
    .map(
      (fulfillment) =>
        fulfillment.latestShipmentStatus,
    )
    .filter(Boolean);

  if (
    statuses.includes("DELIVERED")
  ) {
    return "Delivered";
  }

  if (
    statuses.includes(
      "OUT_FOR_DELIVERY",
    )
  ) {
    return "Out for delivery";
  }

  if (
    statuses.includes("IN_TRANSIT")
  ) {
    return "In transit";
  }

  if (
    statuses.includes(
      "CARRIER_PICKED_UP",
    )
  ) {
    return "In transit";
  }

  if (
    statuses.includes("DELAYED")
  ) {
    return "Delayed";
  }

  if (
    statuses.includes(
      "LABEL_PRINTED",
    ) ||
    statuses.includes(
      "LABEL_PURCHASED",
    )
  ) {
    return "Shipment preparing";
  }

  return "Shipped";
}

function getTotalItems(
  order: CustomerOrder,
) {
  return order.lineItems.nodes.reduce(
    (total, item) =>
      total + item.quantity,
    0,
  );
}

function Status({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex rounded-full bg-navy-900/5 px-3 py-1 text-xs font-medium text-navy-900">
      {children}
    </span>
  );
}

export function OrdersTable({
  orders,
}: OrdersTableProps) {
  if (!orders.length) {
    return (
      <div className="px-6 py-16 text-center lg:px-10">
        <h2 className="font-serif text-2xl font-light text-navy-900">
          No orders yet
        </h2>

        <p className="mt-3 text-sm text-ink-muted">
          Your orders will appear here after your first purchase.
        </p>

        <LocalizedLink
          href={`/collections/all`}
          className="mt-6 inline-flex rounded-xl bg-navy-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-navy-800"
        >
          Start Shopping
        </LocalizedLink>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 lg:px-10 lg:py-8">
      <div className="overflow-hidden rounded-2xl border border-pearl bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse">
            <thead>
              <tr className="border-b border-pearl bg-ivory-dark">
                <th className="px-5 py-4 text-left text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Order
                </th>

                <th className="px-5 py-4 text-left text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Date
                </th>

                <th className="px-5 py-4 text-left text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Status
                </th>

                <th className="px-5 py-4 text-left text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Tracking
                </th>

                <th className="px-5 py-4 text-right text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Items
                </th>

                <th className="px-5 py-4 text-right text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-pearl last:border-b-0 hover:bg-ivory-dark/50"
                >
                  <td className="px-5 py-5">
                    <LocalizedLink
                      href={`/account/orders/${encodeURIComponent(order.id)}`}
                      className="font-medium text-navy-900 hover:text-gold-700"
                    >
                      {order.name}
                    </LocalizedLink>
                  </td>

                  <td className="whitespace-nowrap px-5 py-5 text-sm text-ink-soft">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="px-5 py-5">
                    <Status>
                      {getOrderStatus(order)}
                    </Status>
                  </td>

                  <td className="px-5 py-5 text-sm text-ink-soft">
                    {getTrackingStatus(order)}
                  </td>

                  <td className="px-5 py-5 text-right text-sm text-ink-soft">
                    {getTotalItems(order)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-5 text-right text-sm font-medium text-navy-900">
                    {formatMoney(
                      order.totalPrice.amount,
                      order.totalPrice.currencyCode,
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}