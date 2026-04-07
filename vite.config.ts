import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [solid()],
  server: {
    allowedHosts: ["romeo-isoelectric-jenniffer.ngrok-free.dev"],
  },
});
