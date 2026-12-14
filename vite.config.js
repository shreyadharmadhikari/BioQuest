import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  server: {
    proxy: {
      "/inaturalist-api": {
        target: "https://api.inaturalist.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/inaturalist-api/, ""),
      },
      "/eol-api": {
        target: "https://eol.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/eol-api/, ""),
      },
      "/wikiData-api": {
        target: "https://www.wikidata.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/wikiData-api/, ""),
      },
      "/wikiDataQuery-api": {
        target: "https://query.wikidata.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/wikiDataQuery-api/, ""),
      },
    },
  },
});
