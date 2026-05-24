// app/components/cart/CartEmpty.tsx

import {Link} from 'react-router';

export function CartEmpty() {
  return (
    <div className="text-center py-20">
      <h2
        className="font-serif text-navy-900 font-light mb-4"
        style={{
          fontSize:
            '2rem',
        }}
      >
        Your cart is empty.
      </h2>

      <p
        className="text-ink-soft mb-8"
      >
        Begin with a piece
        worth giving.
      </p>

      <Link
        to="/collections/all"
        className="inline-flex items-center px-6 py-3 bg-navy-900 text-ivory rounded-xl"
      >
        Continue Shopping
      </Link>
    </div>
  );
}