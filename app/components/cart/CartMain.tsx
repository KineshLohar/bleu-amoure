// app/components/cart/CartMainReference.tsx



import {
  CartRenderer,
} from './CartRenderer';

import {
  CartSummary,
} from './CartSummary';

import { useCart } from './CartContext';
import {
  CartEmpty,
} from './CartEmpty';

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

  const { cart } = useCart();

  console.log("CARTTTTT", cart);


  const hasItems =
    (cart?.totalQuantity ??
      0) > 0;

  if (!hasItems) {
    return (
      <CartEmpty
      />
    );
  }

  if (
    layout === 'aside'
  ) {
    return (
      <section className="space-y-8">
        <CartRenderer
          cart={cart}
          layout="aside"
        />

        <CartSummary
          cart={cart}
          layout="aside"
        />
      </section>
    );
  }
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
      <div>
        <CartRenderer
          cart={cart}
          layout="page"
        />
      </div>

      <div className="sticky top-8 h-fit">
        <CartSummary
          cart={cart}
          layout="page"
        />
      </div>
    </section>
    )
}