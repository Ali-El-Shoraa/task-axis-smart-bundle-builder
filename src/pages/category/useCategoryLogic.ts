import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useItems } from "../../hooks/useItems";
import { useBuilderStore } from "../../store/builder.store";
import { useSelectedItems } from "../../store/selectors";
import { validateItemSelection } from "../../engine/validator";
import type { Item } from "../../types";

export const useCategoryLogic = () => {
  const { name } = useParams<{ name: string }>();
  const { data = [], isLoading } = useItems();

  const [search, setSearch] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const brands = useMemo(() => {
    const unique = new Set(data.map((i: any) => i.brand).filter(Boolean));
    return Array.from(unique) as string[];
  }, [data]);

  const filteredData = useMemo(() => {
    return data
      .filter((i: any) => i.category === name)
      .filter((i: any) => i.name.toLowerCase().includes(search.toLowerCase()))
      .filter((i: any) =>
        selectedBrands.length ? selectedBrands.includes(i.brand!) : true,
      )
      .filter((i: any) => i.price >= priceRange[0] && i.price <= priceRange[1]);
  }, [data, name, search, selectedBrands, priceRange]);

  const selectedItems = useSelectedItems();
  const selectItem = useBuilderStore((s) => s.selectItem);
  const removeItem = useBuilderStore((s) => s.removeItem);

  const handleAction = (item: Item) => {
    const isSelected = selectedItems[item.category]?.id === item.id;
    if (isSelected) {
      removeItem(item.category);
    } else {
      selectItem(item);
    }
  };

  const checkConflict = (item: Item) => {
    const validation = validateItemSelection(item, selectedItems);
    return validation.allowed ? null : validation.reason || "Incompatible";
  };

  const onClear = () => {
    setSearch("");
    setSelectedBrands([]);
    setPriceRange([0, 10000]);
  };

  return {
    name,
    brands,
    filteredData,
    isLoading,
    drawerOpen,
    setDrawerOpen,
    search,
    setSearch,
    selectedBrands,
    setSelectedBrands,
    priceRange,
    setPriceRange,
    onClear,
    handleAction,
    selectedItems,
    checkConflict,
  };
};
