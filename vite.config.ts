import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  base: "/telecom-15600-study/",
  plugins: [react()],
  resolve: { alias: { "grok/canvas": fileURLToPath(new URL("./src/grok-canvas.tsx", import.meta.url)) } },
  build: { chunkSizeWarningLimit: 4000, target: "es2020" },
});
