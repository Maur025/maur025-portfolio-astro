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

import type { z } from "astro/zod";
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
  const schema = collections[name].schema as z.ZodType;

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

describe("skills references", () => {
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
