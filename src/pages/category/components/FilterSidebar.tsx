import {
  Input,
  Collapse,
  Select,
  Slider,
  InputNumber,
  Button,
  Divider,
} from "antd";
import { SearchOutlined, ClearOutlined } from "@ant-design/icons";

const { Panel } = Collapse;

interface FilterSidebarProps {
  search: string;
  setSearch: (val: string) => void;
  selectedBrands: string[];
  setSelectedBrands: (val: string[]) => void;
  brands: string[];
  priceRange: [number, number];
  setPriceRange: (val: [number, number]) => void;
  onClear: () => void;
}

export const FilterSidebar = ({
  search,
  setSearch,
  selectedBrands,
  setSelectedBrands,
  brands,
  priceRange,
  setPriceRange,
  onClear,
}: FilterSidebarProps) => (
  <div className="space-y-4">
    <Input
      placeholder="Search components..."
      prefix={<SearchOutlined />}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      allowClear
      size="large"
    />

    <Collapse
      defaultActiveKey={["brand", "price"]}
      ghost
      expandIconPosition="end"
    >
      <Panel header="Brand" key="brand">
        <Select
          mode="multiple"
          placeholder="Select brands"
          style={{ width: "100%" }}
          value={selectedBrands}
          onChange={setSelectedBrands}
          options={brands.map((b) => ({ label: b, value: b }))}
          allowClear
        />
      </Panel>

      <Panel header="Price Range" key="price">
        <Slider
          range
          min={0}
          max={10000}
          step={10}
          value={priceRange}
          onChange={(val) => setPriceRange(val as [number, number])}
        />
        <div className="flex justify-between mt-2 gap-2">
          <InputNumber
            size="small"
            value={priceRange[0]}
            onChange={(val) => setPriceRange([val ?? 0, priceRange[1]])}
            formatter={(v) => `$ ${v}`}
            style={{ width: "45%" }}
          />
          <InputNumber
            size="small"
            value={priceRange[1]}
            onChange={(val) => setPriceRange([priceRange[0], val ?? 0])}
            formatter={(v) => `$ ${v}`}
            style={{ width: "45%" }}
          />
        </div>
      </Panel>
    </Collapse>

    <Divider style={{ margin: "12px 0" }} />
    <Button block icon={<ClearOutlined />} onClick={onClear}>
      Reset Filters
    </Button>
  </div>
);
