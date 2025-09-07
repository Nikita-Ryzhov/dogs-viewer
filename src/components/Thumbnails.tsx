import type { DogItem } from "@/types";

import PreviewBox from "@/components/PreviewBox.tsx";
import { useRandomDogs } from "@/hooks/useRandomDogs.ts";

type Props = {
  setActiveItem?: (item: DogItem) => void;
};

const Thumbnails = (props: Props) => {
  const { setActiveItem } = props;
  const { data, loading } = useRandomDogs(10) as {
    data: DogItem[];
    loading: boolean;
  };

  return (
    <div className="w-full flex gap-4 flex-wrap lg:flex-nowrap justify-between">
      {data?.map((el) => (
        <div
          className={`w-1/12 max-lg:w-1/6 cursor-pointer`}
          onClick={() => setActiveItem?.(el)}
          key={el.image}
        >
          <PreviewBox
            thumbnail
            loading={loading}
            breed={el.breed}
            image={el.image}
          />
        </div>
      ))}
    </div>
  );
};

export default Thumbnails;
