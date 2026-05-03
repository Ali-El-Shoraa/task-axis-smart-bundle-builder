import {
  Card,
  Typography,
  Space,
  Divider,
  Tag,
  Button,
  Empty,
  Row,
  Col,
  Progress,
  theme,
} from "antd";
import {
  ShoppingCartOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { calculateTotal } from "../../utils/calculateTotal";
import { useBuilderStore } from "../../store/builder.store";
import { memo } from "react";

const { Title, Text } = Typography;
const BUDGET_LIMIT = 1000;

export default memo(function SummaryPanel() {
  const { removeItem } = useBuilderStore();
  const history = useBuilderStore((s) => s.history.present);
  const { token } = theme.useToken();
  const selectedEntries = Object.entries(history).filter(
    ([, item]) => item !== null,
  );
  const total = calculateTotal(history);
  const usedPercentage = (total / BUDGET_LIMIT) * 100;
  const isOverBudget = total > BUDGET_LIMIT;

  return (
    <Card
      style={{
        height: "100%", // جعل الكارت يأخذ كامل طول الشاشة أو الحاوية
        borderRadius: 0,
        border: "none",
        display: "flex",
        flexDirection: "column",
      }}
      // تأكد من ضبط bodyStyle لتوزيع العناصر عمودياً
      bodyStyle={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        padding: "16px",
        overflow: "hidden", // لمنع الكارت نفسه من عمل scroll
      }}
    >
      {/* --- السكشن العلوي (الثابت) --- */}
      <div style={{ flexShrink: 0 }}>
        <Space align="center" style={{ marginBottom: 8 }}>
          <ShoppingCartOutlined style={{ fontSize: 20, color: "#1677ff" }} />
          <Title level={4} style={{ margin: 0 }}>
            Build Summary
          </Title>
        </Space>

        <div style={{ marginBottom: 16 }}>
          <Space style={{ justifyContent: "space-between", width: "100%" }}>
            <Text type="secondary">Budget</Text>
            <Text
              strong
              style={{ color: isOverBudget ? "#ff4d4f" : "#52c41a" }}
            >
              ${total} / ${BUDGET_LIMIT}
            </Text>
          </Space>
          <Progress
            percent={Math.min(usedPercentage, 100)}
            status={isOverBudget ? "exception" : "active"}
            strokeColor={isOverBudget ? "#ff4d4f" : "#1677ff"}
            showInfo={false}
            style={{ marginTop: 4 }}
          />
        </div>
        <Divider style={{ margin: "8px 0 16px" }} />
      </div>

      {/* --- السكشن الأوسط (القابل للتمرير) --- */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: "4px", // مسافة بسيطة عشان الـ scrollbar ميزنقش الكلام
          marginBottom: "16px",
        }}
      >
        {selectedEntries.length === 0 ? (
          <Empty
            description="No components selected yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <Space direction="vertical" style={{ width: "100%" }} size="middle">
            {selectedEntries.map(([category, item]) => (
              <Card
                key={category}
                size="small"
                style={{
                  // استخدام التوكن بدلاً من الألوان الثابتة
                  background: token.colorFillAlter,
                  border: `1px solid ${token.colorBorderSecondary}`,
                  transition: "all 0.3s", // اختيار اختياري لنعومة التحول بين الثيمات
                }}
                bodyStyle={{ padding: "8px 12px" }}
              >
                <Row justify="space-between" align="middle">
                  <Col>
                    <Space direction="vertical" size={0}>
                      <Tag color="geekblue" style={{ margin: 0 }}>
                        {category}
                      </Tag>
                      {/* التكست في أنط ديزاين يغير لونه تلقائياً، لكن يمكن التأكيد عليه */}
                      <Text strong style={{ color: token.colorText }}>
                        {item!.name}
                      </Text>
                    </Space>
                  </Col>
                  <Col>
                    <Space>
                      <Text
                        strong
                        style={{ fontSize: 16, color: token.colorText }}
                      >
                        ${item!.price}
                      </Text>
                      <Button
                        type="text"
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={() => removeItem(category)}
                      />
                    </Space>
                  </Col>
                </Row>
              </Card>
            ))}
          </Space>
        )}
      </div>

      {/* --- السكشن السفلي (الثابت) --- */}
      <div style={{ flexShrink: 0, marginTop: "auto" }}>
        <Divider style={{ margin: "0 0 12px 0" }} />
        <Row justify="space-between" align="middle">
          <Col>
            <Text strong style={{ fontSize: 18 }}>
              Total
            </Text>
            {isOverBudget && (
              <div style={{ marginTop: 4 }}>
                <Tag color="error" style={{ margin: 0 }}>
                  <ExclamationCircleOutlined /> Over Budget
                </Tag>
              </div>
            )}
          </Col>
          <Col style={{ textAlign: "right" }}>
            <Text
              strong
              style={{
                fontSize: 22,
                color: isOverBudget ? "#ff4d4f" : "#1677ff",
              }}
            >
              ${total}
            </Text>
          </Col>
        </Row>
        {!isOverBudget && selectedEntries.length > 0 && (
          <Button
            type="primary"
            block
            style={{ marginTop: 16, height: "40px" }}
            icon={<CheckCircleOutlined />}
          >
            Complete Build
          </Button>
        )}
      </div>
    </Card>
  );
});
