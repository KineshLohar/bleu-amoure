import { redirect } from "next/navigation";

import {
  getCurrentCustomer,
} from "@/features/customer/customer-account.service";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const customer =
    await getCurrentCustomer();

  if (!customer) {
    redirect("/account/login");
  }

  return (
    <div className="min-h-screen bg-ivory">
      {children}
    </div>
  );
}