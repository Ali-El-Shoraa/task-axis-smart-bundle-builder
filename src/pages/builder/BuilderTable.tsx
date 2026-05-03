import { Table, Button, Row, Col } from "antd";
import { useNavigate } from "react-router-dom";
import { useBuilderStore } from "../../store/builder.store";
import { FilePdfOutlined } from "@ant-design/icons";
import { useMemo } from "react";
import { getBuilderColumns } from "./components/columns";
import { useBuilderTableLogic } from "./useBuilderTableLogic";
import UndoRedoControls from "../../components/shared/UndoRedoControls";
import { BuilderTotalCard } from "./components/BuilderTotalCard";
import { BuilderMobileCard } from "./components/BuilderMobileCard";
import { TableSkeleton } from "../../components/skeleton/TableSkeleton";
import type { Item } from "../../types";
import { SEO } from "../../components/SEO";

export default function BuilderTable() {
  const navigate = useNavigate();
  const removeItem = useBuilderStore((s) => s.removeItem);
  const { rows, total, isLoading, exportPDF } = useBuilderTableLogic();

  const columns = useMemo(
    () => getBuilderColumns(navigate, removeItem),
    [navigate, removeItem],
  );

  return (
    <>
      <SEO
        title={"product.name"}
        description={"product.description"}
        // image={product.image}
      />

      <div className="">
        {/* 1. Header Actions */}
        <div className="flex justify-between mb-4">
          <UndoRedoControls isLoading={isLoading} />
          <Button
            type="primary"
            icon={<FilePdfOutlined />}
            onClick={exportPDF}
            disabled={isLoading}
          >
            Export PDF
          </Button>
        </div>

        {/* 2. Main Content (Loading or Data) */}
        {isLoading ? (
          <TableSkeleton columns={columns} />
        ) : (
          <>
            {/* Desktop View */}
            <div className="hidden md:block">
              <Table
                dataSource={rows as []}
                columns={columns}
                pagination={false}
              />
            </div>

            {/* Mobile View */}
            <div className="block md:hidden">
              <Row gutter={[16, 16]}>
                {rows.map((row, i) => (
                  <Col xs={24} key={i}>
                    <BuilderMobileCard
                      row={row as { item: Item; category: string }}
                      onRemove={removeItem}
                    />
                  </Col>
                ))}
              </Row>
            </div>

            {/* 3. Summary Footer */}
            <BuilderTotalCard total={total} />
          </>
        )}
      </div>
    </>
  );
}
