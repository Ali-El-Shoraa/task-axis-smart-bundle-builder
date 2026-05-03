import { Switch, Typography } from "antd";
import { SunOutlined, MoonOutlined } from "@ant-design/icons";
import { useThemeStore } from "../../../store/useThemeStore";
import { memo } from "react";
import { useMobile } from "../../../hooks/use-mobile";

const { Text } = Typography;

export const ThemeToggle = memo(() => {
  const isDarkMode = useThemeStore(
    (state: { isDarkMode: boolean }) => state.isDarkMode,
  );
  const toggleTheme = useThemeStore(
    (state: { toggleTheme: () => void }) => state.toggleTheme,
  );
  const isMobile = useMobile();

  return (
    <div className="flex items-center gap-2">
      {isMobile && (
        <SunOutlined style={{ color: isDarkMode ? "#595959" : "#faad14" }} />
      )}

      <Switch
        checked={isDarkMode}
        onChange={toggleTheme}
        checkedChildren={<MoonOutlined />}
        unCheckedChildren={<SunOutlined />}
        className="shadow-sm"
      />

      {!isMobile && (
        <>
          <MoonOutlined style={{ color: isDarkMode ? "#177ddc" : "#595959" }} />
          <Text strong className="ml-2 min-w-[40px]">
            {isDarkMode ? "Dark" : "Light"}
          </Text>
        </>
      )}
    </div>
  );
});
