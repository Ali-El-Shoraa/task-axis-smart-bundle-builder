import {
  Button,
  Tag,
  Typography,
  Image,
  Breadcrumb,
  Descriptions,
  Alert,
  Space,
  Tooltip,
  theme,
} from "antd";
import {
  ArrowLeftOutlined,
  ShoppingCartOutlined,
  CloseCircleOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { environment } from "../../environment/environment";
import { useProductLogic } from "./useProductLogic";
import { ProductSkeleton } from "../../components/skeleton/ProductSkeleton";
import { SEO } from "../../components/SEO";
import { Link } from "react-router-dom";

const { Title, Text, Paragraph } = Typography;

export default function ProductPage() {
  const { item, isLoading, isSelected, compatibility, handleAction, navigate } =
    useProductLogic();
  const { token } = theme.useToken();

  if (isLoading) return <ProductSkeleton />;
  if (!item) return <div className="text-center mt-20">Product not found</div>;

  return (
    <>
      <SEO title={item.name} description={item.name} />
      <div className="pb-10">
        <div className="flex items-center gap-4 mb-6">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
            className="hover:bg-gray-100 rounded-full"
          />
          <Breadcrumb
            className="m-0"
            items={[
              {
                title: (
                  <Link to="/">
                    <HomeOutlined />
                  </Link>
                ),
              },
              {
                title: (
                  <Link to={`/category/${item.category}`}>{item.category}</Link>
                ),
              },
              { title: <span className="font-semibold">{item.name}</span> },
            ]}
          />
        </div>

        {/* Main Info Card */}
        <div
          className="grid md:grid-cols-2 gap-8 p-6 rounded-2xl shadow-sm border"
          style={{
            backgroundColor: token.colorBgContainer,
            borderColor: token.colorBorderSecondary,
          }}
        >
          <div className="flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden p-4">
            <Image
              src={item.image}
              alt={item.name}
              className="object-contain h-72"
              fallback={environment.fallback_image_450}
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <Space className="mb-2">
                <Tag color="processing">{item.category}</Tag>
                {item.brand && <Tag>{item.brand}</Tag>}
              </Space>
              <Title level={2} className="!mt-2">
                {item.name}
              </Title>
              <Paragraph type="secondary" className="text-base">
                High-quality {item.category.toLowerCase()} component for your
                custom build.
              </Paragraph>
            </div>

            <div className="mt-4">
              <div className="flex items-baseline gap-2 mb-4">
                <Text className="text-3xl font-bold text-blue-600">
                  ${item.price}
                </Text>
                <Text type="secondary" className="text-lg">
                  / piece
                </Text>
              </div>

              {compatibility && (
                <Alert
                  type={
                    compatibility.status === "compatible" ? "success" : "error"
                  }
                  message={compatibility.message}
                  icon={<compatibility.icon />}
                  showIcon
                  className="!mb-4"
                />
              )}

              <Tooltip
                title={
                  !isSelected && compatibility?.status !== "compatible"
                    ? "Incompatible item"
                    : ""
                }
              >
                <Button
                  type="primary"
                  size="large"
                  block
                  danger={isSelected}
                  icon={
                    isSelected ? (
                      <CloseCircleOutlined />
                    ) : (
                      <ShoppingCartOutlined />
                    )
                  }
                  onClick={handleAction}
                  disabled={
                    !isSelected && compatibility?.status !== "compatible"
                  }
                  className="h-12 text-lg rounded-lg"
                >
                  {isSelected ? "Remove from Build" : "Add to Build"}
                </Button>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <div
          className="mt-8 p-6 rounded-2xl border"
          style={{
            backgroundColor: token.colorBgContainer,
            borderColor: token.colorBorderSecondary,
          }}
        >
          <Title level={3} className="mb-6">
            Specifications
          </Title>
          <Descriptions
            bordered
            column={{ xs: 1, md: 2 }}
            labelStyle={{
              fontWeight: 600,
              backgroundColor: token.colorFillAlter,
            }}
          >
            <Descriptions.Item label="Category">
              {item.category}
            </Descriptions.Item>
            <Descriptions.Item label="Brand">
              {item.brand || "—"}
            </Descriptions.Item>
            <Descriptions.Item label="Model">{item.name}</Descriptions.Item>
            <Descriptions.Item label="Price">${item.price}</Descriptions.Item>
          </Descriptions>
        </div>
      </div>
    </>
  );
}
