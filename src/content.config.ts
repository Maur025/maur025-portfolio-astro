import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// Short bilingual text. Long text uses one file per language instead.
const localized = z.object({ es: z.string(), en: z.string() });

const skills = defineCollection({
  loader: file("src/data/skills.json"),
  schema: z.object({
    name: z.string(),
    logo: z.string(), // monogram, shown when there is no `icon`
    icon: z.string().optional(), // id in the Simple Icons set
    category: z.enum(["language", "framework", "tool", "test", "database"]),
    level: z.enum(["basic", "intermediate", "advanced"]).optional(),
    since: z.number().int().optional(), // year the author started using it
    onShelf: z.boolean().default(false),
    summary: localized,
  }),
});

export const projectCategories = [
  "work",
  "personal",
  "case-study",
  "course",
] as const;

// Language comes from the folder: src/content/projects/<lang>/<slug>.md
// Files starting with `_` are ignored.
const projects = defineCollection({
  loader: glob({
    pattern: ["**/*.md", "!**/_*.md"],
    base: "./src/content/projects",
  }),
  schema: ({ image }) =>
    z.object({
      // Required
      title: z.string().min(1),
      summary: z.string().min(1).max(160),
      category: z.enum(projectCategories),

      // Optional
      // Title for search engines and shared links; `title` if absent
      metaTitle: z.string().min(1).max(50).optional(),
      stack: z.array(reference("skills")).default([]),
      cover: image().optional(),
      // Carousel of the detail page, shown after `cover`, in this order
      gallery: z
        .array(z.object({ src: image(), alt: z.string().min(1) }))
        .default([]),
      repo: z.url().optional(),
      demo: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number().optional(),
      year: z.number().int().optional(),
      role: z.string().optional(),
      duration: z.string().optional(),
      team: z.string().optional(),
      decisions: z
        .array(
          z.object({ title: z.string(), description: z.string().optional() }),
        )
        .default([]),
      architecture: z
        .object({
          nodes: z
            .array(
              z.object({
                name: z.string(),
                tech: z.string().optional(),
                highlight: z.boolean().default(false),
              }),
            )
            .min(1),
          caption: z.string().optional(),
        })
        .optional(),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),
      learnings: z.string().optional(),
    }),
});

const profile = defineCollection({
  loader: file("src/data/profile.json"),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      username: z.string(),
      role: localized,
      professionalTitle: localized, // degree, shown in the CV only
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
      photo: image().optional(), // path relative to profile.json
      about: z.object({
        title: localized, // headline of the page
        intro: localized, // who you are and what you build
        goals: localized, // what you are learning and looking for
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
    location: localized.optional(), // city or "remote"
    current: z.boolean().default(false),
    highlights: z.array(localized).default([]),
    stack: z.array(reference("skills")).default([]),
  }),
});

const certifications = defineCollection({
  loader: file("src/data/certifications.json"),
  schema: z.object({
    title: localized,
    issuer: z.string(),
    year: z.number(),
    kind: z.enum(["certificate", "award"]).default("certificate"),
    url: z.url().optional(),
  }),
});

export const collections = {
  skills,
  projects,
  profile,
  experience,
  certifications,
};
