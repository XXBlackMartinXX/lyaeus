import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// LYÆUS — Vite config. Plain React SPA with client-side routing.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
});
