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
import toast from "react-hot-toast";

type PrepareCheckoutResult = {
  ok: boolean;
  cart: Cart | null;
  checkoutUrl: string | null;
  message: string | null;
};

type CartContextValue = {
  cart: Cart | null;
  isLoading: boolean;
  isUpdating: boolean;
  addItem: (input: AddCartItemInput) => Promise<Cart | null>;
  updateLine: (input: UpdateCartLineInput) => Promise<Cart | null>;
  updateLines: (inputs: UpdateCartLinesInput[]) => Promise<Cart | null>;
  removeLine: (lineIds: string | string[]) => Promise<Cart | null>;
  prepareCheckout: () => Promise<PrepareCheckoutResult>;
  refresh: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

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
  const [cart, setCart] = useState<Cart | null>(initialCart);

  const [isLoading, setIsLoading] = useState(false);

  const [isUpdating, setIsUpdating] = useState(false);

  const { market } = useMarket();

  const refresh = useCallback(async () => {
    setIsLoading(true);

    try {
      const next = await restoreCartAction();
      setCart(next);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [market.countryCode, isAuthenticated, refresh]);

  const addItem = useCallback(async (input: AddCartItemInput) => {
    setIsUpdating(true);

    try {
      const next = await addCartItemAction(input);

      setCart(next);

      if (next?.warnings?.length) {
        toast.error(next.warnings.map((warning) => warning.message).join(" "));
      }

      return next;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to add item.",
      );
      throw error;
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const updateLine = useCallback(
    async (input: UpdateCartLineInput) => {
      setIsUpdating(true);
  
      try {
        const next = await updateCartLineAction(input);
  
        setCart(next);
  
        if (next?.warnings?.length) {
          toast.error(
            next.warnings
              .map((warning) => warning.message)
              .join(" "),
          );
        }
  
        return next;
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to update item.",
        );
  
        throw error;
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const updateLines = useCallback(
    async (inputs: UpdateCartLinesInput[]) => {
      if (!inputs.length) {
        return null;
      }
  
      setIsUpdating(true);
  
      try {
        const next = await updateCartLinesAction(inputs);
  
        setCart(next);
  
        if (next?.warnings?.length) {
          toast.error(
            next.warnings
              .map((warning) => warning.message)
              .join(" "),
          );
        }
  
        return next;
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to update items.",
        );
  
        throw error;
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const removeLine = useCallback(async (lineIds: string | string[]) => {
    setIsUpdating(true);

    try {
      const next = await removeCartLineAction(lineIds);

      setCart(next);

      if (next?.warnings?.length) {
        toast.error(next.warnings.map((warning) => warning.message).join(" "));
      }
      return next;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to remove item.",
      );
      throw error;
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const prepareCheckout = useCallback(async () => {
    setIsUpdating(true);

    try {
      const result = await prepareCheckoutAction();

      setCart(result.cart);

      if (result.cart?.warnings?.length) {
        toast.error(result.cart.warnings.map((warning) => warning.message).join(" "));
      }

      if (!result.ok && result.message) {
        toast.error(result.message);
      }

      return result;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to prepare checkout.",
      );
      throw error;
    } finally {
      setIsUpdating(false);
    }
  }, []);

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
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
