import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: z.object({
    draft: z.boolean().default(true),
    scope: z.string().min(1).max(160).optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(240),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(['engineering', 'embedded', 'product']),
    tags: z.array(z.string().min(1).max(32)).max(8).default([]),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

const lab = defineCollection({
  loader: glob({ base: './src/content/lab', pattern: '**/*.mdx' }),
  schema: z.object({
    draft: z.boolean().default(true),
  }),
});

export const collections = { projects, writing, lab };
