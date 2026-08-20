"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  getStoredWishlist,
  setStoredWishlist,
} from "../wishlist.storage";

import {
  mergeWishlists,
} from "../wishlist.merge";

import type {
  WishlistItem,
} from "../wishlist.types";

type WishlistContextValue = {
  items: WishlistItem[];
  count: number;
  isHydrated: boolean;
  isSaving: boolean;
  contains: (
    variantId: string,
  ) => boolean;
  add: (
    variantId: string,
  ) => void;
  remove: (
    variantId: string,
  ) => void;
  toggle: (
    variantId: string,
  ) => void;
};

const WishlistContext =
  createContext<WishlistContextValue | null>(
    null,
  );

type WishlistProviderProps = {
  children: ReactNode;
  isAuthenticated: boolean;
};

export function WishlistProvider({
  children,
  isAuthenticated,
}: WishlistProviderProps) {
  const [items, setItems] =
    useState<WishlistItem[]>([]);

  const [isHydrated, setIsHydrated] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  /*
   * Prevents the same authenticated session
   * from being hydrated repeatedly.
   */
  const hasSyncedCustomer =
    useRef(false);

  const saveTimer =
    useRef<ReturnType<
      typeof setTimeout
    > | null>(null);

  const saveVersion =
    useRef(0);

  /*
   * ---------------------------------------------------------------
   * Initial localStorage hydration
   * ---------------------------------------------------------------
   */
  useEffect(() => {
    const stored =
      getStoredWishlist();

    setItems(stored);
    setIsHydrated(true);
  }, []);

  /*
   * ---------------------------------------------------------------
   * Keep localStorage synchronized
   * ---------------------------------------------------------------
   */
  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    setStoredWishlist(items);
  }, [
    items,
    isHydrated,
  ]);

  /*
   * ---------------------------------------------------------------
   * Save wishlist to Shopify customer metafield
   * ---------------------------------------------------------------
   */
  const saveToCustomer =
    useCallback(
      async (
        nextItems: WishlistItem[],
      ) => {
        if (!isAuthenticated) {
          return;
        }

        const version =
          ++saveVersion.current;

        setIsSaving(true);

        try {
          const response =
            await fetch(
              "/api/customer/wishlist",
              {
                method: "PUT",
                headers: {
                  "Content-Type":
                    "application/json",
                  Accept:
                    "application/json",
                },
                credentials:
                  "include",
                body: JSON.stringify({
                  items: nextItems,
                }),
              },
            );

          const data =
            await response.json();

          if (
            !response.ok ||
            !data.success
          ) {
            throw new Error(
              data.error ??
                "Failed to save wishlist.",
            );
          }
        } catch (error) {
          console.error(
            "[Wishlist] Save failed:",
            error,
          );
        } finally {
          if (
            version ===
            saveVersion.current
          ) {
            setIsSaving(false);
          }
        }
      },
      [isAuthenticated],
    );

  /*
   * ---------------------------------------------------------------
   * Debounced customer save
   * ---------------------------------------------------------------
   */
  const scheduleSave =
    useCallback(
      (
        nextItems: WishlistItem[],
      ) => {
        if (!isAuthenticated) {
          return;
        }

        if (saveTimer.current) {
          clearTimeout(
            saveTimer.current,
          );
        }

        saveTimer.current =
          setTimeout(() => {
            void saveToCustomer(
              nextItems,
            );
          }, 300);
      },
      [
        isAuthenticated,
        saveToCustomer,
      ],
    );

  /*
   * ---------------------------------------------------------------
   * Authenticate + merge local wishlist with Shopify wishlist
   *
   * IMPORTANT:
   * Do NOT use previousAuthentication.current
   * as the gate.
   *
   * The provider can be mounted with isAuthenticated=true
   * from the beginning.
   * ---------------------------------------------------------------
   */
  useEffect(() => {
    if (
      !isHydrated ||
      !isAuthenticated ||
      hasSyncedCustomer.current
    ) {
      return;
    }

    hasSyncedCustomer.current =
      true;

    let cancelled = false;

    async function syncCustomerWishlist() {
      try {
        const response =
          await fetch(
            "/api/customer/wishlist",
            {
              method: "GET",
              headers: {
                Accept:
                  "application/json",
              },
              credentials:
                "include",
              cache: "no-store",
            },
          );

        if (response.status === 401) {
          /*
           * Authentication may still be
           * settling. Allow another attempt.
           */
          hasSyncedCustomer.current =
            false;

          return;
        }

        const data =
          await response.json();

        if (
          !response.ok ||
          !data.success ||
          !Array.isArray(
            data.items,
          )
        ) {
          throw new Error(
            data.error ??
              "Failed to load wishlist.",
          );
        }

        if (cancelled) {
          return;
        }

        const remoteItems =
          data.items as WishlistItem[];

        const localItems =
          getStoredWishlist();

        /*
         * Shopify + guest wishlist
         *
         * Example:
         *
         * local  = A B C
         * remote = B C D
         *
         * result = A B C D
         */
        const merged =
          mergeWishlists(
            localItems,
            remoteItems,
          );

        setItems(merged);

        setStoredWishlist(
          merged,
        );

        /*
         * Only write back when the
         * merged wishlist differs
         * from Shopify.
         */
        const remoteIds =
          remoteItems.map(
            (item) =>
              item.variantId,
          );

        const mergedIds =
          merged.map(
            (item) =>
              item.variantId,
          );

        const needsSave =
          remoteIds.length !==
            mergedIds.length ||
          remoteIds.some(
            (id, index) =>
              id !==
              mergedIds[index],
          );

        if (needsSave) {
          await saveToCustomer(
            merged,
          );
        }
      } catch (error) {
        console.error(
          "[Wishlist] Customer sync failed:",
          error,
        );

        /*
         * Allow a future authenticated
         * render/session transition
         * to try again.
         */
        hasSyncedCustomer.current =
          false;
      }
    }

    void syncCustomerWishlist();

    return () => {
      cancelled = true;
    };
  }, [
    isAuthenticated,
    isHydrated,
    saveToCustomer,
  ]);

  /*
   * ---------------------------------------------------------------
   * Reset customer sync when logged out.
   * ---------------------------------------------------------------
   */
  useEffect(() => {
    if (!isAuthenticated) {
      hasSyncedCustomer.current =
        false;
    }
  }, [
    isAuthenticated,
  ]);

  /*
   * ---------------------------------------------------------------
   * Add
   * ---------------------------------------------------------------
   */
  const add = useCallback(
    (variantId: string) => {
      if (!variantId) {
        return;
      }

      setItems((current) => {
        if (
          current.some(
            (item) =>
              item.variantId ===
              variantId,
          )
        ) {
          return current;
        }

        const next: WishlistItem[] =
          [
            ...current,
            {
              type: "variant",
              variantId,
            },
          ];

        /*
         * UI/localStorage update
         * happens immediately.
         */
        scheduleSave(next);

        return next;
      });
    },
    [scheduleSave],
  );

  /*
   * ---------------------------------------------------------------
   * Remove
   * ---------------------------------------------------------------
   */
  const remove = useCallback(
    (variantId: string) => {
      setItems((current) => {
        const next =
          current.filter(
            (item) =>
              item.variantId !==
              variantId,
          );

        if (
          next.length ===
          current.length
        ) {
          return current;
        }

        scheduleSave(next);

        return next;
      });
    },
    [scheduleSave],
  );

  /*
   * ---------------------------------------------------------------
   * Contains
   * ---------------------------------------------------------------
   */
  const contains =
    useCallback(
      (variantId: string) =>
        items.some(
          (item) =>
            item.variantId ===
            variantId,
        ),
      [items],
    );

  /*
   * ---------------------------------------------------------------
   * Toggle
   * ---------------------------------------------------------------
   */
  const toggle =
    useCallback(
      (variantId: string) => {
        if (
          contains(variantId)
        ) {
          remove(variantId);
        } else {
          add(variantId);
        }
      },
      [
        add,
        contains,
        remove,
      ],
    );

  /*
   * ---------------------------------------------------------------
   * Cleanup
   * ---------------------------------------------------------------
   */
  useEffect(() => {
    return () => {
      if (saveTimer.current) {
        clearTimeout(
          saveTimer.current,
        );
      }
    };
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        items,
        count: items.length,
        isHydrated,
        isSaving,
        contains,
        add,
        remove,
        toggle,
      }}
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
      "useWishlist must be used inside WishlistProvider",
    );
  }

  return context;
}