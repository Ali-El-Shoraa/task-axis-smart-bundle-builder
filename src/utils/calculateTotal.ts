import type { SelectedState } from "../types";

export const calculateTotal = (selected: SelectedState) => {
  return Object.values(selected)
    .filter(Boolean)
    .reduce((sum, item) => sum + (item?.price || 0), 0);
};
