import { Grid } from "antd";

const { useBreakpoint } = Grid;

export const useMobile = () => {
  const screens = useBreakpoint();

  const isMobile = !screens.md && (screens.sm || screens.xs || true);

  return isMobile;
};
