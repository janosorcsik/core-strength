import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5174,
    // Serve only files the app references (Vite's next-major default).
    fs: { strict: "extended", allow: [] },
  },
  preview: {
    port: 4174,
  },
});
