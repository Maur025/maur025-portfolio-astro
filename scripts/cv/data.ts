// Reads and validates the CV data and returns it in one language.
// Runs on plain Node, outside Astro: relative imports need the `.ts` extension.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { z } from "astro/zod";
import type { Lang } from "../../src/i18n/ui.ts";

const DATA_DIR = new URL("../../src/data/", import.meta.url);

const localized = z.object({ es: z.string().min(1), en: z.string().min(1) });
// A line that reads the same in both languages can be a plain string.
const line = z.union([z.string().min(1), localized]);

// The JSON files of the site: only the fields the CV uses. `content.config.ts`
// owns their full schema.
const profileSchema = z
  .array(
    z.object({
      name: z.string(),
      photo: z.string(),
      role: localized,
      professionalTitle: localized,
      contact: z.object({
        email: z.string(),
        github: z.url(),
        linkedin: z.url(),
      }),
      sheet: z.object({ base: localized }),
      about: z.object({ intro: localized }),
    }),
  )
  .length(1);

const experienceSchema = z.array(
  z.object({
    id: z.string(),
    company: z.string(),
    role: localized,
    period: z.string(),
    summary: localized,
  }),
);

const skillsSchema = z.array(z.object({ id: z.string(), name: z.string() }));

const cvSchema = z.strictObject({
  portfolio: z.strictObject({ es: z.url(), en: z.url() }),
  // Keys are ids of experience.json
  highlights: z.record(z.string(), z.array(localized)),
  education: z.array(
    z.strictObject({
      degree: localized,
      place: z.string().min(1),
      period: localized,
    }),
  ),
  // `{skill-NN}` is replaced by the name of that skill in skills.json
  skills: z.array(
    z.strictObject({ area: localized, items: z.array(line).min(1) }),
  ),
  languages: z.array(line),
});

const privateSchema = z.strictObject({
  phone: z.string().trim().min(1),
  address: z.string().trim().min(1),
});

export type PrivateData = z.infer<typeof privateSchema>;

export interface CvSources {
  profile: unknown;
  experience: unknown;
  skills: unknown;
  cv: unknown;
}

export interface CvData {
  lang: Lang;
  name: string;
  professionalTitle: string;
  role: string;
  /** Absolute path of the image file. */
  photo: string;
  email: string;
  /** Only in the full version. */
  phone?: string;
  /** Exact address in the full version, city in the public one. */
  location: string;
  github: string;
  linkedin: string;
  portfolio: string;
  about: string;
  experience: {
    company: string;
    role: string;
    period: string;
    summary: string;
    highlights: string[];
  }[];
  education: { degree: string; place: string; period: string }[];
  skills: { area: string; items: string[] }[];
  languages: string[];
}

export function readSources(): CvSources {
  const read = (file: string): unknown =>
    JSON.parse(readFileSync(new URL(file, DATA_DIR), "utf-8"));

  return {
    profile: read("profile.json"),
    experience: read("experience.json"),
    skills: read("skills.json"),
    cv: read("cv.json"),
  };
}

/** Returns `undefined` when the file does not exist. */
export function readPrivateData(file: URL): unknown {
  let text: string;
  try {
    text = readFileSync(file, "utf-8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }

  try {
    return JSON.parse(text);
  } catch {
    // The message of JSON.parse quotes the file, so it is not passed on.
    throw new Error("Invalid private/cv.json\n  It is not valid JSON");
  }
}

// The message names the fields and never their values: it is also used for
// the private data.
function validate<T>(schema: z.ZodType<T>, value: unknown, file: string): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;

  const problems = result.error.issues.map(
    (issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`,
  );
  throw new Error(`Invalid ${file}\n  ${problems.join("\n  ")}`);
}

/** `privateData` turns the public version into the full one. */
export function getCvData(
  lang: Lang,
  sources: CvSources,
  privateData?: unknown,
): CvData {
  const [profile] = validate(profileSchema, sources.profile, "profile.json");
  const jobs = validate(
    experienceSchema,
    sources.experience,
    "experience.json",
  );
  const skills = validate(skillsSchema, sources.skills, "skills.json");
  const cv = validate(cvSchema, sources.cv, "cv.json");
  const secret =
    privateData === undefined
      ? undefined
      : validate(privateSchema, privateData, "private/cv.json");

  const jobIds = new Set(jobs.map((job) => job.id));
  for (const id of Object.keys(cv.highlights)) {
    if (!jobIds.has(id)) {
      throw new Error(`cv.json: unknown experience id "${id}" in highlights`);
    }
  }

  const skillNames = new Map(skills.map((skill) => [skill.id, skill.name]));
  const text = (value: z.infer<typeof line>) =>
    typeof value === "string" ? value : value[lang];
  const resolve = (value: z.infer<typeof line>) =>
    text(value).replace(/\{(skill-[^}]*)\}/g, (_, id: string) => {
      const name = skillNames.get(id);
      if (!name) throw new Error(`cv.json: unknown skill id "${id}"`);
      return name;
    });

  return {
    lang,
    name: profile.name,
    professionalTitle: profile.professionalTitle[lang],
    role: profile.role[lang],
    photo: fileURLToPath(new URL(profile.photo, DATA_DIR)),
    email: profile.contact.email,
    ...(secret && { phone: secret.phone }),
    location: secret?.address ?? profile.sheet.base[lang],
    github: profile.contact.github,
    linkedin: profile.contact.linkedin,
    portfolio: cv.portfolio[lang],
    about: profile.about.intro[lang],
    experience: jobs.map((job) => ({
      company: job.company,
      role: job.role[lang],
      // The site shows periods between brackets; the CV does not.
      period: job.period.replace(/[[\]]/g, ""),
      summary: job.summary[lang],
      highlights: (cv.highlights[job.id] ?? []).map((item) => item[lang]),
    })),
    education: cv.education.map((entry) => ({
      degree: entry.degree[lang],
      place: entry.place,
      period: entry.period[lang],
    })),
    skills: cv.skills.map((group) => ({
      area: group.area[lang],
      items: group.items.map(resolve),
    })),
    languages: cv.languages.map(text),
  };
}
