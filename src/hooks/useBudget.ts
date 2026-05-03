import { MAX_BUDGET } from "../constants/budget";
import { useTotal } from "../store/selectors";

export const useBudget = () => {
  const total = useTotal();

  return {
    total,
    remaining: MAX_BUDGET - total,
    percent: (total / MAX_BUDGET) * 100,
  };
};
