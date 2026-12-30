import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().max(90),
    seoTitle: z.string().max(60),
    description: z.string().min(70).max(160),
    topic: z.enum(['start-here', 'tv-services', 'devices', 'players-playlists', 'fixes']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    order: z.number().default(99),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
// Translations: src/content/i18n/<language>/<slug>.md
const i18n = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/i18n' }),
  schema: z.object({ title: z.string().max(90), seoTitle: z.string().max(62), description: z.string().min(50).max(160), updatedDate: z.coerce.date() }),
});
export const collections = { posts, i18n };
