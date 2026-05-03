import { ConfigProvider } from "antd";
import { type ReactNode, useMemo } from "react";
import { useThemeStore } from "../store/useThemeStore";
import { darkTheme, lightTheme } from "../store/theme.store";

export const AntdProvider = ({ children }: { children: ReactNode }) => {
  const isDarkMode = useThemeStore(
    (state: { isDarkMode: boolean }) => state.isDarkMode,
  );

  const themeConfig = useMemo(
    () => ({
      algorithm: isDarkMode ? darkTheme : lightTheme,
      token: {
        colorPrimary: "#1677ff",
        borderRadius: 8,
      },
    }),
    [isDarkMode],
  );

  return (
    <ConfigProvider theme={themeConfig}>
      <div
        className={isDarkMode ? "dark-theme" : "light-theme"}
        style={{
          minHeight: "100vh",
          backgroundColor: isDarkMode ? "#141414" : "#ffffff",
          color: isDarkMode
            ? "rgba(255, 255, 255, 0.85)"
            : "rgba(0, 0, 0, 0.85)",
          transition: "background-color 0.3s ease, color 0.3s ease",
        }}
      >
        {children}
      </div>
    </ConfigProvider>
  );
};
