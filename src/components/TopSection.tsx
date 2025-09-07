import type { DogItem } from "@/types";

import PreviewBox from "@/components//PreviewBox.tsx";
import { useRandomDogs } from "@/hooks/useRandomDogs.ts";

type Props = Partial<DogItem> & {};

const TopSection = ({ image, breed }: Props) => {
  const fromProps = image && breed ? { image, breed } : null;
  const { data: fetched, loading } = useRandomDogs() as {
    data: DogItem;
    loading: boolean;
  };
  const data = fromProps ?? fetched;

  return (
    data?.breed &&
    data?.image && (
      <PreviewBox
        main
        loading={loading}
        breed={data.breed}
        image={data.image}
      />
    )
  );
};

export default TopSection;
