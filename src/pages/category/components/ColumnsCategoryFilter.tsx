import { PlusOutlined } from "@ant-design/icons";
import { Button, Image, Space, Typography } from "antd";
import { Link } from "react-router-dom";
import type { Item } from "../../../types";
import { environment } from "../../../environment/environment";

const { Text } = Typography;

export const getColumns = (
  addItem: (item: Item) => void,
  selectedItems: Record<string, Item | null>,
  checkConflict: (item: Item) => string | null,
) => [
  {
    title: "Product",
    dataIndex: "name",
    key: "name",
    render: (text: string, record: Item) => (
      <Space size="middle">
        <Image
          src={record.image}
          width={60}
          height={60}
          className="rounded-md object-cover border"
          fallback={environment.fallback_image_60}
        />
        <div className="flex flex-col">
          <Link to={`/product/${record.id}`}>
            <Text strong className="text-blue-600 hover:underline">
              {text}
            </Text>
          </Link>
          {record.brand && <Text type="secondary">{record.brand}</Text>}
        </div>
      </Space>
    ),
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    render: (price: number) => (
      <Text strong className="text-green-600">
        ${price.toLocaleString()}
      </Text>
    ),
    sorter: (a: { price: number }, b: { price: number }) => a.price - b.price,
    width: 120,
  },
  {
    title: "Action",
    key: "action",
    align: "center" as const,
    width: 150,
    render: (_: null, record: Item) => {
      // 1. هل القطعة مختارة بالفعل؟
      const isSelected = selectedItems[record.category]?.id === record.id;

      // 2. هل هناك تعارض مع قطعة أخرى؟
      const conflictMessage = checkConflict(record);
      const isDisabled = !!conflictMessage && !isSelected;

      return (
        <Space direction="vertical" size={0}>
          <Button
            type={isSelected ? "default" : "primary"}
            icon={isSelected ? null : <PlusOutlined />}
            onClick={() => addItem(record)}
            disabled={isDisabled} // تعطيل الزر إذا وجد تعارض
            danger={isSelected} // تلوين الزر بالأحمر إذا كان مختاراً (للحذف مثلاً)
          >
            {isSelected ? "Unselect" : "Add"}
          </Button>

          {/* إظهار رسالة التعارض تحت الزر إن وجدت */}
          {isDisabled && (
            <Text type="danger" style={{ fontSize: "10px", display: "block" }}>
              Incompatible
            </Text>
          )}
        </Space>
      );
    },
  },
  // {
  //   title: "Action",
  //   key: "action",
  //   align: "center" as const,
  //   width: 150,
  //   render: (_: null, record: Item) => (
  //     <Button
  //       type="primary"
  //       icon={<PlusOutlined />}
  //       onClick={() => addItem(record)}
  //     >
  //       Add
  //     </Button>
  //   ),
  // },
];
