// BuilderTotalCard.tsx
import { Card, Typography } from "antd";

const { Text, Title } = Typography;
export const BuilderTotalCard = ({ total }: { total: number }) => (
  <div className="flex justify-end mt-6">
    <Card className="w-full sm:w-72 shadow-md">
      <Text type="secondary" className="block">
        Total Estimation
      </Text>
      <Title level={4} style={{ margin: 0 }}>
        ${total}
      </Title>
    </Card>
  </div>
);
