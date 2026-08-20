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
  wishlistItemKey,
} from "../wishlist.merge";

import type {
  WishlistItem,
} from "../wishlist.types";

type WishlistContextValue = {
  items: WishlistItem[];
  count: number;
  isHydrated: boolean;
  isSaving: boolean;
  contains: (variantId: string) => boolean;
  add: (variantId: string) => void;
  remove: (variantId: string) => void;
  toggle: (variantId: string) => void;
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

  const previousAuthentication =
    useRef(isAuthenticated);

  const saveTimer =
    useRef<ReturnType<typeof setTimeout> | null>(
      null,
    );

  const saveVersion =
    useRef(0);

  useEffect(() => {
    const stored = getStoredWishlist();

    setItems(stored);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    setStoredWishlist(items);
  }, [items, isHydrated]);

  const saveToCustomer = useCallback(
    async (nextItems: WishlistItem[]) => {
      if (!isAuthenticated) {
        return;
      }

      const version = ++saveVersion.current;

      setIsSaving(true);

      try {
        const response = await fetch(
          "/api/customer/wishlist",
          {
            method: "PUT",
            headers: {
              "Content-Type":
                "application/json",
              Accept: "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
              items: nextItems,
            }),
          },
        );

        const data = await response.json();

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
          version === saveVersion.current
        ) {
          setIsSaving(false);
        }
      }
    },
    [isAuthenticated],
  );

  const scheduleSave =
    useCallback(
      (nextItems: WishlistItem[]) => {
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
          }, 500);
      },
      [isAuthenticated, saveToCustomer],
    );

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (
      !isAuthenticated ||
      previousAuthentication.current
    ) {
      previousAuthentication.current =
        isAuthenticated;

      return;
    }

    previousAuthentication.current =
      isAuthenticated;

    let cancelled = false;

    async function syncWishlist() {
      try {
        const response = await fetch(
          "/api/customer/wishlist",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            credentials: "include",
            cache: "no-store",
          },
        );

        if (response.status === 401) {
          return;
        }

        const data = await response.json();

        if (
          !response.ok ||
          !data.success ||
          !Array.isArray(data.items)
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

        const merged =
          mergeWishlists(
            localItems,
            remoteItems,
          );

        setItems(merged);

        if (
          merged.length !==
            remoteItems.length ||
          merged.some(
            (item, index) =>
              wishlistItemKey(item) !==
              wishlistItemKey(
                remoteItems[index],
              ),
          )
        ) {
          await saveToCustomer(
            merged,
          );
        }
      } catch (error) {
        console.error(
          "[Wishlist] Sync failed:",
          error,
        );
      }
    }

    void syncWishlist();

    return () => {
      cancelled = true;
    };
  }, [
    isAuthenticated,
    isHydrated,
    saveToCustomer,
  ]);

  const contains = useCallback(
    (variantId: string) => {
      return items.some(
        (item) =>
          item.type === "variant" &&
          item.variantId === variantId,
      );
    },
    [items],
  );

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

        const next = [
          ...current,
          {
            type: "variant" as const,
            variantId,
          },
        ];

        scheduleSave(next);

        return next;
      });
    },
    [scheduleSave],
  );

  const remove = useCallback(
    (variantId: string) => {
      setItems((current) => {
        const next = current.filter(
          (item) =>
            item.variantId !==
            variantId,
        );

        if (next.length === current.length) {
          return current;
        }

        scheduleSave(next);

        return next;
      });
    },
    [scheduleSave],
  );

  const toggle = useCallback(
    (variantId: string) => {
      if (contains(variantId)) {
        remove(variantId);
      } else {
        add(variantId);
      }
    },
    [add, contains, remove],
  );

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
    useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider",
    );
  }

  return context;
}