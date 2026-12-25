// @ts-check
import { existsSync } from "node:fs";
import { rename, rmdir } from "node:fs/promises";
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/**
 * Cloudflare serves the closest `404.html`, but Astro only writes that name at
 * the root: the English one comes out as `en/404/index.html`. The build fails if
 * that file is not there.
 *
 * @returns {import("astro").AstroIntegration}
 */
function localized404() {
  return {
    name: "localized-404",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const source = new URL("en/404/index.html", dir);
        if (!existsSync(source)) {
          throw new Error(
            "localized-404: en/404/index.html was not generated. This " +
              'integration needs `build.format: "directory"` (the default).',
          );
        }
        await rename(source, new URL("en/404.html", dir));
        await rmdir(new URL("en/404/", dir));
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  // Used to build absolute URLs: canonical, hreflang, sitemap and social cards.
  // The domain is also written in public/robots.txt (Sitemap:): change both.
  site: "https://maur025.dev",
  integrations: [
    // No `i18n` option: it does not know the translated segments, and the
    // hreflang links of each page already pair the languages
    sitemap({ filter: (page) => !/\/404\/?$/.test(page) }),
    localized404(),
  ],
  // Spanish is the default language and has no URL prefix; English lives under /en/
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false },
  },
  // Fonts are downloaded at build time and served from our own domain
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      weights: [500, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: [400, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["monospace"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    // references/ is planning material only: keep it out of the dev watcher
    server: { watch: { ignored: ["**/references/**"] } },
  },
});
