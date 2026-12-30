import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.config.mjs';
export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: false,
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
  markdown: { shikiConfig: { theme: 'github-light-high-contrast', wrap: true } },
});
