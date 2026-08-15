'use client';

import {
  createContext,
  useContext,
  type ReactNode,
} from 'react';
import { Market } from '../markets/market.types';


type MarketContextValue = {
  market: Market;
};

const MarketContext =
  createContext<MarketContextValue | null>(
    null,
  );

type MarketProviderProps = {
  market: Market;
  children: ReactNode;
};

export function MarketProvider({
  market,
  children,
}: MarketProviderProps) {
  return (
    <MarketContext.Provider
      value={{market}}
    >
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket() {
  const context =
    useContext(MarketContext);

  if (!context) {
    throw new Error(
      'useMarket must be used inside MarketProvider',
    );
  }

  return context;
}