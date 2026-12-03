import { create } from 'zustand';
import type { Product } from '../types';

interface SavedState {
  items: Product[];
  addItem: (item: Product) => void;
  removeItem: (id: string) => void;
  isItemSaved: (id: string) => boolean;
  clearAll: () => void;
}

export const useSavedStore = create<SavedState>()((set, get) => ({
  items: [],

  addItem: (item) =>
    set((state) => {
      const exists = state.items.some(
        (product) => product.id === item.id
      );

      if (exists || !item.available) {
        return state;
      }

      return {
        items: [...state.items, item],
      };
    }),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter(
        (product) => product.id !== id
      ),
    })),

  isItemSaved: (id) =>
    get().items.some((product) => product.id === id),

  clearAll: () =>
    set({
      items: [],
    }),
}));