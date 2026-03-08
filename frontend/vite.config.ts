import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // optimizeDeps: {
  //   include: ["moment/locale/ar"],
  // },
  server: {
    host: "0.0.0.0", // Allow external connections
    origin: "http://192.168.1.19:5173", // Or your ngrok domain
    strictPort: true, // Optional: for consistent dev server behavior
    cors: true, // Optional: allow CORS
  },
  plugins: [react(), tailwindcss()],
});
