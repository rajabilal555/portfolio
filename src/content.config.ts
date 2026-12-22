import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const link = z.object({ label: z.string(), url: z.string().url() });

const site = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/site' }),
  schema: z.object({
    name: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    nick: z.string(),
    email: z.string().email(),
    location: z.string().optional(),
    resume: z.string().optional(),
    since: z.number(),
    availability: z.string().optional(),
    role: z.string(),
    lede: z.string(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z.array(z.object({ name: z.string(), url: z.string().url() })),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    kind: z.enum(['job', 'education']).default('job'),
    start: z.string().optional(),
    end: z.string().optional(),
    current: z.boolean().default(false),
    stack: z.array(z.string()).default([]),
    order: z.number(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    year: z.number().optional(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    spotlight: z.boolean().default(false),
    // One real line shown as the spotlight's visual, e.g. a pull command.
    command: z.string().optional(),
    order: z.number(),
    links: z.array(link).default([]),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.json'),
  schema: z.object({ id: z.string(), name: z.string(), group: z.string() }),
});

const achievements = defineCollection({
  loader: file('src/content/achievements.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    detail: z.string(),
    year: z.string().optional(),
    metric: z.string().optional(),
    url: z.string().url().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Set when the post first appeared elsewhere, so the page can say so.
    original: z.object({ source: z.string(), url: z.string().url() }).optional(),
  }),
});

export const collections = { site, experience, projects, skills, achievements, blog };
