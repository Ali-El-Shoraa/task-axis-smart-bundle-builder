import { Skeleton, Row, Col } from "antd";

export const ProductSkeleton = () => (
  <div className="max-w-5xl mx-auto px-6 py-10">
    <Skeleton active paragraph={{ rows: 1 }} className="mb-8 w-48" />
    <Row gutter={32}>
      <Col xs={24} md={12}>
        <Skeleton.Image className="!w-full !h-72 mb-4" active />
      </Col>
      <Col xs={24} md={12}>
        <Skeleton active title={{ width: "80%" }} paragraph={{ rows: 4 }} />
        <Skeleton.Button active size="large" block className="mt-6" />
      </Col>
    </Row>
    <div className="mt-10">
      <Skeleton active paragraph={{ rows: 6 }} />
    </div>
  </div>
);
