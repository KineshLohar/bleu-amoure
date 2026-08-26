import { type ReactNode } from "react";

import { StorefrontChrome } from "@/components/layout/StorefrontChrome";
import { getInitialCart } from "@/features/cart/cart.service";
import { CartProvider } from "@/features/cart/components/CartProvider";
import { getCustomerSessionState } from "@/features/customer/account-session";
import { getMarket } from "@/features/markets/market-cookie.server";
import { MarketProvider } from "@/features/providers/MarketProvider";
import { WishlistProvider } from "@/features/wishlist/components/WishlistProvider";
import { Toaster } from "react-hot-toast";

export default async function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  const market = await getMarket();
  // Replace these in the cart/customer modules later.
  const { authenticated: isAuthenticated } = await getCustomerSessionState();

  const initialCart = await getInitialCart();

  return (
    <MarketProvider market={market}>
      <WishlistProvider isAuthenticated={isAuthenticated}>
        <CartProvider
          initialCart={initialCart}
          isAuthenticated={isAuthenticated}
        >
          <StorefrontChrome isAuthenticated={isAuthenticated} market={market}>
            {children}
            <Toaster />
          </StorefrontChrome>
        </CartProvider>
      </WishlistProvider>
    </MarketProvider>
  );
}
