import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import { useMobile } from "../../hooks/use-mobile";
import Header from "../shared/header/Header";

const { Content } = Layout;

export default function MainLayout() {
  const isMobile = useMobile();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <div className="flex flex-col w-full sticky top-0 z-[1000]">
        <Header />
      </div>

      <div className="container mx-auto">
        <Content
          style={{ padding: isMobile ? "16px" : "24px", minHeight: "auto" }}
        >
          <Outlet />
        </Content>
      </div>
    </Layout>
  );
}
