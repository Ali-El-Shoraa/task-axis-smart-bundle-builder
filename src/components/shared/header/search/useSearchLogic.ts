import { useState, useMemo, useEffect, type RefObject } from "react";
import { useNavigate } from "react-router-dom";
import type { InputRef } from "antd";
import type { Item } from "../../../../types";

export const useSearchLogic = (
  data: Item[] | undefined,
  containerRef: RefObject<HTMLDivElement | null>,
  inputRef: RefObject<InputRef | null>,
) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [containerRef]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setShowResults(true);
      }
      if (e.key === "Escape") {
        setShowResults(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [inputRef]);

  const filteredData = useMemo(() => {
    if (!searchTerm.trim() || !data) return [];
    return data
      .filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      .slice(0, 8);
  }, [searchTerm, data]);

  const categories = useMemo(() => {
    if (!data) return [];
    return Array.from(
      new Set(data.map((i) => i.category).filter(Boolean)),
    ) as string[];
  }, [data]);

  const handleSelect = (id: string) => {
    navigate(`/product/${id}`);
    setSearchTerm("");
    setShowResults(false);
  };

  const handleCategoryChange = (value: string | undefined) => {
    if (value) {
      navigate(`/category/${value}`);
    } else {
      navigate("/");
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    setShowResults(false);
    inputRef.current?.focus();
  };

  return {
    searchTerm,
    setSearchTerm,
    showResults,
    setShowResults,
    filteredData,
    categories,
    handleSelect,
    handleCategoryChange,
    clearSearch,
  };
};
