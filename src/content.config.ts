import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content lives in Markdown / MDX files; shared structured data stays in YAML.
 *
 * - `pages`  — the copy and prose for every route (home, about, cv, resume,
 *              404, blog index, projects, certificates, certifications,
 *              documentations, podcasts, videos).
 * - `blog`   — one MDX file per article, with components embedded inline.
 *
 * Shared lists that drive many pages (site nav, projects, certificates,
 * certifications) keep living in `src/config/*.yaml`.
 */
const pages = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
	// Permissive schema: each page has its own frontmatter shape.
	schema: z.object({}).passthrough(),
});

const blog = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
	schema: z.object({
		category: z.string(),
		title: z.string(),
		read: z.string(),
		date: z.string(),
		excerpt: z.string(),
		order: z.number(),
		theme: z.string().optional(),
	}),
});

export const collections = { pages, blog };
