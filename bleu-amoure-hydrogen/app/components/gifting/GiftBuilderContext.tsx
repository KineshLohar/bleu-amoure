/**
 * GIFT BUILDER CONTEXT — Bleu Amoure
 *
 * useReducer-based state management for the custom gift builder.
 * Single source of truth. No prop drilling across 5 steps.
 *
 * State shape:
 *   step        — current active step (1–5)
 *   occasion    — selected occasion ID
 *   products    — selected GiftProduct[]
 *   boxStyleId  — selected packaging
 *   message     — handwritten message text
 *   adding      — cart mutation in progress
 *   added       — cart mutation complete
 */

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
  useEffect,
  type ReactNode,
} from 'react';
import type { GiftPackaging } from '~/lib/gift-builder/packaging/packaging.types';

const STORAGE_KEY =
  'gift_builder_draft_v1';

const DRAFT_VERSION = 1;

// ─── State ────────────────────────────────────────────────────────────────────

export interface GiftBuilderState {
  step: number;
  occasionId: string | null;
  selectedVariantIds: string[];
  selectedPackaging: GiftPackaging | null;
  recipientName: string;
  senderName: string;
  message: string;
  draftVersion: number;
  editingBundleId: string | null;
  editingPackagingVariantId: string | null;
}

type Action =
  | {
    type: 'SET_OCCASION';
    payload: string;
  }
  | {
    type: 'ADD_VARIANT';
    payload: string;
  }
  | {
    type: 'REMOVE_VARIANT';
    payload: string;
  }
  | {
    type: 'CLEAR_VARIANTS';
  }
  | {
    type: 'SET_PACKAGING';
    payload: GiftPackaging;
  }
  | {
    type: 'SET_RECIPIENT_NAME';
    payload: string;
  }
  | {
    type: 'SET_SENDER_NAME';
    payload: string;
  }
  | {
    type: 'SET_MESSAGE';
    payload: string;
  }
  | {
    type: 'SET_STEP';
    payload: number;
  }
  | {
    type: 'NEXT_STEP';
  }
  | {
    type: 'PREV_STEP';
  }
  | {
    type: 'HYDRATE';
    payload: GiftBuilderState;
  }
  | {
    type: 'LOAD_EXISTING_BUNDLE';

    payload: {
      bundleId: string;

      occasionId: string | null;

      selectedVariantIds: string[];

      selectedPackaging: GiftPackaging | null;
      selectedPackagingVariantId: string | null;
      recipientName: string;

      senderName: string;

      message: string;
    };
  } | {
    type: 'RESET';
  };


const initialState: GiftBuilderState =
{
  step: 1,
  occasionId: null,
  selectedVariantIds: [],
  selectedPackaging: null,
  recipientName: '',
  senderName: '',
  message: '',
  editingBundleId: null,
  draftVersion: DRAFT_VERSION,
  editingPackagingVariantId: null,
};

function isGiftBuilderState(
  value: unknown,
): value is GiftBuilderState {
  if (
    !value ||
    typeof value !==
    'object'
  ) {
    return false;
  }

  const draft =
    value as Record<
      string,
      unknown
    >;

  return (
    typeof draft.step ===
    'number' &&
    (
      typeof draft.occasionId ===
      'string' ||
      draft.occasionId ===
      null
    ) &&
    Array.isArray(
      draft.selectedVariantIds,
    ) &&
    draft.selectedVariantIds.every(
      (id) =>
        typeof id ===
        'string',
    ) &&
    (
      draft.selectedPackaging ===
      null ||
      typeof draft.selectedPackaging ===
      'object'
    ) &&
    typeof draft.recipientName ===
    'string' &&
    typeof draft.senderName ===
    'string' &&
    typeof draft.message ===
    'string' &&
    (
      typeof draft.editingBundleId ===
      'string' ||
      draft.editingBundleId ===
      null
    ) &&
    typeof draft.draftVersion ===
    'number'
  );
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(
  state: GiftBuilderState,
  action: Action,
): GiftBuilderState {
  switch (
  action.type
  ) {
    case 'SET_OCCASION':
      return {
        ...state,
        occasionId:
          action.payload,
      };

    case 'ADD_VARIANT':
      if (
        state.selectedVariantIds.includes(
          action.payload,
        )
      ) {
        return state;
      }

      return {
        ...state,
        selectedVariantIds:
          [
            ...state.selectedVariantIds,
            action.payload,
          ],
      };

    case 'REMOVE_VARIANT':
      return {
        ...state,
        selectedVariantIds:
          state.selectedVariantIds.filter(
            (
              id,
            ) =>
              id !==
              action.payload,
          ),
      };

    case 'CLEAR_VARIANTS':
      return {
        ...state,
        selectedVariantIds:
          [],
      };

    case 'SET_PACKAGING':
      return {
        ...state,
        selectedPackaging:
          action.payload,
        editingPackagingVariantId:
          null,
      };

    case 'SET_RECIPIENT_NAME':
      return {
        ...state,
        recipientName:
          action.payload,
      };

    case 'SET_SENDER_NAME':
      return {
        ...state,
        senderName:
          action.payload,
      };

    case 'SET_MESSAGE':
      return {
        ...state,
        message:
          action.payload,
      };

    case 'SET_STEP':
      return {
        ...state,
        step:
          action.payload,
      };

    case 'NEXT_STEP':
      return {
        ...state,
        step: Math.min(
          state.step +
          1,
          5,
        ),
      };

    case 'PREV_STEP':
      return {
        ...state,
        step: Math.max(
          state.step -
          1,
          1,
        ),
      };

    case 'LOAD_EXISTING_BUNDLE':

      return {
        ...state,

        step: 1,

        editingBundleId:
          action.payload
            .bundleId,

        occasionId:
          action.payload
            .occasionId,

        selectedVariantIds:
          action.payload
            .selectedVariantIds,

        selectedPackaging:
          action.payload
            .selectedPackaging,

        recipientName:
          action.payload
            .recipientName,

        senderName:
          action.payload
            .senderName,

        message:
          action.payload
            .message,
        editingPackagingVariantId:
          action.payload
            .selectedPackagingVariantId,
      };

    case 'HYDRATE':
      return action.payload;

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}


// ─── Context ──────────────────────────────────────────────────────────────────

interface GiftBuilderContextValue {
  state: GiftBuilderState;

  setOccasion: (
    id: string,
  ) => void;

  addVariant: (
    variantId: string,
  ) => void;

  removeVariant: (
    variantId: string,
  ) => void;

  clearVariants: () => void;

  setPackaging: (
    packaging: GiftPackaging,
  ) => void;

  setRecipientName: (
    value: string,
  ) => void;

  setSenderName: (
    value: string,
  ) => void;

  setMessage: (
    value: string,
  ) => void;

  nextStep: () => void;

  prevStep: () => void;

  goToStep: (
    step: number,
  ) => void;

  resetBuilder: () => void;
  canProceed: boolean;
  loadExistingBundle: (
    payload: {
      bundleId: string;
      occasionId: string | null;
      selectedVariantIds: string[];
      selectedPackaging: GiftPackaging | null;
      selectedPackagingVariantId: string | null;
      recipientName: string;
      senderName: string;
      message: string;
    },
  ) => void;

}

const BuilderContext = createContext<GiftBuilderContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function GiftBuilderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] =
    useReducer(
      reducer,
      initialState,
      (
        defaultState,
      ) => {
        if (
          typeof window ===
          'undefined'
        ) {
          return defaultState;
        }

        try {
          const raw =
            localStorage.getItem(
              STORAGE_KEY,
            );

          if (!raw) {
            return defaultState;
          }

          const parsed: unknown =
            JSON.parse(raw);

          if (
            !isGiftBuilderState(
              parsed,
            )
          ) {
            localStorage.removeItem(
              STORAGE_KEY,
            );
            return defaultState;
          }

          return parsed;
        } catch {
          localStorage.removeItem(
            STORAGE_KEY,
          );
          return defaultState;
        }
      },
    );

  useEffect(() => {
    if (
      typeof window ===
      'undefined'
    ) {
      return;
    }

    const raw: string | null =
      localStorage.getItem(
        STORAGE_KEY,
      );

    if (!raw) {
      return;
    }

    try {
      const parsed: unknown =
        JSON.parse(raw);

      if (
        !isGiftBuilderState(
          parsed,
        )
      ) {
        localStorage.removeItem(
          STORAGE_KEY,
        );
        return;
      }

      if (
        parsed.draftVersion !==
        DRAFT_VERSION
      ) {
        localStorage.removeItem(
          STORAGE_KEY,
        );
        return;
      }

      dispatch({
        type:
          'HYDRATE',
        payload:
          { ...initialState, ...parsed },
      });
      window.scrollTo({
        top: 0,
        behavior: "instant"
      })
    } catch {
      localStorage.removeItem(
        STORAGE_KEY,
      );
    }
  }, []);

  // persist
  useEffect(() => {
    if (
      typeof window ===
      'undefined'
    ) {
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(
        state,
      ),
    );
  }, [state]);

  const setOccasion =
    useCallback(
      (
        id: string,
      ) => {
        dispatch({
          type:
            'SET_OCCASION',
          payload:
            id,
        });
      },
      [],
    );

  const addVariant =
    useCallback(
      (
        id: string,
      ) => {
        dispatch({
          type:
            'ADD_VARIANT',
          payload:
            id,
        });
      },
      [],
    );

  const removeVariant =
    useCallback(
      (
        id: string,
      ) => {
        dispatch({
          type:
            'REMOVE_VARIANT',
          payload:
            id,
        });
      },
      [],
    );

  const clearVariants =
    useCallback(
      () => {
        dispatch({
          type:
            'CLEAR_VARIANTS',
        });
      },
      [],
    );

  const setPackaging =
    useCallback(
      (
        packaging: GiftPackaging,
      ) => {
        dispatch({
          type:
            'SET_PACKAGING',
          payload:
            packaging,
        });
      },
      [],
    );

  const setRecipientName =
    useCallback(
      (
        value: string,
      ) => {
        dispatch({
          type:
            'SET_RECIPIENT_NAME',
          payload:
            value,
        });
      },
      [],
    );

  const setSenderName =
    useCallback(
      (
        value: string,
      ) => {
        dispatch({
          type:
            'SET_SENDER_NAME',
          payload:
            value,
        });
      },
      [],
    );

  const setMessage =
    useCallback(
      (
        value: string,
      ) => {
        dispatch({
          type:
            'SET_MESSAGE',
          payload:
            value,
        });
      },
      [],
    );

  const canProceed =
    (() => {
      switch (
      state.step
      ) {
        case 1:
          return !!state.occasionId;

        case 2:
          return (
            state
              .selectedVariantIds
              .length > 0
          );

        case 3:
          return !!state.selectedPackaging;

        case 4:
          return true;

        case 5:
          return false;

        default:
          return false;
      }
    })();

  const nextStep =
    useCallback(
      () => {
        if (!canProceed) {
          return;
        }

        dispatch({
          type:
            'NEXT_STEP',
        });
      },
      [canProceed],
    );

  const prevStep =
    useCallback(
      () => {
        dispatch({
          type:
            'PREV_STEP',
        });
      },
      [],
    );

  const goToStep =
    useCallback(
      (
        step: number,
      ) => {
        dispatch({
          type:
            'SET_STEP',
          payload:
            step,
        });
      },
      [],
    );

  const resetBuilder =
    useCallback(
      () => {
        localStorage.removeItem(
          STORAGE_KEY,
        );

        dispatch({
          type:
            'RESET',
        });
      },
      [],
    );

  const loadExistingBundle =
    useCallback(
      (
        payload: {
          bundleId: string;
          occasionId: string | null;
          selectedVariantIds: string[];
          selectedPackaging: GiftPackaging | null;
          recipientName: string;
          senderName: string;
          message: string;
          selectedPackagingVariantId: string | null;
        },
      ) => {

        dispatch({
          type:
            'LOAD_EXISTING_BUNDLE',

          payload,
        });

        window.scrollTo({
          top: 0,
          behavior:
            'smooth',
        });

      },
      [],
    );

  const value =
    useMemo(
      () => ({
        state,
        setOccasion,
        addVariant,
        removeVariant,
        clearVariants,
        setPackaging,
        setRecipientName,
        setSenderName,
        setMessage,
        nextStep,
        prevStep,
        goToStep,
        resetBuilder,
        canProceed,
        loadExistingBundle
      }),
      [
        state,
        setOccasion,
        addVariant,
        removeVariant,
        clearVariants,
        setPackaging,
        setRecipientName,
        setSenderName,
        setMessage,
        nextStep,
        prevStep,
        goToStep,
        resetBuilder,
        canProceed,
        loadExistingBundle
      ],
    );

  return (
    <BuilderContext.Provider
      value={value}
    >
      {children}
    </BuilderContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useGiftBuilder() {
  const ctx = useContext(BuilderContext);
  if (!ctx) throw new Error('useGiftBuilder must be used within GiftBuilderProvider');
  return ctx;
}