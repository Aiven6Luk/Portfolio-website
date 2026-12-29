import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),          // jedno zdanie na kartę: problem + efekt
    tldr: z.array(z.string()).length(3), // problem, moja rola, efekt
    role: z.string(),
    year: z.string(),
    duration: z.string(),
    team: z.array(z.object({ role: z.string(), count: z.number().default(1), me: z.boolean().default(false) })),
    tools: z.array(z.string()),
    tags: z.array(z.string()).max(3),
    cover: z.enum(['canvas', 'tokens', 'ai', 'mobile']).default('canvas'), // rysunek zastępczy, gdy nie ma coverImage
    coverImage: image().optional(),   // prawdziwy ekran na kartę i górę case'a
    coverAlt: z.string().default(''),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]), // publiczne dema, repo
    draft: z.boolean().default(false), // true = pokazuje dopisek „fakty w trakcie weryfikacji”
    sample: z.boolean().default(false),
    listed: z.boolean().default(true), // false = nie pokazuj na liście projektów (np. mini case o stronie)
  }),
});

export const collections = { projects };
