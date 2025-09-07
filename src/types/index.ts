export type DogItem = {
  image: string;
  breed: string;
};

export type ResponseItemSingle = {
  message: string;
  status: string;
};

export type ResponseItemMultiple = {
  message: string[];
  status: string;
};

export const ActionType = {
  add: "add",
  remove: "remove",
} as const;

export type AddAction = { type: typeof ActionType.add; payload: DogItem };
export type RemoveAction = { type: typeof ActionType.remove; payload: DogItem };

export type Action = AddAction | RemoveAction;
