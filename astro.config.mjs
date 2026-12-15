import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import vue from "@astrojs/vue";
import { defineConfig } from "astro/config";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import unocss from "unocss/astro";
import vesper from "./vesper-theme.json" with { type: "json" };

// https://astro.build/config
export default defineConfig({
  site: "https://johnbakhmat.dev",
  output: "static",
  integrations: [unocss(), mdx(), sitemap(), vue(), svelte()],
  markdown: {
    rehypePlugins: [rehypeAutolinkHeadings],
    shikiConfig: {
      theme: vesper,
    },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  redirects: {
    "/tools": "/uses",
  },
});
