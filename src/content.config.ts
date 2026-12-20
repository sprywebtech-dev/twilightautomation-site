import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Articles (WordPress posts). URL: /<slug>/. Listed on /articles/, /articles/<category>/ and /tag/<tag>/. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** <title> when different from the title (from the SEO plugin). */
      metaTitle: z.string().optional(),
      description: z.string().optional(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      categories: z.array(z.object({ name: z.string(), slug: z.string() })).default([]),
      tags: z.array(z.string()).default([]),
      image: image(),
      imageAlt: z.string().default(''),
      excerpt: z.string().optional(),
    }),
});

export const collections = { blog };
