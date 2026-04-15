import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set base to "./" for GitHub Pages (works for both root and subdirectory deploys)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
