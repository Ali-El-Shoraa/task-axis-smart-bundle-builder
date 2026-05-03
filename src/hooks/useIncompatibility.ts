import type { Item } from "../types";
import { useBuilderStore } from "../store/builder.store";

export const useIncompatibility = () => {
  const selected = useBuilderStore((s) => s.history.present);

  const isDisabled = (item: Item) => {
    return Object.values(selected).some((selectedItem) =>
      selectedItem?.incompatibleWith.includes(item.id),
    );
  };

  return { isDisabled };
};
