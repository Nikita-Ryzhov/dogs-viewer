import type {
  DogItem,
  ResponseItemMultiple,
  ResponseItemSingle,
} from "@/types";

export const parseBreedNameFromUrl = (url: string): string => {
  try {
    const u = new URL(url);
    const parts = u.pathname.split("/").filter(Boolean);
    const breedsNdx = parts.findIndex((el) => el === "breeds");
    const breedSegment = breedsNdx >= 0 ? parts[breedsNdx + 1] : null;
    return breedSegment?.split("-").reverse().join(" ") ?? "unknown";
  } catch {
    return "unknown";
  }
};

export const parseSingle = (response: ResponseItemSingle): DogItem | null => {
  if (response.status !== "success" || Array.isArray(response.message))
    return null;
  return {
    image: response.message,
    breed: parseBreedNameFromUrl(response.message),
  };
};

export const parseMultiple = (
  response: ResponseItemMultiple,
): DogItem[] | null => {
  if (response.status !== "success" || response.message.length <= 1)
    return null;
  return response.message.map((el) => ({
    image: el,
    breed: parseBreedNameFromUrl(el),
  }));
};
