import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		url: z.string().url(),
		tech: z.array(z.string()),
		highlights: z.array(z.string()).optional(),
		featured: z.boolean().default(false),
		order: z.number().optional(),
	}),
});

const blog = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		date: z.date(),
		summary: z.string().optional(),
	}),
});

export const collections = { projects, blog };
