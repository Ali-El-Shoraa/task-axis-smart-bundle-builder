import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import sitemap from "vite-plugin-sitemap";
import { fetchSitemapRoutes } from "./scripts/sitemap-utils";

const allRoutes = await fetchSitemapRoutes();
// const isBuild = process.argv.some(
//   (arg) => arg === "build" || arg.endsWith("/build") || arg.endsWith("\\build")
// );

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    sitemap({
      hostname: "http://localhost:5173",
      generateRobotsTxt: true,
      dynamicRoutes: allRoutes,
      outDir: "dist",
    }),
  ],
  build: {
    // minify: "esbuild",
    chunkSizeWarningLimit: 1000,
  },
  // esbuild: {
  //     drop: (isBuild ? ["console", "debugger"] : []) as ("console" | "debugger")[],
  //   },
});
