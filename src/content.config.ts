import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleZh: z.string(),
      tag: z.string(),
      tagZh: z.string(),
      year: z.number(),
      order: z.number(),
      collaborators: z.string().optional(),
      collaboratorsZh: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      bilingual: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      lang: z.enum(['en', 'zh']).default('zh'),
      translationKey: z.string().optional(),
      draft: z.boolean().default(false),
      cover: image().optional(),
    }),
});

export const collections = { projects, blog };
