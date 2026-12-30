import { getCollection } from 'astro:content';
import { LANGS, SLUGS } from './i18n.mjs';
export const getPosts = async () => (await getCollection('posts', ({ data }) => !data.draft))
  .sort((a, b) => +b.data.pubDate - +a.data.pubDate || a.data.order - b.data.order);
export const minutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
export const fmt = (d: Date, locale = 'en-US') => d.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const day = (d: Date, locale = 'en-US') => d.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
// Translated posts borrow topic, first date and reading time from the English original.
export const getTranslated = async (lang: string) => {
  const en = await getPosts(), tr = await getCollection('i18n', (e) => e.id.startsWith(`${lang}/`));
  return tr.map((entry) => { const id = entry.id.slice(lang.length + 1), o = en.find((p) => p.id === id); if (!o) throw new Error(`No English original for ${entry.id}`); return { id, entry, min: minutes(o.body), data: { ...entry.data, topic: o.data.topic, pubDate: o.data.pubDate } }; })
    .sort((a, b) => SLUGS.indexOf(a.id) - SLUGS.indexOf(b.id));
};
export const langsOf = async (id: string) => { const all = await getCollection('i18n'); return Object.keys(LANGS).filter((l) => l === 'en' || all.some((e) => e.id === `${l}/${id}`)); };
