import { Row, Col, Card, Skeleton, Table } from "antd";
import { useMobile } from "../../hooks/use-mobile";

export const CategorySkeleton = () => {
  const isMobile = useMobile();
  if (isMobile) {
    return (
      <Row gutter={[16, 16]}>
        {[...Array(4)].map((_, i) => (
          <Col key={i} xs={24}>
            <Card>
              <Skeleton active avatar />
            </Card>
          </Col>
        ))}
      </Row>
    );
  }

  return (
    <Card className="rounded-xl">
      <Table
        dataSource={[...Array(5)].map((_, i) => ({ id: i }))}
        pagination={false}
        columns={[
          {
            title: "Product",
            render: () => <Skeleton.Input active size="small" />,
          },
          {
            title: "Brand",
            render: () => <Skeleton.Input active size="small" />,
          },
          {
            title: "Price",
            render: () => <Skeleton.Input active size="small" />,
          },
          {
            title: "Action",
            render: () => <Skeleton.Button active size="small" />,
          },
        ]}
      />
    </Card>
  );
};
