import { Card, Tag, Button, Image, Typography, Space } from "antd";
import {
  ShoppingOutlined,
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { environment } from "../../../environment/environment";
import { theme } from "antd";
import type { Item } from "../../../types";

const { Text } = Typography;

type Props = {
  row: { item: Item; category: string };
  onRemove: (category: string) => void;
};

export const BuilderMobileCard = ({ row, onRemove }: Props) => {
  const navigate = useNavigate();
  const { token } = theme.useToken();

  return (
    <Card
      hoverable
      className="shadow-sm transition-all"
      style={{
        borderRadius: "12px",
        border: `1px solid ${token.colorBorderSecondary}`,
      }}
      styles={{ body: { padding: "16px" } }}
    >
      <div className="flex justify-between items-start mb-4">
        <Space direction="vertical" size={0}>
          <Text
            type="secondary"
            style={{ fontSize: "12px", textTransform: "uppercase" }}
          >
            Category
          </Text>
          <Text strong style={{ fontSize: "16px" }}>
            {row.category}
          </Text>
        </Space>

        {row.item && (
          <Tag
            color="geekblue"
            style={{ borderRadius: "4px", fontWeight: "bold" }}
          >
            ${row.item.price}
          </Tag>
        )}
      </div>

      {!row.item ? (
        <Button
          type="dashed"
          block
          icon={<ShoppingOutlined />}
          style={{ height: "45px", borderRadius: "8px" }}
          onClick={() => navigate(`/category/${row.category}`)}
        >
          Select {row.category}
        </Button>
      ) : (
        <div className="flex items-center gap-4">
          <Image
            src={row.item?.image}
            width={70}
            height={70}
            preview={false}
            className="rounded-lg object-cover"
            fallback={environment.fallback_image_60}
          />

          <div className="flex-1 flex flex-col gap-2">
            <Link
              to={`/product/${row.item.id}`}
              className="font-medium truncate block"
              style={{ color: token.colorLink, maxWidth: "150px" }}
            >
              {row.item.name}
            </Link>

            <div className="flex gap-2">
              <Button
                size="small"
                type="default"
                icon={<EyeOutlined />}
                onClick={() => navigate(`/product/${row.item.id}`)}
              >
                View
              </Button>
              <Button
                size="small"
                danger
                type="text"
                icon={<DeleteOutlined />}
                onClick={() => onRemove(row.category)}
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};
