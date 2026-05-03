import { Badge, Button, Drawer } from "antd";
import SummaryPanel from "../../summary/SummaryPanel";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useItemCount } from "../../../store/selectors";
import { useMobile } from "../../../hooks/use-mobile";

export default function ShoppingCartSidebar() {
  const [visible, setVisible] = useState(false);

  const count = useItemCount();
  const isMobile = useMobile();

  return (
    <>
      <Badge count={count} size="small">
        <Button
          onClick={() => setVisible(true)}
          className="p-2 rounded-xl hover:bg-muted transition cursor-pointer"
        >
          <ShoppingCartOutlined style={{ fontSize: 20 }} />
        </Button>
      </Badge>

      <Drawer
        title="Build Summary"
        placement="right"
        onClose={() => setVisible(false)}
        open={visible}
        width={isMobile ? "80%" : "30%"}
        styles={{ body: { padding: 0 } }}
        destroyOnClose
      >
        <SummaryPanel />
      </Drawer>
    </>
  );
}
