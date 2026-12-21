import { beforeEach, describe, expect, it, vi } from "vitest";

const getCollectionMock = vi.hoisted(() => vi.fn());

vi.mock("astro:content", () => ({ getCollection: getCollectionMock }));

import {
  getAdjacentProjects,
  getFeaturedProjects,
  getProjects,
  getProjectSlug,
} from "../../src/lib/projects";

type FakeProject = {
  id: string;
  data: { title: string; featured: boolean; order?: number };
};

function fakeProject(
  id: string,
  order?: number,
  featured = true,
  title = id,
): FakeProject {
  return { id, data: { title, featured, order } };
}

function mockProjects(projects: FakeProject[]) {
  getCollectionMock.mockResolvedValue(projects);
}

describe("getProjectSlug", () => {
  it("removes the language folder from the id", () => {
    expect(getProjectSlug(fakeProject("es/my-app", 1) as never)).toBe("my-app");
  });

  it("keeps nested folders as part of the slug", () => {
    expect(getProjectSlug(fakeProject("en/group/my-app", 1) as never)).toBe(
      "group/my-app",
    );
  });
});

describe("getFeaturedProjects", () => {
  beforeEach(() => getCollectionMock.mockReset());

  it("returns only featured projects of the requested language", async () => {
    mockProjects([
      fakeProject("es/a", 1),
      fakeProject("en/a", 1),
      fakeProject("es/b", 2, false),
      fakeProject("en/b", 2, false),
    ]);

    const result = await getFeaturedProjects("es");

    expect(result.map((project) => project.id)).toEqual(["es/a"]);
  });

  it("sorts projects by order ascending", async () => {
    mockProjects([
      fakeProject("es/c", 3),
      fakeProject("en/c", 3),
      fakeProject("es/a", 1),
      fakeProject("en/a", 1),
      fakeProject("es/b", 2),
      fakeProject("en/b", 2),
    ]);

    const result = await getFeaturedProjects("en");

    expect(result.map((project) => project.id)).toEqual([
      "en/a",
      "en/b",
      "en/c",
    ]);
  });

  it("returns an empty list when nothing is featured", async () => {
    mockProjects([
      fakeProject("es/a", 1, false),
      fakeProject("en/a", 1, false),
    ]);

    expect(await getFeaturedProjects("es")).toEqual([]);
  });

  it("throws when the translation has a different featured value", async () => {
    mockProjects([fakeProject("es/a", 1), fakeProject("en/a", 1, false)]);

    await expect(getFeaturedProjects("es")).rejects.toThrow(
      'Project "a" has a different "featured" value in "es" and "en".',
    );
    await expect(getFeaturedProjects("en")).rejects.toThrow(/"a"/);
  });
});

describe("getProjects", () => {
  beforeEach(() => getCollectionMock.mockReset());

  it("includes featured and non-featured projects of one language", async () => {
    mockProjects([
      fakeProject("es/a", 1),
      fakeProject("en/a", 1),
      fakeProject("es/b", 2, false),
      fakeProject("en/b", 2, false),
    ]);

    const result = await getProjects("es");

    expect(result.map((project) => project.id)).toEqual(["es/a", "es/b"]);
  });

  it("puts projects without order last, sorted by title", async () => {
    const projects = ["es", "en"].flatMap((lang) => [
      fakeProject(`${lang}/x`, undefined, false, "Zeta"),
      fakeProject(`${lang}/y`, undefined, false, "Alfa"),
      fakeProject(`${lang}/z`, 5, false, "Omega"),
    ]);
    mockProjects(projects);

    const result = await getProjects("es");

    expect(result.map((project) => project.id)).toEqual([
      "es/z",
      "es/y",
      "es/x",
    ]);
  });

  it("returns an empty list when there are no projects", async () => {
    mockProjects([]);

    expect(await getProjects("es")).toEqual([]);
  });

  it.each(["es", "en"] as const)(
    "throws naming the slug of an untranslated project (%s)",
    async (lang) => {
      mockProjects([
        fakeProject("es/a", 1),
        fakeProject("en/a", 1),
        fakeProject("es/b", 2, false),
      ]);

      await expect(getProjects(lang)).rejects.toThrow(
        'Project "b" exists in "es" but not in "en".',
      );
    },
  );
});

describe("getAdjacentProjects", () => {
  const list = (...slugs: string[]) =>
    slugs.map((slug) => fakeProject(`es/${slug}`)) as never[];

  const adjacent = (slugs: string[], slug: string) => {
    const { previous, next } = getAdjacentProjects(list(...slugs), slug);
    return [previous, next].map(
      (project) => project && getProjectSlug(project),
    );
  };

  it("has no neighbours with a single project", () => {
    expect(adjacent(["a"], "a")).toEqual([undefined, undefined]);
  });

  it("only has next with two projects", () => {
    expect(adjacent(["a", "b"], "a")).toEqual([undefined, "b"]);
    expect(adjacent(["a", "b"], "b")).toEqual([undefined, "a"]);
  });

  it("wraps around with more projects", () => {
    expect(adjacent(["a", "b", "c"], "a")).toEqual(["c", "b"]);
    expect(adjacent(["a", "b", "c"], "c")).toEqual(["b", "a"]);
  });

  it("has no neighbours for an unknown slug", () => {
    expect(adjacent(["a", "b", "c"], "nope")).toEqual([undefined, undefined]);
  });
});
