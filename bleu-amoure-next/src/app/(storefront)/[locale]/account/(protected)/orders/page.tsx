import { redirect } from "next/navigation";

import { getAuthenticatedSession } from "@/features/customer/account-session";

import { OrdersTable } from "@/features/orders/components/OrdersTable";
import { OrdersPagination } from "@/features/orders/components/OrdersPagination";
import { getCustomerOrders } from "@/features/orders/orders.service";

type OrdersPageProps = {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    after?: string;
    before?: string;
  }>;
};

export default async function OrdersPage({
  params,
  searchParams,
}: OrdersPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);

  const session = await getAuthenticatedSession();

  if (!session) {
    redirect(`/${locale}/account/login`);
  }

  const orders = await getCustomerOrders({
    after: query.after,
    before: query.before,
  });

  return (
    <div className="min-h-full">
      <div className="px-6 py-6 lg:px-10">
        <h1 className="font-serif text-2xl font-light text-navy-900">Orders</h1>

        <p className="mt-1 text-sm text-ink-muted">
          View your order history and track your purchases.
        </p>
      </div>

      <OrdersTable orders={orders.orders} locale={locale} />

      <OrdersPagination
        locale={locale}
        hasNextPage={orders.pageInfo.hasNextPage}
        hasPreviousPage={orders.pageInfo.hasPreviousPage}
        startCursor={orders.pageInfo.startCursor}
        endCursor={orders.pageInfo.endCursor}
      />
    </div>
  );
}
