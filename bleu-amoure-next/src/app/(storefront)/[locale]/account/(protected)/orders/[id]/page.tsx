import { notFound } from "next/navigation";

import { OrderDetails } from "@/features/orders/components/OrderDetails";
import { getCustomerOrder } from "@/features/orders/orders.service";
import { CustomerAccountApiError } from "@/lib/shopify/customer-account-client";

type OrderPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function OrderPage({
  params,
}: OrderPageProps) {
  const { id } = await params;

  const orderId = decodeURIComponent(id);

  if (!orderId.startsWith("gid://shopify/Order/")) {
    notFound();
  }

  try {
    const order = await getCustomerOrder(orderId);

    if (!order) {
      notFound();
    }

    return <OrderDetails order={order} />;
  } catch (error) {

    console.log("Error", JSON.stringify(error));
    
    if (
      error instanceof CustomerAccountApiError &&
      error.status === 400
    ) {
      notFound();
    }

    throw error;
  }
}