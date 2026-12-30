import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { SITE } from './src/site.config.mjs';
// Last-changed date for each article, read from its own header.
const changed = {};
for (const [dir, base] of [['src/content/posts', ''], ...fs.readdirSync('src/content/i18n').map((l) => [`src/content/i18n/${l}`, `/${l}`])])
  for (const f of fs.readdirSync(dir)) { const t = fs.readFileSync(`${dir}/${f}`, 'utf8'), d = t.match(/^updatedDate: (\S+)/m) ?? t.match(/^pubDate: (\S+)/m); changed[`${base}/${f.replace(/\.md$/, '')}/`] = d[1]; }
export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: false,
  integrations: [sitemap({ filter: (p) => !p.includes('/404'), serialize: (i) => { const d = changed[new URL(i.url).pathname]; if (d) i.lastmod = d; return i; } })],
  markdown: { shikiConfig: { theme: 'github-light-high-contrast', wrap: true } },
});
