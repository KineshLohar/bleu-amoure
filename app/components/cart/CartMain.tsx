// app/components/cart/CartMain.tsx

import {
    useOptimisticCart,
    type CartReturn,
  } from '@shopify/hydrogen';
  
  import type {
    CartApiQueryFragment,
  } from 'storefrontapi.generated';
  
  import {
    CartRenderer,
  } from './CartRenderer';
  
  import {
    CartSummary,
  } from './CartSummary';
  
  import {
    CartEmpty,
  } from './CartEmpty';
  
  export type CartLayout =
    | 'page'
    | 'aside';
  
  interface CartMainProps {
    cart:
      CartReturn | null;
  
    layout:
      CartLayout;
  }
  
  export function CartMain({
    cart:
      originalCart,
    layout,
  }: CartMainProps) {

    
    const cart =
    useOptimisticCart(
      originalCart,
    );
    
    console.log("CART", originalCart, cart);
    const hasItems =
      (cart?.totalQuantity ??
        0) > 0;
  
    return (
      <section
        className="space-y-8"
        aria-label={
          layout ===
          'page'
            ? 'Cart page'
            : 'Cart drawer'
        }
      >
        {!hasItems && (
          <CartEmpty />
        )}
  
        {hasItems && (
          <>
            <CartRenderer
              cart={cart}
              layout={
                layout
              }
            />
  
            <CartSummary
              cart={cart}
              layout={
                layout
              }
            />
          </>
        )}
      </section>
    );
  }