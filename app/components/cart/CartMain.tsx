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
import type { CheckoutValidationResult } from '~/lib/checkout/checkout.types';

export type CartLayout =
  | 'page'
  | 'aside';

interface CartMainProps {
  // cart: CartApiQueryFragment | null;
  layout: CartLayout;
  validation?: CheckoutValidationResult | null;
}

export function CartMain({
  layout,
  validation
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
          validation={validation}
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
          validation={validation}
        />
      </div>
    </section>
    )
}