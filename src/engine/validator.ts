import type { Item, SelectedState } from "../types";
import { rules } from "./rules";

export const validateItemSelection = (item: Item, state: SelectedState) => {
  for (const rule of rules) {
    const result = rule(item, state);

    if (!result.valid) {
      return {
        allowed: false,
        reason: result.reason,
      };
    }
  }

  return { allowed: true };
};
