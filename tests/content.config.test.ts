import { describe, expect, it, vi } from "vitest";

// Only the schemas matter here: stub the Astro runtime pieces the config imports.
vi.mock("astro:content", async () => {
  const { z } = await import("astro/zod");
  return {
    defineCollection: (collection: unknown) => collection,
    reference: () => z.string(),
  };
});
vi.mock("astro/loaders", () => ({ file: () => ({}), glob: () => ({}) }));

import { z } from "astro/zod";
import { collections } from "../src/content.config";

const localized = { es: "texto", en: "text" };

function schemaOf(name: "skills" | "experience" | "certifications") {
  return collections[name].schema as z.ZodType;
}

function profileSchema() {
  const schema = collections.profile.schema as unknown as (ctx: {
    image: () => z.ZodType;
  }) => z.ZodType;
  return schema({ image: () => z.string() });
}

function projectSchema() {
  const schema = collections.projects.schema as unknown as (ctx: {
    image: () => z.ZodType;
  }) => z.ZodType;
  // A string stands in for the image, so a missing path is rejected
  return schema({ image: () => z.string() });
}

describe("skills schema", () => {
  const valid = {
    name: "Java",
    logo: "JV",
    category: "language",
    summary: localized,
  };

  it("accepts a valid skill and defaults onShelf to false", () => {
    expect(schemaOf("skills").parse(valid)).toMatchObject({ onShelf: false });
  });

  it("accepts an optional icon", () => {
    expect(
      schemaOf("skills").parse({ ...valid, icon: "openjdk" }),
    ).toMatchObject({ icon: "openjdk" });
  });

  it("rejects an unknown category", () => {
    expect(
      schemaOf("skills").safeParse({ ...valid, category: "other" }).success,
    ).toBe(false);
  });

  it("accepts the database category", () => {
    expect(
      schemaOf("skills").safeParse({ ...valid, category: "database" }).success,
    ).toBe(true);
  });

  it("accepts an optional level and since year", () => {
    expect(
      schemaOf("skills").parse({ ...valid, level: "advanced", since: 2020 }),
    ).toMatchObject({ level: "advanced", since: 2020 });
  });

  it("rejects an unknown level and a non-integer year", () => {
    const schema = schemaOf("skills");
    expect(schema.safeParse({ ...valid, level: "expert" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, since: "2020" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, since: 2020.5 }).success).toBe(false);
  });

  it("requires both languages in the summary", () => {
    expect(
      schemaOf("skills").safeParse({ ...valid, summary: { es: "solo" } })
        .success,
    ).toBe(false);
  });
});

describe("projects schema", () => {
  const valid = {
    title: "App",
    summary: "Short summary",
    category: "work",
  };

  it("accepts only the required fields and applies defaults", () => {
    expect(projectSchema().parse(valid)).toEqual({
      ...valid,
      stack: [],
      gallery: [],
      featured: false,
      decisions: [],
      metrics: [],
    });
  });

  it.each(["title", "summary", "category"])("requires %s", (field) => {
    const without = { ...valid, [field]: undefined };
    expect(projectSchema().safeParse(without).success).toBe(false);
  });

  it("rejects an empty title or summary", () => {
    expect(projectSchema().safeParse({ ...valid, title: "" }).success).toBe(
      false,
    );
    expect(projectSchema().safeParse({ ...valid, summary: "" }).success).toBe(
      false,
    );
  });

  it("rejects an unknown category", () => {
    expect(
      projectSchema().safeParse({ ...valid, category: "other" }).success,
    ).toBe(false);
  });

  it("accepts a metaTitle of up to 50 characters, but not an empty one", () => {
    const accepts = (metaTitle: string) =>
      projectSchema().safeParse({ ...valid, metaTitle }).success;

    expect(accepts("a".repeat(50))).toBe(true);
    expect(accepts("a".repeat(51))).toBe(false);
    expect(accepts("")).toBe(false);
  });

  it("accepts a summary of exactly 160 characters", () => {
    expect(
      projectSchema().safeParse({ ...valid, summary: "a".repeat(160) }).success,
    ).toBe(true);
  });

  it("rejects a summary longer than 160 characters", () => {
    expect(
      projectSchema().safeParse({ ...valid, summary: "a".repeat(161) }).success,
    ).toBe(false);
  });

  it("rejects invalid repo and demo URLs", () => {
    expect(
      projectSchema().safeParse({ ...valid, repo: "not-a-url" }).success,
    ).toBe(false);
    expect(projectSchema().safeParse({ ...valid, demo: "nope" }).success).toBe(
      false,
    );
  });

  it("accepts gallery images in the order they are written", () => {
    const gallery = [
      { src: "login.webp", alt: "Login screen" },
      { src: "home.webp", alt: "Home screen" },
    ];
    expect(projectSchema().parse({ ...valid, gallery })).toMatchObject({
      gallery,
    });
  });

  it.each([
    ["without src", { alt: "Login screen" }],
    ["without alt", { src: "login.webp" }],
    ["with an empty alt", { src: "login.webp", alt: "" }],
  ])("rejects a gallery image %s", (_case, image) => {
    expect(
      projectSchema().safeParse({ ...valid, gallery: [image] }).success,
    ).toBe(false);
  });

  it("requires at least one architecture node", () => {
    expect(
      projectSchema().safeParse({ ...valid, architecture: { nodes: [] } })
        .success,
    ).toBe(false);
  });
});

describe("profile schema", () => {
  const valid = {
    name: "Name",
    username: "user",
    role: localized,
    professionalTitle: localized,
    tagline: localized,
    contact: {
      email: "a@b.c",
      github: "https://github.com/user",
      linkedin: "https://linkedin.com/in/user",
    },
    sheet: {
      class: localized,
      stats: [{ label: localized, value: 50 }],
      base: localized,
      languages: [localized],
      mode: localized,
    },
    about: { title: localized, intro: localized, goals: localized },
  };

  const withStat = (value: number) => ({
    ...valid,
    sheet: { ...valid.sheet, stats: [{ label: localized, value }] },
  });

  it("accepts a valid profile", () => {
    expect(profileSchema().safeParse(valid).success).toBe(true);
  });

  it("accepts stat values at the 0 and 100 limits", () => {
    expect(profileSchema().safeParse(withStat(0)).success).toBe(true);
    expect(profileSchema().safeParse(withStat(100)).success).toBe(true);
  });

  it("rejects stat values outside 0-100", () => {
    expect(profileSchema().safeParse(withStat(-1)).success).toBe(false);
    expect(profileSchema().safeParse(withStat(101)).success).toBe(false);
  });

  it("rejects invalid social URLs", () => {
    const invalid = {
      ...valid,
      contact: { ...valid.contact, github: "github.com/user" },
    };
    expect(profileSchema().safeParse(invalid).success).toBe(false);
  });

  it("requires the about texts but not the photo", () => {
    const { about: _about, ...withoutAbout } = valid;
    expect(profileSchema().safeParse(withoutAbout).success).toBe(false);
  });
});

describe("experience schema", () => {
  it("accepts a valid entry and rejects a missing period", () => {
    const valid = {
      company: "ACME",
      role: localized,
      period: "2020 – 2022",
      summary: localized,
    };
    expect(schemaOf("experience").safeParse(valid).success).toBe(true);
    const { period: _period, ...withoutPeriod } = valid;
    expect(schemaOf("experience").safeParse(withoutPeriod).success).toBe(false);
  });

  it("applies defaults to the optional fields", () => {
    const valid = {
      company: "ACME",
      role: localized,
      period: "2020 – 2022",
      summary: localized,
    };
    expect(schemaOf("experience").parse(valid)).toMatchObject({
      current: false,
      highlights: [],
      stack: [],
    });
  });
});

describe("certifications schema", () => {
  it("requires a numeric year", () => {
    const valid = { title: localized, issuer: "Issuer", year: 2024 };
    expect(schemaOf("certifications").safeParse(valid).success).toBe(true);
    expect(
      schemaOf("certifications").safeParse({ ...valid, year: "2024" }).success,
    ).toBe(false);
  });

  it("defaults kind to certificate and validates kind and url", () => {
    const valid = { title: localized, issuer: "Issuer", year: 2024 };
    const schema = schemaOf("certifications");
    expect(schema.parse(valid)).toMatchObject({ kind: "certificate" });
    expect(schema.safeParse({ ...valid, kind: "other" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, url: "nope" }).success).toBe(false);
  });
});
