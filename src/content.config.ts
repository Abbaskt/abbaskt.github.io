import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Add a project: drop a new .md file in content/work or content/college. No layout changes needed. */

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string(),
      status: z.string(),
      live: z.url().optional(),
      cover: image(),
      coverAlt: z.string(),
      coverNote: z.string().optional(),
      /* A close-up that stays readable when small. Used on the home page, and on phones. */
      card: image().optional(),
      /* true = large panel on the home page; otherwise a compact row. */
      featured: z.boolean().default(false),
      problem: z.string(),
      built: z.string(),
      features: z.array(z.string()),
      result: z.string(),
      stack: z.array(z.string()),
      shots: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string(), phone: z.boolean().default(false) }))
        .default([]),
      enquiry: z.string(),
      /* Things still missing. Never shown on the site. */
      todo: z.array(z.string()).default([]),
    }),
});

const college = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/college' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    link: z.url(),
    linkLabel: z.string(),
    featured: z.object({ big: z.string(), small: z.string() }).optional(),
    credit: z.object({ name: z.string(), url: z.url() }).optional(),
  }),
});

export const collections = { work, college };
