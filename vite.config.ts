/// <reference types="vite/client" />
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Leitet alle Anfragen mit /api an das Backend weiter
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        // secure: false,
        // rewrite: path => path.replace(/^\/api/, '')
      },
    },
  },
});
