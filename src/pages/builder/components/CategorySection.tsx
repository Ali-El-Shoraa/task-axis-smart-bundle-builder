import { Row, Col, Typography } from "antd";
import type { Item } from "../../../types";
import ItemCard from "./ItemCard";

const { Title } = Typography;

type CategorySectionProps = {
  category: string;
  items: Item[];
};

export default function CategorySection({
  category,
  items,
}: CategorySectionProps) {
  return (
    <div style={{ marginBottom: 24 }}>
      <Title level={4}>{category}</Title>

      <Row gutter={[16, 16]}>
        {items.map((item) => (
          <Col xs={24} sm={12} md={8} key={item.id}>
            <ItemCard item={item} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
