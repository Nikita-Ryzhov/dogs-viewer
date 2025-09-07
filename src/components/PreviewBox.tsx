import { memo, useMemo } from "react";

import FavoriteEmpty from "@/components/icons/Favorite-Empty.tsx";
import FavoriteFilled from "@/components/icons/Favorite-Filled.tsx";
import {
  useFavoriteDispatch,
  useFavoriteList,
} from "@/context/FavoriteContext.ts";
import { ActionType, type DogItem } from "@/types";

type Props = DogItem & {
  loading?: boolean;
  thumbnail?: boolean;
  favorite?: boolean;
  main?: boolean;
  onClick?: (item: DogItem) => void;
};

const PreviewBox = memo((props: Props) => {
  const { image, breed, loading, thumbnail, favorite, main } = props;
  const favoriteList = useFavoriteList();
  const dispatch = useFavoriteDispatch();

  const isFavorite = useMemo(
    () => !!image && favoriteList.some((el) => el.image === image),
    [image, favoriteList],
  );

  const handleFavoriteClick = (item: DogItem) => {
    if (isFavorite) {
      dispatch({
        type: ActionType.remove,
        payload: item,
      });
    } else {
      dispatch({
        type: ActionType.add,
        payload: item,
      });
    }
  };

  const loadingTemplate = () => {
    return (
      <div
        className={`animate-pulse ${thumbnail ? "w-full" : "w-1/2 lg:w-1/3"} flex flex-col items-center gap-4`}
      >
        <div
          className={`w-full aspect-square bg-gray-400 rounded-2xl flex items-center justify-center`}
        >
          <svg
            className="w-10 h-10 text-gray-200 dark:text-gray-600"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 18"
          >
            <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z" />
          </svg>
        </div>
        <p
          className={`w-full ${thumbnail ? "text-xs" : "text-2xl"} font-bold capitalize bg-gray-400 rounded-2xl`}
        >
          &nbsp;
        </p>
      </div>
    );
  };

  const imageTemplate = () => {
    return (
      <div
        className={`${thumbnail || favorite ? "w-full" : "grow-1"} flex flex-col items-center gap-4`}
      >
        <div
          className={`${thumbnail ? "hover:scale-110 transition-scale duration-150" : ""} w-full aspect-square relative overflow-hidden rounded-2xl select-none`}
        >
          <div
            className="absolute top-2 right-2 z-10 cursor-pointer hover:scale-120 transition-scale duration-150"
            onClick={() =>
              handleFavoriteClick({
                breed: breed,
                image: image,
              })
            }
          >
            {(favorite || main) &&
              (isFavorite ? (
                <FavoriteFilled className="text-pink-400" />
              ) : (
                <FavoriteEmpty className="text-pink-400" />
              ))}
          </div>
          <img
            className="absolute top-1/2 left-1/2 -translate-1/2 -translate-y-1/2 w-full min-w-full min-h-full"
            src={image}
            alt={breed}
            loading="lazy"
          />
        </div>
        <p
          className={`${thumbnail || favorite ? "text-xs" : "text-2xl"} w-full font-bold capitalize overflow-hidden text-ellipsis whitespace-nowrap`}
          title={breed}
        >
          {breed}
        </p>
      </div>
    );
  };

  return loading || !image || !breed ? loadingTemplate() : imageTemplate();
});

export default PreviewBox;
