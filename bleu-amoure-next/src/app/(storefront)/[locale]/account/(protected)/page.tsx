import { redirect } from "next/navigation";

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
 
  redirect(`/${(await params).locale}/account/profile`);
}
