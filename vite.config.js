import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative asset paths allow the same build to work on GitHub Pages
  // project URLs (username.github.io/repository-name/).
  base: "./scholar-coaching-center/",
  plugins: [react()],
});
