import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// Short bilingual text. Long text uses one file per language instead.
const localized = z.object({ es: z.string(), en: z.string() });

const skills = defineCollection({
  loader: file("src/data/skills.json"),
  schema: z.object({
    name: z.string(),
    logo: z.string(), // monogram id for now; SVG id later
    category: z.enum(["language", "framework", "tool", "infra"]),
    onShelf: z.boolean().default(false),
    summary: localized,
  }),
});

// Language comes from the folder: src/content/projects/<lang>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160),
      stack: z.array(reference("skills")),
      cover: image(),
      repo: z.url().optional(),
      demo: z.url().optional(),
      caseStudy: z.boolean().default(false),
      featured: z.boolean().default(false),
      order: z.number(),
    }),
});

const profile = defineCollection({
  loader: file("src/data/profile.json"),
  schema: z.object({
    name: z.string(),
    username: z.string(),
    role: localized,
    tagline: localized,
    contact: z.object({
      email: z.string(),
      github: z.url(),
      linkedin: z.url(),
    }),
    // Character sheet: stats, base, languages, mode
    sheet: z.object({
      class: localized,
      stats: z.array(
        z.object({ label: localized, value: z.number().min(0).max(100) }),
      ),
      base: localized,
      languages: z.array(localized),
      mode: localized,
    }),
  }),
});

const experience = defineCollection({
  loader: file("src/data/experience.json"),
  schema: z.object({
    company: z.string(),
    role: localized,
    period: z.string(),
    summary: localized,
  }),
});

const certifications = defineCollection({
  loader: file("src/data/certifications.json"),
  schema: z.object({ title: localized, issuer: z.string(), year: z.number() }),
});

export const collections = {
  skills,
  projects,
  profile,
  experience,
  certifications,
};
