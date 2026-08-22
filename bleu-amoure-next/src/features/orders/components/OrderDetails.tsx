import Image from "next/image";

import { LocalizedLink } from "@/lib/LocalizedLink";

import type {
  CustomerOrderAddress,
  CustomerOrderDetails,
  CustomerOrderFulfillment,
  CustomerOrderLineItem,
} from "../orders.types";

type OrderDetailsProps = {
  order: CustomerOrderDetails;
};

type GiftBundle = {
  type: "custom_gift" | "curated_gift";
  id: string;
  lines: CustomerOrderLineItem[];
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

function getAttribute(
  line: CustomerOrderLineItem,
  key: string,
) {
  return (
    line.customAttributes.find(
      (attribute) => attribute.key === key,
    )?.value ?? ""
  );
}

function getBundle(line: CustomerOrderLineItem) {
  const type = getAttribute(line, "_bundle_type");
  const id = getAttribute(line, "_bundle_id");

  if (
    (type !== "custom_gift" &&
      type !== "curated_gift") ||
    !id
  ) {
    return null;
  }

  return {
    type,
    id,
  } as const;
}

function isPackagingLine(
  line: CustomerOrderLineItem,
) {
  return (
    line.title === "Bleu Amoure Packaging" ||
    line.name
      .toLowerCase()
      .includes("bleu amoure packaging")
  );
}

function getBundleTitle(bundle: GiftBundle) {
  const title = getAttribute(
    bundle.lines[0],
    "_bundle_title",
  );

  if (title) {
    return title;
  }

  return bundle.type === "curated_gift"
    ? "Curated Gift Box"
    : "Custom Gift Box";
}

function getBundleImage(bundle: GiftBundle) {
  const image = getAttribute(
    bundle.lines[0],
    "_bundle_image",
  );

  if (image) {
    return image;
  }

  return (
    bundle.lines.find(
      (line) => line.image?.url,
    )?.image?.url ?? null
  );
}

function getBundleNote(bundle: GiftBundle) {
  return (
    getAttribute(
      bundle.lines[0],
      "_bundle_note",
    ) ||
    getAttribute(
      bundle.lines[0],
      "_bundle_message",
    )
  );
}

function getBundleRecipient(
  bundle: GiftBundle,
) {
  return getAttribute(
    bundle.lines[0],
    "_bundle_recipient",
  );
}

function getBundleSender(
  bundle: GiftBundle,
) {
  return getAttribute(
    bundle.lines[0],
    "_bundle_sender",
  );
}

function getBundleQuantity(
  bundle: GiftBundle,
) {
  return Math.min(
    ...bundle.lines.map(
      (line) => line.quantity,
    ),
  );
}

function getBundleSubtotal(
  bundle: GiftBundle,
) {
  return bundle.lines.reduce(
    (total, line) =>
      total +
      Number(
        line.currentTotalPrice.amount,
      ),
    0,
  );
}

function groupOrderLines(
  lines: CustomerOrderLineItem[],
) {
  const bundles = new Map<
    string,
    GiftBundle
  >();

  const individual: CustomerOrderLineItem[] =
    [];

  for (const line of lines) {
    const bundle = getBundle(line);

    if (!bundle) {
      individual.push(line);
      continue;
    }

    const existing = bundles.get(
      bundle.id,
    );

    if (existing) {
      existing.lines.push(line);
    } else {
      bundles.set(bundle.id, {
        type: bundle.type,
        id: bundle.id,
        lines: [line],
      });
    }
  }

  return {
    bundles: Array.from(
      bundles.values(),
    ),
    individual,
  };
}

function getOrderStatus(
  order: CustomerOrderDetails,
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
  fulfillment: CustomerOrderFulfillment,
) {
  if (
    fulfillment.latestShipmentStatus ===
    "DELIVERED"
  ) {
    return "Delivered";
  }

  if (
    fulfillment.latestShipmentStatus ===
    "OUT_FOR_DELIVERY"
  ) {
    return "Out for delivery";
  }

  if (
    fulfillment.latestShipmentStatus ===
      "IN_TRANSIT" ||
    fulfillment.latestShipmentStatus ===
      "CARRIER_PICKED_UP"
  ) {
    return "In transit";
  }

  if (
    fulfillment.latestShipmentStatus ===
      "DELAYED"
  ) {
    return "Delayed";
  }

  if (
    fulfillment.latestShipmentStatus ===
      "LABEL_PRINTED" ||
    fulfillment.latestShipmentStatus ===
      "LABEL_PURCHASED"
  ) {
    return "Shipment preparing";
  }

  return fulfillment.status || "Shipped";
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
      <h2 className="font-serif text-xl font-light text-navy-900">
        {title}
      </h2>

      <div className="mt-4 text-sm leading-6 text-ink-soft">
        {address.formatted.map(
          (line, index) => (
            <div
              key={`${line}-${index}`}
            >
              {line}
            </div>
          ),
        )}
      </div>
    </section>
  );
}

function OrderItem({
  item,
}: {
  item: CustomerOrderLineItem;
}) {
  return (
    <div className="flex gap-4 px-6 py-5">
      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory-dark">
        {item.image?.url ? (
          <Image
            src={item.image.url}
            alt={
              item.image.altText ||
              item.name
            }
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
          {item.presentmentTitle ||
            item.title ||
            item.name}
        </h3>

        {item.variantTitle ? (
          <p className="mt-1 text-sm text-ink-muted">
            {item.variantTitle}
          </p>
        ) : null}

        <p className="mt-2 text-sm text-ink-soft">
          Qty {item.quantity}
        </p>
      </div>

      <div className="text-right">
        <p className="font-medium text-navy-900">
          {formatMoney(
            item.currentTotalPrice
              .amount,
            item.currentTotalPrice
              .currencyCode,
          )}
        </p>

        {item.quantity > 1 ? (
          <p className="mt-1 text-xs text-ink-muted">
            {formatMoney(
              item.price.amount,
              item.price.currencyCode,
            )}{" "}
            each
          </p>
        ) : null}

        {Number(
          item.totalDiscount.amount,
        ) > 0 ? (
          <p className="mt-1 text-xs text-ink-muted">
            Discount applied
          </p>
        ) : null}
      </div>
    </div>
  );
}

function GiftBundleItem({
  bundle,
}: {
  bundle: GiftBundle;
}) {
  const image = getBundleImage(bundle);
  const title = getBundleTitle(bundle);
  const note = getBundleNote(bundle);
  const recipient =
    getBundleRecipient(bundle);
  const sender =
    getBundleSender(bundle);
  const quantity =
    getBundleQuantity(bundle);
  const subtotal =
    getBundleSubtotal(bundle);

  const currencyCode =
    bundle.lines[0]?.currentTotalPrice
      .currencyCode ?? "INR";

  const items = bundle.lines.filter(
    (line) => !isPackagingLine(line),
  );

  const packaging =
    bundle.lines.find(isPackagingLine);

  return (
    <article className="overflow-hidden rounded-2xl border border-gold-500/20 bg-white">
      <div className="flex gap-4 p-6">
        <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-ivory">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="96px"
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gold-600">
              ✦
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] uppercase tracking-[0.2em] text-gold-600">
            {bundle.type ===
            "custom_gift"
              ? "Custom Gift"
              : "Curated Gift"}
          </p>

          <h2 className="mt-1 font-serif text-xl font-light text-navy-900">
            {title}
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            Quantity {quantity}
          </p>

          <p className="mt-2 font-serif text-sm italic text-ink-muted">
            {bundle.type ===
            "custom_gift"
              ? "A gift assembled just for you."
              : "A complete curated gift box."}
          </p>
        </div>

        <div className="hidden text-right sm:block">
          <p className="font-serif text-lg text-navy-900">
            {formatMoney(
              subtotal.toFixed(2),
              currencyCode,
            )}
          </p>
        </div>
      </div>

      <div className="border-t border-pearl bg-ivory/50 px-6 py-5">
        <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
          What's Inside
        </p>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm text-navy-900">
                  {item.presentmentTitle ||
                    item.title ||
                    item.name}
                </p>

                {item.variantTitle ? (
                  <p className="mt-0.5 text-[10px] text-ink-muted">
                    {item.variantTitle}
                  </p>
                ) : null}

                <p className="mt-0.5 text-[10px] text-ink-muted">
                  Qty {item.quantity}
                </p>
              </div>

              <span className="shrink-0 text-xs text-ink-muted">
                {formatMoney(
                  item.currentTotalPrice
                    .amount,
                  item.currentTotalPrice
                    .currencyCode,
                )}
              </span>
            </div>
          ))}

          {packaging ? (
            <div className="flex items-center justify-between gap-4 border-t border-pearl pt-3">
              <div>
                <p className="text-sm text-navy-900">
                  Packaging
                </p>

                <p className="mt-0.5 text-[10px] text-ink-muted">
                  {packaging.variantTitle ||
                    packaging.title}
                </p>

                <p className="mt-0.5 text-[10px] text-ink-muted">
                  Qty {packaging.quantity}
                </p>
              </div>

              <span className="shrink-0 text-xs text-ink-muted">
                {formatMoney(
                  packaging.currentTotalPrice
                    .amount,
                  packaging.currentTotalPrice
                    .currencyCode,
                )}
              </span>
            </div>
          ) : null}
        </div>

        {recipient ||
        sender ||
        note ? (
          <div className="mt-4 border-t border-pearl pt-4">
            {recipient ? (
              <p className="text-xs text-navy-900">
                To:{" "}
                <strong>
                  {recipient}
                </strong>
              </p>
            ) : null}

            {note ? (
              <p className="mt-2 font-serif text-sm italic leading-6 text-navy-900/60">
                “{note}”
              </p>
            ) : null}

            {sender ? (
              <p className="mt-2 text-[10px] text-ink-muted">
                From {sender}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function OrderDetails({
  order,
}: OrderDetailsProps) {
  const {
    bundles,
    individual,
  } = groupOrderLines(
    order.lineItems.nodes,
  );

  return (
    <div className="min-h-full px-4 py-6 lg:px-10 lg:py-8">
      <div className="mx-auto max-w-6xl">
        <LocalizedLink
          href="/account/orders"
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
              Placed{" "}
              {formatDate(
                order.createdAt,
              )}
            </p>

            {order.confirmationNumber ? (
              <p className="mt-1 text-sm text-ink-muted">
                Confirmation{" "}
                {order.confirmationNumber}
              </p>
            ) : null}
          </div>

          <Status>
            {getOrderStatus(order)}
          </Status>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            {bundles.length > 0 ? (
              <section className="space-y-4">
                <div>
                  <h2 className="font-serif text-xl font-light text-navy-900">
                    Gift Boxes
                  </h2>
                </div>

                {bundles.map(
                  (bundle) => (
                    <GiftBundleItem
                      key={bundle.id}
                      bundle={bundle}
                    />
                  ),
                )}
              </section>
            ) : null}

            {individual.length > 0 ? (
              <section className="rounded-2xl border border-pearl bg-white">
                <div className="border-b border-pearl px-6 py-5">
                  <h2 className="font-serif text-xl font-light text-navy-900">
                    Items
                  </h2>
                </div>

                <div className="divide-y divide-pearl">
                  {individual.map(
                    (item) => (
                      <OrderItem
                        key={item.id}
                        item={item}
                      />
                    ),
                  )}
                </div>
              </section>
            ) : null}

            {order.fulfillments.nodes
              .length > 0 ? (
              <section className="rounded-2xl border border-pearl bg-white p-6">
                <h2 className="font-serif text-xl font-light text-navy-900">
                  Fulfillment & Tracking
                </h2>

                <div className="mt-5 space-y-5">
                  {order.fulfillments.nodes.map(
                    (fulfillment) => (
                      <div
                        key={
                          fulfillment.id
                        }
                        className="rounded-xl bg-ivory-dark p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <Status>
                            {getTrackingStatus(
                              fulfillment,
                            )}
                          </Status>

                          {fulfillment.estimatedDeliveryAt ? (
                            <p className="text-sm text-ink-soft">
                              Estimated
                              delivery{" "}
                              {formatDate(
                                fulfillment.estimatedDeliveryAt,
                              )}
                            </p>
                          ) : null}
                        </div>

                        {fulfillment.trackingInformation.map(
                          (
                            tracking,
                            index,
                          ) => (
                            <div
                              key={`${tracking.number}-${index}`}
                              className="mt-4"
                            >
                              {tracking.company ? (
                                <p className="text-sm font-medium text-navy-900">
                                  {
                                    tracking.company
                                  }
                                </p>
                              ) : null}

                              {tracking.number ? (
                                <p className="mt-1 text-sm text-ink-soft">
                                  Tracking{" "}
                                  {
                                    tracking.number
                                  }
                                </p>
                              ) : null}

                              {tracking.url ? (
                                <a
                                  href={
                                    tracking.url
                                  }
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[0.15em] text-navy-900 hover:text-gold-700"
                                >
                                  Track
                                  shipment
                                </a>
                              ) : null}
                            </div>
                          ),
                        )}
                      </div>
                    ),
                  )}
                </div>
              </section>
            ) : null}

            <div className="grid gap-6 md:grid-cols-2">
              <Address
                title="Shipping Address"
                address={
                  order.shippingAddress
                }
              />

              <Address
                title="Billing Address"
                address={
                  order.billingAddress
                }
              />
            </div>

            {order.refunds.length >
            0 ? (
              <section className="rounded-2xl border border-pearl bg-white p-6">
                <h2 className="font-serif text-xl font-light text-navy-900">
                  Refunds
                </h2>

                <div className="mt-4 divide-y divide-pearl">
                  {order.refunds.map(
                    (refund) => (
                      <div
                        key={refund.id}
                        className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-medium text-navy-900">
                            {refund.returnName ||
                              "Refund"}
                          </p>

                          <p className="mt-1 text-xs text-ink-muted">
                            {formatDate(
                              refund.createdAt,
                            )}
                          </p>
                        </div>

                        <p className="text-sm font-medium text-navy-900">
                          {formatMoney(
                            refund
                              .totalRefunded
                              .amount,
                            refund
                              .totalRefunded
                              .currencyCode,
                          )}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </section>
            ) : null}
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

              {Number(
                order.totalDuties.amount,
              ) > 0 ? (
                <div className="flex justify-between gap-4 text-ink-soft">
                  <span>Duties</span>
                  <span>
                    {formatMoney(
                      order.totalDuties
                        .amount,
                      order.totalDuties
                        .currencyCode,
                    )}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="mt-5 border-t border-pearl pt-5">
              <div className="flex justify-between gap-4">
                <span className="font-medium text-navy-900">
                  Total
                </span>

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
                {order.financialStatus ||
                  "Payment processed"}
              </p>

              {Number(
                order.totalRefunded.amount,
              ) > 0 ? (
                <p className="mt-2 text-sm text-ink-soft">
                  Refunded{" "}
                  {formatMoney(
                    order.totalRefunded
                      .amount,
                    order.totalRefunded
                      .currencyCode,
                  )}
                </p>
              ) : null}
            </div>

            {order.cancelledAt ? (
              <div className="mt-6 border-t border-pearl pt-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Cancelled
                </p>

                <p className="mt-2 text-sm text-ink-soft">
                  {formatDate(
                    order.cancelledAt,
                  )}
                </p>

                {order.cancelReason ? (
                  <p className="mt-1 text-sm text-ink-soft">
                    {order.cancelReason}
                  </p>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}