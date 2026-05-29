import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
  } from 'react';
import { getWishlist, isInWishlist, toggleWishlist } from '~/lib/wishlist/wishlist.storage';
  
  import type {
    WishlistItem,
  } from '~/lib/wishlist/wishlist.types';
  
  
  interface WishlistContextValue {
  
    items:
      WishlistItem[];
  
    toggle: (
      item:
        WishlistItem,
    ) => void;
  
    contains: (
      item:
        WishlistItem,
    ) => boolean;
  }
  
  const WishlistContext =
    createContext<
      WishlistContextValue | undefined
    >(undefined);
  
  export function WishlistProvider({
    children,
  }: {
    children:
      React.ReactNode;
  }) {
  
    const [
      items,
      setItems,
    ] = useState<
      WishlistItem[]
    >([]);
  
    useEffect(() => {
  
      setItems(
        getWishlist(),
      );
  
    }, []);
  
    const toggle =
      useCallback(
        (
          item:
            WishlistItem,
        ) => {
  
          const updated =
            toggleWishlist(
              item,
            );
  
          setItems(
            updated,
          );
  
        },
        [],
      );
  
    const contains =
      useCallback(
        (
          item:
            WishlistItem,
        ) =>
          isInWishlist(
            item,
          ),
        [],
      );
  
    const value =
      useMemo(
        () => ({
          items,
          toggle,
          contains,
        }),
        [
          items,
          toggle,
          contains,
        ],
      );
  
    return (
      <WishlistContext.Provider
        value={value}
      >
        {children}
      </WishlistContext.Provider>
    );
  }
  
  export function useWishlist() {
  
    const context =
      useContext(
        WishlistContext,
      );
  
    if (!context) {
      throw new Error(
        'useWishlist must be used inside WishlistProvider',
      );
    }
  
    return context;
  }