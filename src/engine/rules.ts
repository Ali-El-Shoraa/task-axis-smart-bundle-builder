import { MAX_BUDGET } from "../constants/budget";
import type { Item, SelectedState } from "../types";
import { calculateTotal } from "../utils/calculateTotal";

export type RuleResult = {
  valid: boolean;
  reason?: string;
};

export type Rule = (item: Item, state: SelectedState) => RuleResult;

// ✅ Rule 1: Budget
export const budgetRule: Rule = (item, state) => {
  const total = calculateTotal(state);

  if (total + item.price > MAX_BUDGET) {
    return {
      valid: false,
      reason: "Exceeds budget",
    };
  }

  return { valid: true };
};

// ✅ Rule 2: Incompatibility
export const incompatibilityRule: Rule = (item, state) => {
  const conflict = Object.values(state).find((selected) =>
    selected?.incompatibleWith.includes(item.id),
  );

  if (conflict) {
    return {
      valid: false,
      reason: `Incompatible with ${conflict.name}`,
    };
  }

  return { valid: true };
};

export const requireCpuRule: Rule = (item, state) => {
  if (item.category === "RAM" && !state["CPU"]) {
    return {
      valid: false,
      reason: "Select CPU first",
    };
  }

  return { valid: true };
};

export const rules: Rule[] = [budgetRule, incompatibilityRule, requireCpuRule];
