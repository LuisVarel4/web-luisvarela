import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectIds } from './data/types';
import { topicIds } from './data/topics';

/** Articles: src/content/blog/<lang>/<slug>.md. The same file name in both languages links the translations. */
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '{en,es}/*.md' }),
  schema: z
    .object({
      title: z.string(),
      /** Shown in Google results and in the article list */
      description: z.string().max(165),
      /** Shorter title for the browser tab and Google, when `title` is long */
      metaTitle: z.string().max(65).optional(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      /** Broad subjects, for the filter in the article list */
      topics: z.array(z.enum(topicIds)).min(1),
      /** What the cover shows, for screen readers. Draw the image first with tools/covers/render.mjs */
      cover: z.string().optional(),
      /** Links the article to a project page */
      project: z.enum(projectIds).optional(),
      /** Opens the article with this diagram from the project's page */
      diagram: z.enum(['jump', 'drag']).optional(),
      /** Drafts show up in `npm run dev` only */
      draft: z.boolean().default(false),
    })
    .refine((x) => !x.diagram || x.project, { message: '`diagram` needs `project`' }),
});

export const collections = { blog };
