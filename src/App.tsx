import { useCallback, useState } from 'react';

import type { DogItem } from '@/types';

import Favorite from '@/components/Favorite.tsx';
import Thumbnails from '@/components/Thumbnails.tsx';
import TopSection from '@/components/TopSection.tsx';
import FavoriteProvider from '@/context/FavoriteProvider.tsx';

function App() {
  const [selected, setSelected] = useState<DogItem | null>(null);

  const handleThumbnailClick = useCallback((item: DogItem) => {
    setSelected(item);
  }, []);

  return (
    <>
      <h1 className="text-3xl font-bold underline pb-6 text-center">
        Dog Viewer App
      </h1>

      <main className="flex flex-wrap items-start justify-between gap-4 max-w-[1240px] mx-auto px-4 py-8 [box-sizing:border-box]">
        <FavoriteProvider>
          <TopSection breed={selected?.breed} image={selected?.image} />
          <Favorite setActiveItem={handleThumbnailClick} />
          <Thumbnails setActiveItem={handleThumbnailClick} />
        </FavoriteProvider>
      </main>
    </>
  );
}

export default App;
