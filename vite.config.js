import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from /scholar-coaching-center/.
// Keep local development at the usual Vite root path.
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  base: isGitHubActions ? "/scholar-coaching-center/" : "/",
  plugins: [react()],
});
