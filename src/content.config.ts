import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { noteCategories } from './lib/site';

const entrySchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  date: z.iso.date(),
  draft: z.boolean().default(false),
});

export const collections = {
  notes: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
    schema: entrySchema.extend({ category: z.enum(noteCategories) }),
  }),
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: entrySchema,
  }),
  essays: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
    schema: entrySchema,
  }),
  timeline: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/timeline' }),
    schema: entrySchema,
  }),
};

