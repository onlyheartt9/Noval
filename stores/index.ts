import { CharacterType } from "@/types/charater";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface StoreState {
  selectedCharacters: CharacterType[];
}

interface StoreActions {
  setSelectedCharacters: (characters: CharacterType[]) => void;
  reset: () => void;
}

const initInfo = {
  selectedCharacters: [],
};

export const useStore = create<StoreState & StoreActions>()(
  persist(
    immer((set, get) => ({
      ...initInfo,
      setSelectedCharacters: (characters: CharacterType[]) => {
        set({ selectedCharacters: characters });
      },
      reset: () =>
        set({
          selectedCharacters: [],
        }),
    })),

    {
      name: "noval",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
