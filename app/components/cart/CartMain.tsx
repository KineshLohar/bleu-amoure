// app/components/cart/CartMain.tsx

  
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
import { useCart } from './CartContext';
  
  export type CartLayout =
    | 'page'
    | 'aside';
  
  interface CartMainProps {
    // cart: CartApiQueryFragment | null;
    layout: CartLayout;
  }
  
  export function CartMain({
    layout,
  }: CartMainProps) {

    const {cart} = useCart();

    console.log("CARTTTTT", cart);
    
    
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