import { defineCollection, z } from "astro:content";
import { CONTENT_INTEREST_IDS } from "@lib/wheel";

const interests = z
  .array(z.enum(CONTENT_INTEREST_IDS))
  .default(["cybersecurity"]);

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    lang: z.enum(["en", "fr"]).default("en"),
    interests,
  }),
});

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
    lang: z.enum(["en", "fr"]).default("en"),
    featured: z.boolean().default(true),
    interests,
  }),
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    lang: z.enum(["en", "fr"]).default("en"),
    interests,
  }),
});

export const collections = { blog, work, projects };
