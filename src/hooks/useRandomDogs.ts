import { useEffect, useState } from "react";

import type { DogItem } from "@/types";

import { parseMultiple, parseSingle } from "@/utils";

type HookReturn = {
  data: DogItem | DogItem[] | null;
  loading: boolean;
  error: unknown;
};

export const useRandomDogs = (count = 1): HookReturn => {
  const url =
    count > 1
      ? `https://dog.ceo/api/breeds/image/random/${count}`
      : "https://dog.ceo/api/breeds/image/random";
  const [data, setData] = useState<DogItem | DogItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch data");

        if (count === 1) {
          setData(parseSingle(await res.json()) as DogItem);
        } else {
          setData((parseMultiple(await res.json()) as DogItem[]) ?? []);
        }
      } catch (error) {
        if ((error as Error).name !== "AbortError") setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [count]);

  return { data, loading, error };
};
