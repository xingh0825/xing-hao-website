import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.xinghao.me',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !/\/resume\/?$/.test(page),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
    },
  },
});
