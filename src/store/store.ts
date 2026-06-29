import { create } from "zustand";
import type { Meals, StoreState } from "./types";

export const useStore = create<StoreState>((set) => ({
  meals: [],
  searchQuery: "",
  setMeals: (meals: Meals[]) => set({ meals }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),
}));
