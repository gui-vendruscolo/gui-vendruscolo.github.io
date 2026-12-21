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
    icon: z.enum(['tinta', 'texture', 'web', 'file']).default('file'),
    /**
     * Optional cover under public/, in place of the icon. Either a picture ('projects/x/cover.png')
     * or a looping clip without sound: WebM is tried first, MP4 is the fallback, and the poster is a
     * still from the clip, shown while it loads and instead of it when motion is reduced.
     */
    cover: z
      .union([
        z.string(),
        z.object({
          webm: z.string(),
          mp4: z.string(),
          poster: z.string(),
          width: z.number(),
          height: z.number(),
          /** What the clip shows, read out on the project page. */
          alt: z.string(),
        }),
      ])
      .optional(),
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
