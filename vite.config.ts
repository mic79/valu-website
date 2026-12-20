import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    sourcemap: false,
    // Keep every asset (fonts included) as a file, so the strict Content-Security-Policy needs no data: URLs.
    assetsInlineLimit: 0,
  },
  server: {
    port: 3000,
    strictPort: false,
    host: "localhost",
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
