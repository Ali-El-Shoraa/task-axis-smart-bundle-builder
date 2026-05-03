import {
  Badge,
  Breadcrumb,
  Button,
  Col,
  Drawer,
  Empty,
  Row,
  Space,
  Table,
  theme,
  Typography,
} from "antd";
import { FilterSidebar } from "./components/FilterSidebar";
import { ProductCard } from "./components/ProductCard";
import { CategorySkeleton } from "../../components/skeleton/CategorySkeleton";
import {
  ArrowLeftOutlined,
  FilterOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { useMobile } from "../../hooks/use-mobile";
import { useCategoryLogic } from "./useCategoryLogic";
import { useMemo } from "react";
import { getColumns } from "./components/ColumnsCategoryFilter";
import type { Item } from "../../types";
import { SEO } from "../../components/SEO";
import { Link, useNavigate } from "react-router-dom";

const { Title } = Typography;
export default function CategoryPage() {
  const { token } = theme.useToken();
  const isMobile = useMobile();
  const logic = useCategoryLogic();
  const navigate = useNavigate();

  const columns = useMemo(
    () =>
      getColumns(logic.handleAction, logic.selectedItems, logic.checkConflict),
    [logic.selectedItems],
  );

  const commonFilterProps = {
    search: logic.search,
    setSearch: logic.setSearch,
    selectedBrands: logic.selectedBrands,
    setSelectedBrands: logic.setSelectedBrands,
    brands: logic.brands,
    priceRange: logic.priceRange,
    setPriceRange: logic.setPriceRange,
    onClear: logic.onClear,
  };
  const categoryName = logic.name?.replace("-", " ") || "Category";

  return (
    <>
      <SEO
        title={categoryName}
        description={`Explore our collection of ${categoryName}. Find the best prices and high-quality items in this category.`}
      />

      <div
        className="flex min-h-screen"
        style={{ backgroundColor: token.colorBgLayout }}
      >
        {/* Sidebar - Desktop */}
        {!isMobile && (
          <aside
            className="w-80 sticky top-0 h-screen p-5"
            style={{
              backgroundColor: token.colorBgContainer,
              borderRight: `1px solid ${token.colorBorderSecondary}`,
            }}
          >
            <Title level={4}>
              <FilterOutlined /> Filters
            </Title>
            <FilterSidebar {...commonFilterProps} />
          </aside>
        )}

        <main className="flex-1 p-6">
          <div className="flex items-center gap-3 mb-6 bg-transparent">
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(-1)}
              className="hover:bg-white shadow-sm border"
              style={{ borderRadius: "8px" }}
            >
              {!isMobile && "Back"}
            </Button>

            <Breadcrumb
              className="capitalize"
              items={[
                {
                  title: (
                    <Link to="/">
                      <HomeOutlined />
                    </Link>
                  ),
                },
                // { title: <Link to="/categories">Categories</Link> },
                { title: <span className="font-semibold">Categories</span> },
                {
                  title: (
                    <span
                      style={{ color: token.colorPrimary, fontWeight: 600 }}
                    >
                      {categoryName}
                    </span>
                  ),
                },
              ]}
            />
          </div>

          {/* Header Section */}
          <header
            className="flex justify-between items-center flex-wrap gap-4 mb-8 p-4 rounded-lg shadow-sm"
            style={{
              backgroundColor: token.colorBgContainer,
              border: `1px solid ${token.colorBorderSecondary}`, // إضافة برواز خفيف لتعريف المساحة
            }}
          >
            <Space size="small" className="flex-1 min-w-[150px]">
              <Title
                level={isMobile ? 4 : 2} // تصغير حجم الخط قليلاً في الموبايل ليناسب المساحة
                className="!mb-0 capitalize"
                style={{
                  color: token.colorText,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis", // لإضافة نقاط (...) إذا كان الاسم طويلاً جداً
                }}
              >
                {logic.name?.replace("-", " ")}
              </Title>
              <Badge
                count={logic.filteredData.length}
                style={{ backgroundColor: token.colorPrimary }}
                // إزاحة بسيطة للـ Badge ليكون متناسقاً مع النص
                offset={[0, 2]}
              />
            </Space>

            {isMobile && (
              <Button
                icon={<FilterOutlined />}
                type="primary"
                size={isMobile ? "middle" : "large"}
                onClick={() => logic.setDrawerOpen(true)}
                style={{ borderRadius: "6px" }}
              >
                Filters
              </Button>
            )}
          </header>

          {/* Content Section */}
          {logic.isLoading ? (
            <CategorySkeleton />
          ) : logic.filteredData.length === 0 ? (
            <Empty className="mt-20" />
          ) : (
            <div className="transition-all">
              {isMobile ? (
                <Row gutter={[16, 16]}>
                  {logic.filteredData.map((item: Item) => (
                    <Col key={item?.id} xs={24} sm={12}>
                      <ProductCard
                        item={item}
                        onAdd={() => logic.handleAction(item)}
                        isSelected={
                          logic.selectedItems[item.category]?.id === item?.id
                        }
                      />
                    </Col>
                  ))}
                </Row>
              ) : (
                <div
                  className="rounded-xl overflow-hidden border shadow-sm"
                  style={{
                    backgroundColor: token.colorBgContainer,
                    borderColor: token.colorBorderSecondary,
                  }}
                >
                  <Table
                    dataSource={logic.filteredData}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 8, position: ["bottomCenter"] }}
                  />
                </div>
              )}
            </div>
          )}
        </main>

        {/* Mobile Drawer */}
        <Drawer
          title="Filters"
          open={logic.drawerOpen && isMobile}
          onClose={() => logic.setDrawerOpen(false)}
          width={300}
        >
          <FilterSidebar {...commonFilterProps} />
        </Drawer>
      </div>
    </>
  );
}
