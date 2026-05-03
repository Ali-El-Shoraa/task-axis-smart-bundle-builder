import { Table, Card, Row, Col, Skeleton } from "antd";

export const TableSkeleton = ({ columns }: { columns: any[] }) => {
  const loadingRows = Array.from({ length: 6 }).map((_, i) => ({ key: i }));

  const skeletonColumns = columns.map((col) => ({
    ...col,
    render: () => <Skeleton.Input active size="small" block />,
  }));

  return (
    <>
      {/* Desktop Skeleton */}
      <div className="hidden md:block">
        <Table
          dataSource={loadingRows}
          columns={skeletonColumns}
          pagination={false}
        />
      </div>

      {/* Mobile Skeleton */}
      <div className="block md:hidden">
        <Row gutter={[16, 16]}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Col xs={24} key={i}>
              <Card>
                <Skeleton active />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </>
  );
};
