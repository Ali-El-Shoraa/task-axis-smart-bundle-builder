import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { QueryProvider } from "./providers/QueryProvider";
import { HelmetProvider } from "react-helmet-async";
import { AntdProvider } from "./providers/AntdProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <QueryProvider>
        <AntdProvider>
          <App />
        </AntdProvider>
      </QueryProvider>
    </HelmetProvider>
  </StrictMode>,
);
