import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

vi.mock("astro:content", async () => {
  const { z } = await import("astro/zod");
  return {
    defineCollection: (collection: unknown) => collection,
    reference: () => z.string(),
  };
});
vi.mock("astro/loaders", () => ({ file: () => ({}), glob: () => ({}) }));

import { icons } from "@iconify-json/simple-icons";
import { z } from "astro/zod";
import { collections } from "../../src/content.config";

function readJson(name: string): Record<string, unknown>[] {
  return JSON.parse(readFileSync(`src/data/${name}.json`, "utf-8"));
}

const dataFiles = [
  "skills",
  "profile",
  "experience",
  "certifications",
] as const;

describe.each(dataFiles)("src/data/%s.json", (name) => {
  const entries = readJson(name);
  // Schemas that use image() are functions: call them with a string stub.
  const definition = collections[name].schema as unknown;
  const schema = (
    typeof definition === "function"
      ? definition({ image: () => z.string() })
      : definition
  ) as z.ZodType;

  it("has at least one entry", () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = entries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(entries.map((entry) => [String(entry.id), entry] as const))(
    "entry %s matches the schema",
    (_id, entry) => {
      const { id: _entryId, ...data } = entry;
      const result = schema.safeParse(data);
      expect(result.error?.issues ?? []).toEqual([]);
    },
  );
});

describe("skill logos", () => {
  const skills = readJson("skills");

  it("every icon exists in Simple Icons", () => {
    for (const skill of skills) {
      if (skill.icon === undefined) continue;
      expect(icons.icons, `${skill.id}: ${skill.icon}`).toHaveProperty(
        String(skill.icon),
      );
    }
  });

  it("every skill keeps a monogram as fallback", () => {
    for (const skill of skills) {
      expect(skill.logo, String(skill.id)).toBeTruthy();
    }
  });
});

describe("database skills", () => {
  it("lists PostgreSQL, MongoDB and Redis, off the home shelf", () => {
    const databases = readJson("skills").filter(
      (skill) => skill.category === "database",
    );
    expect(databases.map((skill) => skill.name)).toEqual([
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ]);
    expect(databases.every((skill) => skill.onShelf === false)).toBe(true);
  });
});

describe("skills references", () => {
  it("every experience stack entry points to an existing skill", () => {
    const skillIds = new Set(readJson("skills").map((skill) => skill.id));
    for (const entry of readJson("experience")) {
      for (const skillId of (entry.stack ?? []) as string[]) {
        expect(skillIds.has(skillId), `${entry.id}: ${skillId}`).toBe(true);
      }
    }
  });

  it("every project stack entry points to an existing skill", () => {
    const skillIds = new Set(readJson("skills").map((skill) => skill.id));
    for (const lang of ["es", "en"]) {
      const dir = `src/content/projects/${lang}`;
      for (const file of readdirSync(dir)) {
        const content = readFileSync(`${dir}/${file}`, "utf-8");
        const frontmatter = content.split("---")[1] ?? "";
        const stack = [...frontmatter.matchAll(/^\s+-\s+(\S+)\s*$/gm)].map(
          (match) => match[1],
        );
        for (const skillId of stack) {
          expect(skillIds.has(skillId), `${dir}/${file}: ${skillId}`).toBe(
            true,
          );
        }
      }
    }
  });
});

describe("project bodies", () => {
  const files = ["es", "en"].flatMap((lang) =>
    readdirSync(`src/content/projects/${lang}`)
      .filter((file) => file.endsWith(".md"))
      .map((file) => `src/content/projects/${lang}/${file}`),
  );

  // The page title is the only <h1>, so body sections start at "##"
  it.each(files)("%s has no level 1 heading", (path) => {
    const body = readFileSync(path, "utf-8")
      // Frontmatter comments and fenced code also use "#"
      .replace(/^---\n[\s\S]*?\n---\n/, "")
      .replace(/^(```|~~~)[\s\S]*?^\1/gm, "");

    expect(body).not.toMatch(/^ {0,3}#(\s|$)|<h1[\s>]|^ {0,3}=+\s*$/m);
  });
});
