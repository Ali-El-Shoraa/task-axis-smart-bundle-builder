import { memo, useRef } from "react";
import { Input, Select, Typography, Image, List, type InputRef } from "antd";
import {
  SearchOutlined,
  CloseCircleFilled,
  LoadingOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import { useItems } from "../../../../hooks/useItems";
import { environment } from "../../../../environment/environment";
import { useSearchLogic } from "./useSearchLogic";
import type { Item } from "../../../../types";

const { Text } = Typography;

const HighlightText = ({
  text,
  highlight,
}: {
  text: string;
  highlight: string;
}) => {
  if (!highlight.trim()) return <>{text}</>;
  const regex = new RegExp(
    `(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi",
  );
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-yellow-200 rounded px-1">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};

const SearchResults = memo(
  ({
    data,
    searchTerm,
    onSelect,
    visible,
  }: {
    data: Item[];
    searchTerm: string;
    onSelect: (id: string) => void;
    visible: boolean;
  }) => {
    if (!visible || !searchTerm.trim()) return null;
    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-2xl max-h-[420px] overflow-y-auto z-[110] p-2">
        <List
          dataSource={data}
          locale={{ emptyText: "No matching components" }}
          renderItem={(item: Item) => (
            <List.Item
              className="hover:bg-blue-50 cursor-pointer p-3 rounded-xl transition-all border-b last:border-b-0 border-gray-100"
              onClick={() => onSelect(item.id)}
            >
              <div className="flex items-center gap-3 w-full">
                <Image
                  src={item.image}
                  width={44}
                  height={44}
                  preview={false}
                  fallback={environment.fallback_image_60}
                  className="rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-800 truncate">
                    <HighlightText text={item.name} highlight={searchTerm} />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Text type="secondary" className="text-sm">
                      ${item.price}
                    </Text>
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            </List.Item>
          )}
        />
      </div>
    );
  },
);

export const SearchComponent = memo(() => {
  const { data, isLoading } = useItems();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<InputRef>(null);

  // 2. تمرير الـ Refs للـ Hook
  const logic = useSearchLogic(data, containerRef, inputRef);

  return (
    <div ref={containerRef} className="w-full max-w-2xl relative">
      <div className="flex items-center gap-2">
        <Input
          ref={inputRef}
          size="large"
          placeholder="Search components... (Ctrl+K)"
          value={logic.searchTerm}
          onChange={(e) => {
            logic.setSearchTerm(e.target.value);
            logic.setShowResults(true);
          }}
          onFocus={() => logic.setShowResults(true)}
          className="rounded-xl"
          prefix={
            isLoading ? (
              <LoadingOutlined spin />
            ) : (
              <SearchOutlined className="text-gray-400" />
            )
          }
          suffix={
            logic.searchTerm && (
              <CloseCircleFilled
                className="text-gray-300 hover:text-gray-500 cursor-pointer"
                onClick={logic.clearSearch}
              />
            )
          }
        />

        <Select
          className="hidden sm:block w-40"
          size="large"
          placeholder="Categories"
          allowClear
          onChange={logic.handleCategoryChange}
          options={[
            { label: "All Categories", value: "" },
            ...logic.categories.map((cat) => ({ label: cat, value: cat })),
          ]}
          suffixIcon={<AppstoreOutlined />}
        />
      </div>

      <SearchResults
        data={logic.filteredData}
        searchTerm={logic.searchTerm}
        onSelect={logic.handleSelect}
        visible={logic.showResults}
      />
    </div>
  );
});
