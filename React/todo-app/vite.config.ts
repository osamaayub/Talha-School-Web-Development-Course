import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative asset paths, so the build works from any subfolder.
  base: "./",
  // Committed to git: GitHub Pages serves this folder as it is.
  build: { outDir: "live" },
  plugins: [react(), tailwindcss()],
});
