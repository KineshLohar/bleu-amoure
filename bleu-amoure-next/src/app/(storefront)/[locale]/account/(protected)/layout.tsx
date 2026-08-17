import { redirect } from "next/navigation";

import { getCustomerProfile } from "@/features/customer/customer-account.service";
import { AccountShell } from "@/features/customer/components/AccountShell";

export default async function AccountLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const [customer, { locale }] = await Promise.all([
    getCustomerProfile(),
    params,
  ]);

  if (!customer) {
    redirect(`/${locale}/account/login`);
  }

  return (
    <AccountShell
      customer={{
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.emailAddress?.emailAddress ?? "",
      }}
      locale={locale}
    >
      {children}
    </AccountShell>
  );
}
