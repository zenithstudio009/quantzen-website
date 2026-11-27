import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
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
