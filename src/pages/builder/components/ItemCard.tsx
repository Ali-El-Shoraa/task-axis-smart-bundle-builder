import { Card, Button, Tooltip, message, Tag } from "antd";
import type { Item } from "../../../types";
import { useBuilderStore } from "../../../store/builder.store";
import { useIncompatibility } from "../../../hooks/useIncompatibility";
import { MAX_BUDGET } from "../../../constants/budget";
import { useMemo } from "react";
import { useTotal } from "../../../store/selectors";

export default function ItemCard({ item }: { item: Item }) {
  const selectItem = useBuilderStore((s) => s.selectItem);
  const selected = useBuilderStore((s) => s.history.present);

  const { isDisabled } = useIncompatibility();
  const total = useTotal();

  const isSelected = selected[item.category]?.id === item.id;

  const exceedsBudget = useMemo(
    () => total + item.price > MAX_BUDGET,
    [total, item.price],
  );

  const isItemDisabled = useMemo(() => isDisabled(item), [isDisabled, item]);

  const disabled = isItemDisabled || exceedsBudget;

  const conflictItem = useMemo(() => {
    return Object.values(selected).find((s) =>
      s?.incompatibleWith.includes(item.id),
    );
  }, [selected, item.id]);

  const disableReason = useMemo(() => {
    if (exceedsBudget) return "Exceeds budget";
    if (conflictItem) return `Incompatible with ${conflictItem.name}`;
    return undefined;
  }, [exceedsBudget, conflictItem]);

  const borderColor = isSelected
    ? "#1677ff"
    : exceedsBudget
      ? "red"
      : isItemDisabled
        ? "orange"
        : undefined;

  const handleClick = () => {
    if (exceedsBudget) {
      message.error("Budget limit exceeded");
      return;
    }

    if (isItemDisabled) {
      message.warning(disableReason || "Item not available");
      return;
    }

    selectItem(item);
  };

  return (
    <Card
      size="small"
      title={item.name}
      style={{
        border: borderColor ? `2px solid ${borderColor}` : undefined,
        opacity: disabled ? 0.6 : 1,
        transition: "0.2s",
      }}
    >
      <p>${item.price}</p>

      {isSelected && <Tag color="blue">Selected</Tag>}
      {exceedsBudget && <Tag color="red">Over Budget</Tag>}
      {!exceedsBudget && isItemDisabled && <Tag color="orange">Conflict</Tag>}

      <Tooltip title={disabled ? disableReason : undefined}>
        <Button
          type={isSelected ? "primary" : "default"}
          block
          disabled={disabled}
          onClick={handleClick}
          aria-disabled={disabled}
        >
          {isSelected ? "Selected" : "Select"}
        </Button>
      </Tooltip>
    </Card>
  );
}
