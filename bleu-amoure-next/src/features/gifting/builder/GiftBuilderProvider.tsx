"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  GiftBuilderContextValue,
  GiftBuilderDraft,
  GiftBuilderProduct,
  GiftBuilderStep,
  GiftPackaging,
} from "./builder.types";

import {
  getGiftBuilderPackagingAction,
  searchGiftBuilderProducts,
} from "./builder.actions";

const STORAGE_KEY = "bleu-amoure-gift-builder-v1";

const OCCASIONS = [
  {
    id: "birthday",
    label: "Birthday",
  },
  {
    id: "anniversary",
    label: "Anniversary",
  },
  {
    id: "wedding",
    label: "Wedding",
  },
  {
    id: "thank-you",
    label: "Thank You",
  },
  {
    id: "just-because",
    label: "Just Because",
  },
] as const;

const DEFAULT_STATE: GiftBuilderDraft = {
  step: 1,
  occasionId: null,
  selectedVariantIds: [],
  packagingVariantId: null,
  recipientName: "",
  senderName: "",
  message: "",
};

const GiftBuilderContext = createContext<GiftBuilderContextValue | null>(null);

function loadInitialState(): GiftBuilderDraft {
  if (typeof window === "undefined") {
    return DEFAULT_STATE;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return DEFAULT_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<GiftBuilderDraft>;

    return {
      ...DEFAULT_STATE,
      ...parsed,
      step:
        parsed.step && parsed.step >= 1 && parsed.step <= 5 ? parsed.step : 1,
      selectedVariantIds: Array.isArray(parsed.selectedVariantIds)
        ? parsed.selectedVariantIds.filter(
            (value): value is string => typeof value === "string",
          )
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function GiftBuilderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<GiftBuilderDraft>(DEFAULT_STATE);

  const [hydrated, setHydrated] = useState(false);

  const [products, setProducts] = useState<GiftBuilderProduct[]>([]);

  const [productSearch, setProductSearch] = useState("");

  const [productLoading, setProductLoading] = useState(false);

  const [productError, setProductError] = useState<string | null>(null);

  const [packaging, setPackagingOptions] = useState<GiftPackaging[]>([]);

  const [packagingLoading, setPackagingLoading] = useState(false);

  const [packagingError, setPackagingError] = useState<string | null>(null);

  useEffect(() => {
    const initial = loadInitialState();

    setState(initial);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const loadProducts = useCallback(async (search: string) => {
    setProductLoading(true);
    setProductError(null);

    try {
      const result = await searchGiftBuilderProducts(search);

      setProducts(result);
    } catch (error) {
      setProductError(
        error instanceof Error ? error.message : "Unable to load products.",
      );
    } finally {
      setProductLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || state.step !== 2) {
      return;
    }

    const timer = window.setTimeout(() => {
      void loadProducts(productSearch);
    }, 300);

    return () => {
      window.clearTimeout(timer);
    };
  }, [hydrated, state.step, productSearch, loadProducts]);

  useEffect(() => {
    if (!hydrated || state.step !== 3 || packaging.length) {
      return;
    }

    let cancelled = false;

    async function loadPackaging() {
      setPackagingLoading(true);
      setPackagingError(null);

      try {
        const result = await getGiftBuilderPackagingAction();

        if (!cancelled) {
          setPackagingOptions(result);
        }
      } catch (error) {
        if (!cancelled) {
          setPackagingError(
            error instanceof Error
              ? error.message
              : "Unable to load packaging.",
          );
        }
      } finally {
        if (!cancelled) {
          setPackagingLoading(false);
        }
      }
    }

    void loadPackaging();

    return () => {
      cancelled = true;
    };
  }, [hydrated, state.step, packaging.length]);

  const setStep = useCallback((step: GiftBuilderStep) => {
    setState((current) => ({
      ...current,
      step,
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState((current) => ({
      ...current,
      step: Math.min(5, current.step + 1) as GiftBuilderStep,
    }));
  }, []);

  const previousStep = useCallback(() => {
    setState((current) => ({
      ...current,
      step: Math.max(1, current.step - 1) as GiftBuilderStep,
    }));
  }, []);

  const setOccasion = useCallback((occasionId: string) => {
    const valid = OCCASIONS.some((occasion) => occasion.id === occasionId);

    if (!valid) {
      return;
    }

    setState((current) => ({
      ...current,
      occasionId,
    }));
  }, []);

  const toggleVariant = useCallback((variantId: string) => {
    setState((current) => {
      const exists = current.selectedVariantIds.includes(variantId);

      return {
        ...current,
        selectedVariantIds: exists
          ? current.selectedVariantIds.filter((id) => id !== variantId)
          : [...current.selectedVariantIds, variantId],
      };
    });
  }, []);

  const isVariantSelected = useCallback(
    (variantId: string) => state.selectedVariantIds.includes(variantId),
    [state.selectedVariantIds],
  );

  const setPackaging = useCallback((variantId: string) => {
    setState((current) => ({
      ...current,
      packagingVariantId: variantId,
    }));
  }, []);

  const setRecipientName = useCallback((value: string) => {
    setState((current) => ({
      ...current,
      recipientName: value.slice(0, 80),
    }));
  }, []);

  const setSenderName = useCallback((value: string) => {
    setState((current) => ({
      ...current,
      senderName: value.slice(0, 80),
    }));
  }, []);

  const setMessage = useCallback((value: string) => {
    setState((current) => ({
      ...current,
      message: value.slice(0, 500),
    }));
  }, []);

  const resetBuilder = useCallback(() => {
    setState(DEFAULT_STATE);
    setProductSearch("");
    setProducts([]);
    setPackagingOptions([]);
    setProductError(null);
    setPackagingError(null);

    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const value = useMemo<GiftBuilderContextValue>(
    () => ({
      state,
      products,
      productLoading,
      productError,
      productSearch,
      setProductSearch,

      packaging,
      packagingLoading,
      packagingError,

      setStep,
      nextStep,
      previousStep,

      setOccasion,

      toggleVariant,
      isVariantSelected,

      setPackaging,

      setRecipientName,
      setSenderName,
      setMessage,

      resetBuilder,
    }),
    [
      state,
      products,
      productLoading,
      productError,
      productSearch,
      packaging,
      packagingLoading,
      packagingError,
      setStep,
      nextStep,
      previousStep,
      setOccasion,
      toggleVariant,
      isVariantSelected,
      setPackaging,
      setRecipientName,
      setSenderName,
      setMessage,
      resetBuilder,
    ],
  );

  if (!hydrated) {
    return <div className="min-h-screen bg-ivory" />;
  }

  return (
    <GiftBuilderContext.Provider value={value}>
      {children}
    </GiftBuilderContext.Provider>
  );
}

export function useGiftBuilder() {
  const context = useContext(GiftBuilderContext);

  if (!context) {
    throw new Error("useGiftBuilder must be used inside GiftBuilderProvider.");
  }

  return context;
}
