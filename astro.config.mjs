// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/config/site.mjs";

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // output: "static" is the default - pages are static unless they export prerender = false
  integrations: [
    react(),
    icon(),
    mdx(),
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Vite 8's default CSS minifier. Kept explicit so production CSS
      // stays on Lightning CSS if that default changes again.
      cssMinify: "lightningcss",
      // Oxc is Vite 8's default JavaScript minifier and replaces Terser.
      // dropConsole keeps the previous production behavior of stripping logs.
      rolldownOptions: {
        output: {
          minify: {
            compress: {
              dropConsole: true,
              dropDebugger: true,
            },
          },
        },
      },
    },
  },
  build: {
    inlineStylesheets: "auto",
    assets: "_assets",
  },
  // Astro 7's default is "jsx", which removes spaces between inline elements.
  // HTML-aware compression keeps the spacing this template was written with.
  compressHTML: true,
  image: {
    domains: [],
    remotePatterns: [],
  },
});
