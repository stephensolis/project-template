import tailwindcss from "@tailwindcss/vite";
import basicSsl from "@vitejs/plugin-basic-ssl";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss(), basicSsl()],
  resolve: {
    tsconfigPaths: true
  },
  server: {
    port: Number(process.env["FRONTEND_PORT"]) || 14000,
    strictPort: true,
    cors: false,
    proxy: {
      "/api": {
        target: `http://127.0.0.1:${process.env["BACKEND_PORT"]}`,
        rewrite: (path) => path.replace(/^\/api/, "")
      }
    }
  },
  test: {
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    globals: true,
    environment: "happy-dom",
    setupFiles: ["@testing-library/jest-dom/vitest"],
    css: true,
    execArgv: ["--no-experimental-webstorage"],
    mockReset: true
  }
});
