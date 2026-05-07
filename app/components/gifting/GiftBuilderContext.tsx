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
    type ReactNode,
  } from 'react';
  import type {GiftProduct} from '~/data/gift-data';
  import {BUILDER_MAX_ITEMS} from '~/data/gift-data';
  
  // ─── State ────────────────────────────────────────────────────────────────────
  
  export interface BuilderState {
    step:       number;
    occasion:   string | null;
    products:   GiftProduct[];
    boxStyleId: string;
    message:    string;
    adding:     boolean;
    added:      boolean;
  }
  
  const INITIAL_STATE: BuilderState = {
    step:       1,
    occasion:   null,
    products:   [],
    boxStyleId: 'box-classic',
    message:    '',
    adding:     false,
    added:      false,
  };
  
  // ─── Actions ──────────────────────────────────────────────────────────────────
  
  type Action =
    | {type: 'SET_STEP';       payload: number}
    | {type: 'NEXT_STEP'}
    | {type: 'PREV_STEP'}
    | {type: 'SET_OCCASION';   payload: string}
    | {type: 'TOGGLE_PRODUCT'; payload: GiftProduct}
    | {type: 'SET_BOX_STYLE';  payload: string}
    | {type: 'SET_MESSAGE';    payload: string}
    | {type: 'SET_ADDING';     payload: boolean}
    | {type: 'SET_ADDED';      payload: boolean}
    | {type: 'RESET'};
  
  // ─── Reducer ──────────────────────────────────────────────────────────────────
  
  function reducer(state: BuilderState, action: Action): BuilderState {
    switch (action.type) {
      case 'SET_STEP':
        return {...state, step: Math.min(Math.max(action.payload, 1), 5)};
  
      case 'NEXT_STEP':
        return {...state, step: Math.min(state.step + 1, 5)};
  
      case 'PREV_STEP':
        return {...state, step: Math.max(state.step - 1, 1)};
  
      case 'SET_OCCASION':
        return {...state, occasion: action.payload};
  
      case 'TOGGLE_PRODUCT': {
        const exists = state.products.some((p) => p.id === action.payload.id);
        if (exists) {
          return {
            ...state,
            products: state.products.filter((p) => p.id !== action.payload.id),
          };
        }
        if (state.products.length >= BUILDER_MAX_ITEMS) return state;
        return {...state, products: [...state.products, action.payload]};
      }
  
      case 'SET_BOX_STYLE':
        return {...state, boxStyleId: action.payload};
  
      case 'SET_MESSAGE':
        return {...state, message: action.payload.slice(0, 280)};
  
      case 'SET_ADDING':
        return {...state, adding: action.payload};
  
      case 'SET_ADDED':
        return {...state, added: action.payload};
  
      case 'RESET':
        return INITIAL_STATE;
  
      default:
        return state;
    }
  }
  
  // ─── Context ──────────────────────────────────────────────────────────────────
  
  interface BuilderContextValue {
    state:         BuilderState;
    dispatch:      React.Dispatch<Action>;
    // Computed
    totalPrice:    number;
    canProceed:    boolean;     // can go to next step
    // Actions
    goToStep:      (step: number) => void;
    nextStep:      () => void;
    prevStep:      () => void;
    setOccasion:   (id: string) => void;
    toggleProduct: (product: GiftProduct) => void;
    setBoxStyle:   (id: string) => void;
    setMessage:    (msg: string) => void;
    addToCart:     () => Promise<void>;
    reset:         () => void;
  }
  
  const BuilderContext = createContext<BuilderContextValue | null>(null);
  
  // ─── Provider ─────────────────────────────────────────────────────────────────
  
  export function GiftBuilderProvider({children}: {children: ReactNode}) {
    const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  
    // Computed values
    const totalPrice =
      state.products.reduce((sum, p) => sum + parseFloat(p.price), 0) +
      parseFloat(
        state.boxStyleId === 'box-premium'
          ? '299'
          : state.boxStyleId === 'box-royal'
          ? '599'
          : '0',
      );
  
    const canProceed = (() => {
      switch (state.step) {
        case 1: return !!state.occasion;
        case 2: return state.products.length > 0;
        case 3: return !!state.boxStyleId;
        case 4: return true;  // message is optional
        case 5: return true;
        default: return false;
      }
    })();
  
    // Actions
    const goToStep      = useCallback((step: number) => dispatch({type: 'SET_STEP', payload: step}), []);
    const nextStep      = useCallback(() => dispatch({type: 'NEXT_STEP'}), []);
    const prevStep      = useCallback(() => dispatch({type: 'PREV_STEP'}), []);
    const setOccasion   = useCallback((id: string) => dispatch({type: 'SET_OCCASION', payload: id}), []);
    const toggleProduct = useCallback((product: GiftProduct) => dispatch({type: 'TOGGLE_PRODUCT', payload: product}), []);
    const setBoxStyle   = useCallback((id: string) => dispatch({type: 'SET_BOX_STYLE', payload: id}), []);
    const setMessage    = useCallback((msg: string) => dispatch({type: 'SET_MESSAGE', payload: msg}), []);
    const reset         = useCallback(() => dispatch({type: 'RESET'}), []);
  
    const addToCart = useCallback(async () => {
      dispatch({type: 'SET_ADDING', payload: true});
  
      /**
       * TODO — Shopify cart integration:
       *
       * const lineItems = state.products.map(p => ({
       *   merchandiseId: p.variantId,
       *   quantity: 1,
       * }));
       *
       * await cartAdd({
       *   lines: lineItems,
       *   attributes: [
       *     { key: 'giftMessage',  value: state.message },
       *     { key: 'giftOccasion', value: state.occasion ?? '' },
       *     { key: 'giftBox',      value: state.boxStyleId },
       *   ],
       * });
       */
  
      // Mock delay
      await new Promise((r) => setTimeout(r, 1000));
  
      dispatch({type: 'SET_ADDING', payload: false});
      dispatch({type: 'SET_ADDED',  payload: true});
    }, [state]);
  
    return (
      <BuilderContext.Provider
        value={{
          state,
          dispatch,
          totalPrice,
          canProceed,
          goToStep,
          nextStep,
          prevStep,
          setOccasion,
          toggleProduct,
          setBoxStyle,
          setMessage,
          addToCart,
          reset,
        }}
      >
        {children}
      </BuilderContext.Provider>
    );
  }
  
  // ─── Hook ─────────────────────────────────────────────────────────────────────
  
  export function useGiftBuilder(): BuilderContextValue {
    const ctx = useContext(BuilderContext);
    if (!ctx) throw new Error('useGiftBuilder must be used within GiftBuilderProvider');
    return ctx;
  }