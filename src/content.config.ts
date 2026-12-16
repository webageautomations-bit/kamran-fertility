import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    category: z.string(),
    readingTime: z.string().optional(),
    cover: z.string(),
  }),
});

// CMS-editable service landing pages (treatments, assessments, tests).
// Rendered through ServiceLanding.astro by src/pages/services/[...slug].astro.
const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(), // SEO <title>
    description: z.string(), // meta description
    slug: z.string(), // full path under /services/, e.g. "fertility-treatment/erectile-dysfunction-treatment"
    breadcrumbLabel: z.string(),
    eyebrow: z.string(),
    h1: z.string(),
    lead: z.string().optional().default(""),
    sub: z.string().optional().default(""),
    badges: z.array(z.object({ icon: z.string(), label: z.string() })).optional().default([]),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).optional().default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional().default([]),
    urdu: z.string().optional(),
    reviewed: z.string().optional(),
    reviewedLabel: z.string().optional(),
    aboutName: z.string().optional(),
    ctaHeading: z.string().optional(),
    ctaBody: z.string().optional(),
    related: z.array(z.object({ label: z.string(), href: z.string() })).optional().default([]),
    waText: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { resources, services };
