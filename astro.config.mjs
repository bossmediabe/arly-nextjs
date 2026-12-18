// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Pages are prerendered (static). Only the routes under src/pages/api opt out with
// `export const prerender = false` and run on the Node server (forms, AI tools).
export default defineConfig({
  site: "https://arlyconstruct.be",
  output: "static",
  // Vercel sets VERCEL=1 during its builds; everywhere else (Hostinger) we build a Node server.
  adapter: process.env.VERCEL ? vercel() : node({ mode: "standalone" }),
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: "nl", locales: { nl: "nl-BE", fr: "fr-BE", en: "en" } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true },
});
