import { type ReactNode } from "react";

import { Footer } from "@/components/layout/SiteFooter";
import { StorefrontChrome } from "@/components/layout/StorefrontChrome";

export default async function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Replace these in the cart/customer modules later.
  const isAuthenticated = false;
  const cartQuantity = 0;

  return (
    <StorefrontChrome
      isAuthenticated={isAuthenticated}
      cartQuantity={cartQuantity}
      cartContent={
        <div className="p-6 text-sm text-ink-muted">Your cart is empty.</div>
      }
    >
      {children}
      <Footer />
    </StorefrontChrome>
  );
}
