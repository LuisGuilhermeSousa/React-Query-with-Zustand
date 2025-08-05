import { create } from "zustand";
import type { IGetCharactersFilters } from "../interface";

interface IUseCharactersStore {
  filters?: IGetCharactersFilters;
  setFilters: (filters?: IGetCharactersFilters) => void;
}

export const useCharactersStore = create<IUseCharactersStore>((set) => ({
  filters: {
    limit: 20,
    page: 1,
    search: "",
  },
  setFilters: (filters) => set({ filters }),
}));
