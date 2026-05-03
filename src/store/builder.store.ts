import { create } from "zustand";
import type { SelectedState, Store } from "../types";
import { createHistory, pushState, undo, redo, removeState } from "./history";
import { validateItemSelection } from "../engine/validator";
import { persist } from "zustand/middleware";

export const useBuilderStore = create<Store>()(
  persist(
    (set, get) => ({
      history: createHistory(),

      selectItem: (item) => {
        const state = get();
        const current = state.history.present;

        const validation = validateItemSelection(item, current);

        if (!validation.allowed) {
          return {
            success: false,
            reason: validation.reason,
          };
        }

        const updated: SelectedState = {
          ...current,
          [item.category]: item,
        };

        set({
          history: pushState(state.history, updated),
        });

        return { success: true };
      },

      undo: () =>
        set((state) => ({
          history: undo(state.history),
        })),

      removeItem: (category: string) =>
        set((state) => ({
          history: removeState(state.history, category),
        })),

      redo: () =>
        set((state) => ({
          history: redo(state.history),
        })),
    }),
    {
      name: "builder-storage",
    },
  ),
);
