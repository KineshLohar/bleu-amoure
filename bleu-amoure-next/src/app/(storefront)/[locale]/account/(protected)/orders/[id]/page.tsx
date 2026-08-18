import { notFound } from "next/navigation";

import { OrderDetails } from "@/features/orders/components/OrderDetails";
import { getCustomerOrder } from "@/features/orders/orders.service";

type OrderPageProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};


export default async function OrderPage({
  params,
}: OrderPageProps) {
  const { id } = await params;

  const order = await getCustomerOrder(
    decodeURIComponent(id),
  );

  if (!order) {
    notFound();
  }

  return (
    <OrderDetails
      order={order}
    />
  );
}