import { createContext, useContext, type Dispatch } from 'react';

import type { Action, DogItem } from '@/types';

export const FavoriteContext = createContext<DogItem[] | undefined>(undefined);
export const FavoriteDispatchContext = createContext<
  Dispatch<Action> | undefined
>(undefined);

export const useFavoriteList = () => {
  const ctx = useContext(FavoriteContext);
  if (!ctx) throw new Error('useFavoriteList must be used within a Provider');
  return ctx;
};

export const useFavoriteDispatch = () => {
  const ctx = useContext(FavoriteDispatchContext);
  if (!ctx)
    throw new Error('useFavoriteDispatch must be used within a Provider');
  return ctx;
};
