import { Button, Tag, Image, Space } from "antd";
import { Link, type NavigateFunction } from "react-router-dom";
import { EyeOutlined, DeleteOutlined } from "@ant-design/icons";
import type { Item } from "../../../types";

export const getBuilderColumns = (
  navigate: NavigateFunction,
  removeItem: (category: string) => void,
) => [
  {
    title: "Component",
    dataIndex: "category",
    render: (cat: string) => <span className="font-semibold">{cat}</span>,
  },
  {
    title: "Selection",
    render: (_: undefined, row: { item: Item; category: string }) =>
      !row.item ? (
        <Button
          type="dashed"
          onClick={() => navigate(`/category/${row.category}`)}
        >
          + Choose {row.category}
        </Button>
      ) : (
        <Space size="middle">
          <Image src={row?.item?.image} width={40} preview={false} />
          <div>
            <Link to={`/product/${row.item.id}`} className="font-medium">
              {row.item.name}
            </Link>
            <br />
            <Tag color="blue">${row.item.price}</Tag>
          </div>
        </Space>
      ),
  },
  {
    title: "Actions",
    render: (_: undefined, row: { item: Item; category: string }) =>
      row.item && (
        <Space>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/product/${row.item.id}`)}
          >
            View
          </Button>
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => removeItem(row.category)}
          >
            Remove
          </Button>
        </Space>
      ),
  },
];
