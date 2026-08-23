"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  addCartItemAction,
  prepareCheckoutAction,
  removeCartLineAction,
  restoreCartAction,
  updateCartLineAction,
  updateCartLinesAction,
} from "../cart.actions";

import type {
  AddCartItemInput,
  Cart,
  UpdateCartLineInput,
  UpdateCartLinesInput,
} from "../cart.types";

import { useMarket } from "@/features/providers/MarketProvider";

type PrepareCheckoutResult = {
  ok: boolean;
  cart: Cart | null;
  checkoutUrl: string | null;
  message: string | null;
  warnings: Cart["warnings"];
};

type CartContextValue = {
  cart: Cart | null;
  isLoading: boolean;
  isUpdating: boolean;
  addItem: (
    input: AddCartItemInput,
  ) => Promise<void>;
  updateLine: (
    input: UpdateCartLineInput,
  ) => Promise<void>;
  updateLines: (
    inputs: UpdateCartLinesInput[],
  ) => Promise<void>;
  removeLine: (
    lineIds: string | string[],
  ) => Promise<void>;
  prepareCheckout: () => Promise<PrepareCheckoutResult>;
  refresh: () => Promise<void>;
};

const CartContext =
  createContext<CartContextValue | null>(
    null,
  );

type CartProviderProps = {
  children: ReactNode;
  initialCart: Cart | null;
  isAuthenticated: boolean;
};

export function CartProvider({
  children,
  initialCart,
  isAuthenticated,
}: CartProviderProps) {
  const [cart, setCart] =
    useState<Cart | null>(
      initialCart,
    );

  const [isLoading, setIsLoading] =
    useState(false);

  const [isUpdating, setIsUpdating] =
    useState(false);

  const { market } = useMarket();

  const refresh = useCallback(
    async () => {
      setIsLoading(true);

      try {
        const next =
          await restoreCartAction();

        setCart(next);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    void refresh();
  }, [
    market.countryCode,
    isAuthenticated,
    refresh,
  ]);

  const addItem = useCallback(
    async (
      input: AddCartItemInput,
    ) => {
      setIsUpdating(true);

      try {
        const next =
          await addCartItemAction(input);

        setCart(next);
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const updateLine = useCallback(
    async (
      input: UpdateCartLineInput,
    ) => {
      setIsUpdating(true);

      try {
        const next =
          await updateCartLineAction(
            input,
          );

        setCart(next);
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const updateLines = useCallback(
    async (
      inputs: UpdateCartLinesInput[],
    ) => {
      if (!inputs.length) {
        return;
      }

      setIsUpdating(true);

      try {
        const next =
          await updateCartLinesAction(
            inputs,
          );

        setCart(next);
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const removeLine = useCallback(
    async (
      lineIds: string | string[],
    ) => {
      setIsUpdating(true);

      try {
        const next =
          await removeCartLineAction(
            lineIds,
          );

        setCart(next);
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const prepareCheckout =
    useCallback(
      async () => {
        setIsUpdating(true);

        try {
          const result =
            await prepareCheckoutAction();

          setCart(result.cart);

          return result;
        } finally {
          setIsUpdating(false);
        }
      },
      [],
    );

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        isUpdating,
        addItem,
        updateLine,
        updateLines,
        removeLine,
        prepareCheckout,
        refresh,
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
      "useCart must be used inside CartProvider",
    );
  }

  return context;
}