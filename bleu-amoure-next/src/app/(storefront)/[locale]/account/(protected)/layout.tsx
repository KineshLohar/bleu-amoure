import { redirect } from "next/navigation";

import { AccountShell } from "@/features/customer/components/AccountShell";
import { getCustomerProfileSafe } from "@/features/customer/customer-account.service";

export default async function AccountLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const customer = await getCustomerProfileSafe();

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
