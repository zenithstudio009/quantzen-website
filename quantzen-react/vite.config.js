import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { writeSitemapFile } from "./scripts/sitemap.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function quantzenSitemapPlugin(isSsrBuild) {
  return {
    name: "quantzen-sitemap-generator",
    closeBundle() {
      if (!isSsrBuild) {
        writeSitemapFile(path.resolve(__dirname, "dist"));
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), quantzenSitemapPlugin(isSsrBuild)],
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
  preview: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes("node_modules/three")) return "vendor-three";
              if (id.includes("node_modules/lucide-react")) return "vendor-icons";
              if (
                id.includes("node_modules/react/") ||
                id.includes("node_modules/react-dom/") ||
                id.includes("node_modules/react-router-dom/")
              ) {
                return "vendor-react";
              }
              return undefined;
            },
          },
        },
      },
}));
