import { create } from "zustand";
import { Store, StoreType } from "@/types/store";
import { initialStores } from "@/data/stores";

interface StoreState {
  stores: Store[];
  filters: StoreType[];
  selectedStore: number | null;
  mapClickMode: boolean;
  mapClickCoords: { lat: number; lng: number } | null;

  addStore: (store: Store) => void;
  toggleFilter: (type: StoreType) => void;
  selectStore: (id: number) => void;
  setMapClickMode: (enabled: boolean) => void;
  setMapClickCoords: (coords: { lat: number; lng: number } | null) => void;
}

export const useStore = create<StoreState>((set) => ({
  stores: initialStores,
  filters: ["Flagship", "Franchise", "Service"],
  selectedStore: null,
  mapClickMode: false,
  mapClickCoords: null,

  addStore: (store) =>
    set((state) => ({
      stores: [...state.stores, store],
    })),

  toggleFilter: (type) =>
    set((state) => ({
      filters: state.filters.includes(type)
        ? state.filters.filter((t) => t !== type)
        : [...state.filters, type],
    })),

  selectStore: (id) => set({ selectedStore: id }),

  setMapClickMode: (enabled) => set({ mapClickMode: enabled }),

  setMapClickCoords: (coords) => {
    set({ mapClickCoords: coords });
    if (coords) {
    }
  },
}));
