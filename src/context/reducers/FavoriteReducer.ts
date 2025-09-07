import { type Action, ActionType, type DogItem } from "@/types/index.ts";

export const favoriteListReducer = (
  favoriteList: DogItem[],
  action: Action,
) => {
  switch (action.type) {
    case ActionType.add:
      if (favoriteList.some((i) => i.image === action.payload.image))
        return favoriteList;
      return [...favoriteList, action.payload];
    case ActionType.remove:
      return favoriteList.filter((item) => item.image !== action.payload.image);
    default:
      return favoriteList;
  }
};
