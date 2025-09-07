import type { DogItem } from "@/types";

import PreviewBox from "@/components/PreviewBox.tsx";
import { useFavoriteList } from "@/context/FavoriteContext.ts";

type Props = {
  setActiveItem?: (item: DogItem) => void;
};

const Favorite = (props: Props) => {
  const { setActiveItem } = props;
  const favoriteList = useFavoriteList();

  return (
    <div className="w-1/2">
      {!favoriteList?.length && (
        <div className="text-2xl font-bold text-center">
          Favorite List is Empty
        </div>
      )}
      {favoriteList?.length > 0 && (
        <div className="grid grid-cols-4 gap-4 max-h-[500px] overflow-y-auto">
          {favoriteList.map((el) => (
            <div
              className={`cursor-pointer`}
              onClick={() => setActiveItem?.(el)}
              key={el.image}
            >
              <PreviewBox favorite breed={el.breed} image={el.image} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite;
