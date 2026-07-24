import { defineCollection, z } from 'astro:content';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum([
    'country-guides',
    'university-profiles',
    'scholarships',
    'student-visas',
    'degree-guides',
    'student-life',
    'admissions-guides',
    'application-resources',
    'rankings',
    'study-costs',
    'accommodation',
    'programs',
  ]),
  author: z.string(),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  featuredImage: z.string(),
  imageSource: z.string(),
  imageLicense: z.string(),
  imageAttribution: z.string().optional(),
  readingTime: z.number(),
  tags: z.array(z.string()),
  country: z.string().optional(),
  university: z.string().optional(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  references: z.array(z.object({ title: z.string(), url: z.string() })).optional(),
  deadlines: z.array(z.object({ label: z.string(), date: z.string() })).optional(),
  draft: z.boolean().default(false),
});

const articles = defineCollection({
  type: 'content',
  schema: articleSchema,
});

export const collections = { articles };
