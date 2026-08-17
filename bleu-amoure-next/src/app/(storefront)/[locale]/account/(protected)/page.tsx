import { getCurrentCustomer } from "@/features/customer/customer-account.service";
import { redirect } from "next/navigation";

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [customer, { locale }] = await Promise.all([
    getCurrentCustomer(),
    params,
  ]);

  if (!customer) {
    redirect(`/${locale}/account/login`);
  }
  
  redirect(`/${(await params).locale}/account/profile`);
}
