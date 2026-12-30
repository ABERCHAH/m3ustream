import { getCollection } from 'astro:content';
export const getPosts = async () => (await getCollection('posts', ({ data }) => !data.draft))
  .sort((a, b) => +b.data.pubDate - +a.data.pubDate || a.data.order - b.data.order);
export const minutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
export const fmt = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const day = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
