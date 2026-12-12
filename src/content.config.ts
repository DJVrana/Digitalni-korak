import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ID = putanja datoteke bez ekstenzije, npr. 'hr/chatgpt-za-pocetnike' (polje `slug` je samo URL).
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

/*
 * Sadržaj je organiziran po jezicima: src/content/<kolekcija>/<hr|en>/<ključ>.md
 * Ista datoteka (isti ključ) u obje mape = ista edukacija / paket / članak na dva jezika.
 * Polje `slug` određuje URL na pojedinom jeziku (SEO), pa HR i EN mogu imati različite adrese.
 * Ovu strukturu koristi i CMS (public/admin/config.yml).
 */

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses', generateId }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    category: z.enum(['ai-basics', 'business', 'web', 'design']),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    durationHours: z.number().default(2),
    price: z.number().nullable().default(null),
    popular: z.boolean().default(false),
    order: z.number().default(100),
    outcomes: z.array(z.string()).default([]),
    program: z.array(z.string()).default([]),
    forWhom: z.array(z.string()).default([]),
    prerequisites: z.array(z.string()).default([]),
    sessions: z
      .array(z.object({ date: z.coerce.date(), time: z.string(), seats: z.number().int().min(0).nullable().optional(), note: z.string().optional() }))
      .default([]),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const packages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/packages', generateId }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    audience: z.string(),
    goal: z.string(),
    courses: z.array(z.string()).min(1),
    price: z.number().nullable().default(null),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog', generateId }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['chatgpt-savjeti', 'ai-alati', 'ai-za-poduzetnike', 'digitalne-vjestine', 'novosti', 'vodici']),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    /** Ključevi edukacija koje se preporučuju na kraju članka (npr. 'chatgpt-za-pocetnike'). */
    courses: z.array(z.string()).default([]),
    seoTitle: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { courses, packages, blog };
