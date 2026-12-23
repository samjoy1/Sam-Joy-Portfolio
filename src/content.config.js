import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const colour = z.string().regex(/^#[0-9a-f]{6}$/i);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      summary: z.string(),
      credit: z.string(),
      link: z.object({ url: z.string(), text: z.string() }).optional(),
      picture: image(),
      pictureAlt: z.string(),
      tilt: z.number(),
      colours: z.object({ background: colour, title: colour, text: colour }),
    }),
});

export const collections = { projects };
