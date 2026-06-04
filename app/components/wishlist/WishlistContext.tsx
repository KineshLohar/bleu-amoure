import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { saveWishlist, syncWishlist } from '~/lib/wishlist/wishlist-sync.client';
import { getWishlist, isInWishlist, toggleWishlist, WISHLIST_STORAGE_KEY } from '~/lib/wishlist/wishlist.storage';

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
  isLoggedIn
}: {
  children: React.ReactNode;
  isLoggedIn: boolean
}) {

  console.log("IsLoGGEDIN", isLoggedIn);
  
  const [hasSynced, setHasSynced] = useState(false);
  const [items, setItems] = useState<WishlistItem[]>([]);

  useEffect(() => {
    setItems(
      getWishlist(),
    );
  }, []);

  useEffect(() => {

    if (
      !isLoggedIn ||
      hasSynced
    ) {
      return;
    }

    const localWishlist =
      getWishlist();

    syncWishlist(
      localWishlist,
    )
      .then(
        ({
          items,
        }) => {

          localStorage.setItem(
            WISHLIST_STORAGE_KEY,
            JSON.stringify(
              items,
            ),
          );

          setItems(
            items,
          );

          setHasSynced(
            true,
          );
        },
      )
      .catch(
        console.error,
      );

  }, [
    isLoggedIn,
    hasSynced,
  ]);

  const toggle =
  useCallback(
    async (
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

      if (
        isLoggedIn
      ) {
        try {
          await saveWishlist(
            updated,
          );
        } catch (
          error
        ) {
          console.error(
            error,
          );
        }
      }
    },
    [
      isLoggedIn,
    ],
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