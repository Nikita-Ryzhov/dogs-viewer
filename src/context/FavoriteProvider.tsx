import { useReducer, type PropsWithChildren } from 'react';

import type { DogItem } from '@/types';

import {
  FavoriteContext,
  FavoriteDispatchContext,
} from '@/context/FavoriteContext.ts';
import { favoriteListReducer } from '@/reducers/FavoriteReducer.ts';

const FavoriteProvider = ({ children }: PropsWithChildren) => {
  const [favoriteList, dispatch] = useReducer(
    favoriteListReducer,
    [] as DogItem[],
  );

  return (
    <FavoriteContext value={favoriteList}>
      <FavoriteDispatchContext value={dispatch}>
        {children}
      </FavoriteDispatchContext>
    </FavoriteContext>
  );
};

export default FavoriteProvider;
