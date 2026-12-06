import { defineConfig } from "astro/config";
import { stripDuplicateTitle } from "./src/lib/remark-strip-title";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://astro-nano-demo.vercel.app",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [mdx(), sitemap(), tailwind()],
  markdown: {
    remarkPlugins: [stripDuplicateTitle],
  },
});
