import { type ReactNode } from "react";

import { StorefrontChrome } from "@/components/layout/StorefrontChrome";
import { getMarket } from "@/features/markets/market-cookie.server";
import { MarketProvider } from "@/features/providers/MarketProvider";
import { getCustomerSessionState } from "@/features/customer/account-session";
import { WishlistProvider } from "@/features/wishlist/components/WishlistProvider";

export default async function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  const market = await getMarket();
  // Replace these in the cart/customer modules later.
  const { authenticated: isAuthenticated } = await getCustomerSessionState();

  const cartQuantity = 0;

  return (
    <MarketProvider market={market}>
      <WishlistProvider isAuthenticated={isAuthenticated}>
        <StorefrontChrome
          isAuthenticated={isAuthenticated}
          cartQuantity={cartQuantity}
          cartContent={
            <div className="p-6 text-sm text-ink-muted">
              Your cart is empty.
            </div>
          }
        >
          {children}
        </StorefrontChrome>
      </WishlistProvider>
    </MarketProvider>
  );
}
