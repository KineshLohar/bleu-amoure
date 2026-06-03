import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import type {
  CartApiQueryFragment,
} from 'storefrontapi.generated';

interface CartContextValue {
  cart: CartApiQueryFragment | null;

  setCart: React.Dispatch<
    React.SetStateAction<
      CartApiQueryFragment | null
    >
  >;
}

const CartContext =
  createContext<
    CartContextValue | undefined
  >(undefined);

export function CartProvider({
  initialCart,
  children,
}: {
  initialCart:
  CartApiQueryFragment | null;

  children:
  React.ReactNode;
}) {
  const [cart, setCart] =
    useState(() => initialCart);

  useEffect(() => {
    if (
      initialCart?.id !== cart?.id ||
      initialCart?.updatedAt !== cart?.updatedAt
    ) {
      setCart(initialCart);
    }
  }, [
    initialCart,
    cart?.id,
    cart?.updatedAt,
  ]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      'useCart must be used inside CartProvider',
    );
  }

  return context;
}