import rss from '@astrojs/rss';
import { SITE } from '../site.config.mjs';
import { getPosts } from '../lib';
export const GET = async (ctx) => rss({ title: SITE.name, description: SITE.description, site: ctx.site, items: (await getPosts()).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/${p.id}/` })) });
