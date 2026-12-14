// Project History entries: one Markdown file per entry in src/content/history/ (edited in Pages CMS).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const history = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    sortDate: z.coerce.date(),
    stage: z.coerce.string(),
    special: z.enum(['none', 'runs', 'compare', 'neck']).default('none'),
    placeholder: z.boolean().default(false),
    figures: z.array(z.object({ image: z.string(), alt: z.string().default(''), caption: z.string().optional() })).nullish(),
    figuresWidth: z.coerce.number().nullish(),
    videos: z.array(z.string()).nullish(),
  }),
});

export const collections = { history };
