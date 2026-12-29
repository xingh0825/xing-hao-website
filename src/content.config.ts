import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    titleZh: z.string(),
    summary: z.string(),
    summaryZh: z.string(),
    period: z.string(),
    periodZh: z.string(),
    domain: z.string(),
    domainZh: z.string(),
    role: z.string(),
    roleZh: z.string(),
    stack: z.array(z.string()).default([]),
    diagramKey: z.enum(['cad-agent-platform', 'mep-pipeline', 'floorplan-agent', 'feasibility-multi-agent']),
    order: z.number(),
    anonymized: z.boolean().default(true),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleZh: z.string(),
      tag: z.string(),
      tagZh: z.string(),
      summary: z.string().optional(),
      summaryZh: z.string().optional(),
      year: z.number(),
      displayDate: z.string().optional(),
      order: z.number(),
      tier: z.enum(['research', 'foundation', 'archive']).default('foundation'),
      listed: z.boolean().default(true),
      collaborators: z.string().optional(),
      collaboratorsZh: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      bilingual: z.boolean().default(false),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().default(''),
      category: z.enum(['tech', 'essay', 'poetry']),
      pubDate: z.coerce.date(),
      displayDate: z.string().optional(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      lang: z.enum(['en', 'zh']).default('zh'),
      location: z.string().optional(),
      translationKey: z.string().optional(),
      draft: z.boolean().default(false),
      cover: image().optional(),
    }),
});

export const collections = { cases, projects, writing };
