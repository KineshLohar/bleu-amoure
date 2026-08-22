import { LocalizedLink } from "@/lib/LocalizedLink";
import type {
  CustomerOrderAddress,
  CustomerOrderDetails,
  CustomerOrderFulfillment,
} from "../orders.types";
import Image from "next/image";

type OrderDetailsProps = {
  order: CustomerOrderDetails;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

function getOrderStatus(order: CustomerOrderDetails) {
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

function getTrackingStatus(fulfillment: CustomerOrderFulfillment) {
  if (fulfillment.latestShipmentStatus === "DELIVERED") {
    return "Delivered";
  }

  if (fulfillment.latestShipmentStatus === "OUT_FOR_DELIVERY") {
    return "Out for delivery";
  }

  if (
    fulfillment.latestShipmentStatus === "IN_TRANSIT" ||
    fulfillment.latestShipmentStatus === "CARRIER_PICKED_UP"
  ) {
    return "In transit";
  }

  if (fulfillment.latestShipmentStatus === "DELAYED") {
    return "Delayed";
  }

  if (
    fulfillment.latestShipmentStatus === "LABEL_PRINTED" ||
    fulfillment.latestShipmentStatus === "LABEL_PURCHASED"
  ) {
    return "Shipment preparing";
  }

  return fulfillment.status || "Shipped";
}

function Status({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full bg-navy-900/5 px-3 py-1 text-xs font-medium text-navy-900">
      {children}
    </span>
  );
}

function Address({
  title,
  address,
}: {
  title: string;
  address: CustomerOrderAddress | null;
}) {
  if (!address) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-pearl bg-white p-6">
      <h2 className="font-serif text-xl font-light text-navy-900">{title}</h2>

      <div className="mt-4 text-sm leading-6 text-ink-soft">
        {address.formatted.map((line, index) => (
          <div key={`${line}-${index}`}>{line}</div>
        ))}
      </div>
    </section>
  );
}

export function OrderDetails({ order }: OrderDetailsProps) {
  return (
    <div className="min-h-full px-4 py-6 lg:px-10 lg:py-8">
      <div className="mx-auto max-w-6xl">
        <LocalizedLink
          href={`/account/orders`}
          className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-navy-900"
        >
          ← Back to Orders
        </LocalizedLink>

        <div className="mt-6 flex flex-col gap-4 border-b border-pearl pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-light text-navy-900">
              Order {order.name}
            </h1>

            <p className="mt-2 text-sm text-ink-muted">
              Placed {formatDate(order.createdAt)}
            </p>

            {order.confirmationNumber && (
              <p className="mt-1 text-sm text-ink-muted">
                Confirmation {order.confirmationNumber}
              </p>
            )}
          </div>

          <Status>{getOrderStatus(order)}</Status>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-pearl bg-white">
              <div className="border-b border-pearl px-6 py-5">
                <h2 className="font-serif text-xl font-light text-navy-900">
                  Items
                </h2>
              </div>

              <div className="divide-y divide-pearl">
                {order.lineItems.nodes.map((item) => (
                  <div key={item.id} className="flex gap-4 px-6 py-5">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory-dark">
                      {item.image?.url ? (
                        <Image
                          src={item.image.url}
                          alt={item.image.altText || item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="h-full w-full" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-navy-900">
                        {item.presentmentTitle || item.title || item.name}
                      </h3>

                      {item.variantTitle && (
                        <p className="mt-1 text-sm text-ink-muted">
                          {item.variantTitle}
                        </p>
                      )}

                      <p className="mt-2 text-sm text-ink-soft">
                        Qty {item.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-medium text-navy-900">
                        {formatMoney(
                          item.currentTotalPrice.amount,
                          item.currentTotalPrice.currencyCode,
                        )}
                      </p>

                      {item.totalDiscount.amount !== "0.0" &&
                        item.totalDiscount.amount !== "0"}
                      {item.quantity > 1 && (
                        <p className="mt-1 text-xs text-ink-muted">
                          {formatMoney(
                            item.price.amount,
                            item.price.currencyCode,
                          )}{" "}
                          each
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {order.fulfillments.nodes.length > 0 && (
              <section className="rounded-2xl border border-pearl bg-white p-6">
                <h2 className="font-serif text-xl font-light text-navy-900">
                  Fulfillment & Tracking
                </h2>

                <div className="mt-5 space-y-5">
                  {order.fulfillments.nodes.map((fulfillment) => (
                    <div
                      key={fulfillment.id}
                      className="rounded-xl bg-ivory-dark p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Status>{getTrackingStatus(fulfillment)}</Status>

                        {fulfillment.estimatedDeliveryAt && (
                          <p className="text-sm text-ink-soft">
                            Estimated delivery{" "}
                            {formatDate(fulfillment.estimatedDeliveryAt)}
                          </p>
                        )}
                      </div>

                      {fulfillment.trackingInformation.map(
                        (tracking, index) => (
                          <div
                            key={`${tracking.number}-${index}`}
                            className="mt-4"
                          >
                            {tracking.company && (
                              <p className="text-sm font-medium text-navy-900">
                                {tracking.company}
                              </p>
                            )}

                            {tracking.number && (
                              <p className="mt-1 text-sm text-ink-soft">
                                Tracking {tracking.number}
                              </p>
                            )}

                            {tracking.url && (
                              <a
                                href={tracking.url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[0.15em] text-navy-900 hover:text-gold-700"
                              >
                                Track shipment
                              </a>
                            )}
                          </div>
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              <Address
                title="Shipping Address"
                address={order.shippingAddress}
              />

              <Address title="Billing Address" address={order.billingAddress} />
            </div>

            {order.refunds.length > 0 && (
              <section className="rounded-2xl border border-pearl bg-white p-6">
                <h2 className="font-serif text-xl font-light text-navy-900">
                  Refunds
                </h2>

                <div className="mt-4 divide-y divide-pearl">
                  {order.refunds.map((refund) => (
                    <div
                      key={refund.id}
                      className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-navy-900">
                          {refund.returnName || "Refund"}
                        </p>

                        <p className="mt-1 text-xs text-ink-muted">
                          {formatDate(refund.createdAt)}
                        </p>
                      </div>

                      <p className="text-sm font-medium text-navy-900">
                        {formatMoney(
                          refund.totalRefunded.amount,
                          refund.totalRefunded.currencyCode,
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-pearl bg-white p-6 lg:sticky lg:top-6">
            <h2 className="font-serif text-xl font-light text-navy-900">
              Order Summary
            </h2>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 text-ink-soft">
                <span>Subtotal</span>
                <span>
                  {formatMoney(
                    order.subtotal.amount,
                    order.subtotal.currencyCode,
                  )}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-ink-soft">
                <span>Shipping</span>
                <span>
                  {formatMoney(
                    order.totalShipping.amount,
                    order.totalShipping.currencyCode,
                  )}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-ink-soft">
                <span>Tax</span>
                <span>
                  {formatMoney(
                    order.totalTax.amount,
                    order.totalTax.currencyCode,
                  )}
                </span>
              </div>

              {Number(order.totalDuties.amount) > 0 && (
                <div className="flex justify-between gap-4 text-ink-soft">
                  <span>Duties</span>
                  <span>
                    {formatMoney(
                      order.totalDuties.amount,
                      order.totalDuties.currencyCode,
                    )}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-pearl pt-5">
              <div className="flex justify-between gap-4">
                <span className="font-medium text-navy-900">Total</span>

                <span className="font-medium text-navy-900">
                  {formatMoney(
                    order.totalPrice.amount,
                    order.totalPrice.currencyCode,
                  )}
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-pearl pt-5">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Payment
              </p>

              <p className="mt-2 text-sm font-medium text-navy-900">
                {order.financialStatus || "Payment processed"}
              </p>

              {Number(order.totalRefunded.amount) > 0 && (
                <p className="mt-2 text-sm text-ink-soft">
                  Refunded{" "}
                  {formatMoney(
                    order.totalRefunded.amount,
                    order.totalRefunded.currencyCode,
                  )}
                </p>
              )}
            </div>

            {order.cancelledAt && (
              <div className="mt-6 border-t border-pearl pt-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Cancelled
                </p>

                <p className="mt-2 text-sm text-ink-soft">
                  {formatDate(order.cancelledAt)}
                </p>

                {order.cancelReason && (
                  <p className="mt-1 text-sm text-ink-soft">
                    {order.cancelReason}
                  </p>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
