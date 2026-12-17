import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project and language: src/content/projects/<en|pt>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** File name shown in window title bars and the projects/ folder. */
    file: z.string(),
    summary: z.string(),
    /** Picture in the project's window. 'file' is a plain document icon for projects with no art yet. */
    icon: z.enum(['tinta', 'texture', 'file']).default('file'),
    /** Featured projects show in the projects/ window on the home page, by order, three at most. */
    featured: z.boolean().default(false),
    order: z.number(),
    /** Hidden from every list and gets no page, until it is ready to show. */
    draft: z.boolean().default(false),
    stack: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

export const collections = { projects };
