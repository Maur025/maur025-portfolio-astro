// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    // references/ is planning material only: keep it out of the dev watcher
    server: { watch: { ignored: ["**/references/**"] } },
  },
});
