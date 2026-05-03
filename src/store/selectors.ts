import { useBuilderStore } from "./builder.store";
import { calculateTotal } from "../utils/calculateTotal";
import { useShallow } from "zustand/react/shallow";

export const useSelectedItems = () =>
  useBuilderStore(useShallow((s) => s.history.present));

// total budget
export const useTotal = () =>
  useBuilderStore((s) => calculateTotal(s.history.present));

//
export const useIsSelected = (category: string, id: string) =>
  useBuilderStore((s) => s.history.present[category]?.id === id);

// undo/redo availability
export const useCanUndo = () =>
  useBuilderStore((s) => s.history.past.length > 0);

export const useCanRedo = () =>
  useBuilderStore((s) => s.history.future.length > 0);

export const useItemCount = () =>
  useBuilderStore((s) => {
    return Object.values(s.history.present).filter(Boolean).length;
  });
