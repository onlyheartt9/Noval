import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface StoreState {
  type: string | null;
}

interface StoreActions {
  setType: (type: string) => void;
}

const initInfo = { type: 'login' };

export const useHomeStore = create<StoreState & StoreActions>()(
  immer((set, get) => ({
    ...initInfo,
    setType: (type: string) => {
      set({ type });
    },
  }))
);

