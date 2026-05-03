import { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useItems } from "../../hooks/useItems";
import { useBuilderStore } from "../../store/builder.store";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import type { Item } from "../../types";

export const useProductLogic = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isLoading } = useItems();
  const { selectItem, removeItem, history } = useBuilderStore();

  const item = useMemo(() => data?.find((i: Item) => i.id === id), [data, id]);

  const presentState = history.present;
  const isSelected = item ? presentState[item.category]?.id === item.id : false;

  const compatibility = useMemo(() => {
    if (!item) return null;
    const selectedIds = Object.values(presentState)
      .filter((i): i is Item => Boolean(i))
      .map((i) => i.id);

    const incompatibleWithSelected = item.incompatibleWith?.some(
      (incId: string) => selectedIds.includes(incId),
    );

    if (incompatibleWithSelected) {
      return {
        status: "incompatible",
        message: `Incompatible with current selection.`,
        icon: CloseCircleOutlined,
      };
    }

    return {
      status: "compatible",
      message: "Compatible with your build",
      icon: CheckCircleOutlined,
    };
  }, [item, presentState]);

  const handleAction = () => {
    if (!item) return;
    if (isSelected) {
      removeItem(item.category);
    } else {
      if (compatibility?.status !== "compatible") return;
      const res = selectItem(item);
      if (res.success) navigate("/");
    }
  };

  return { item, isLoading, isSelected, compatibility, handleAction, navigate };
};
