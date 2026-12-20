import { beforeEach, describe, expect, it, vi } from "vitest";

const getCollectionMock = vi.hoisted(() => vi.fn());

vi.mock("astro:content", () => ({ getCollection: getCollectionMock }));

import { getFeaturedProjects, getProjectSlug } from "../../src/lib/projects";

type FakeProject = {
  id: string;
  data: { featured: boolean; order: number };
};

function fakeProject(id: string, order: number, featured = true): FakeProject {
  return { id, data: { featured, order } };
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

  it("throws when a featured project is missing in another language", async () => {
    mockProjects([
      fakeProject("es/a", 1),
      fakeProject("en/a", 1),
      fakeProject("es/b", 2),
    ]);

    await expect(getFeaturedProjects("es")).rejects.toThrow(
      'Featured project "b" exists in "es" but not in "en".',
    );
  });

  it("throws when the translation exists but is not featured", async () => {
    mockProjects([fakeProject("es/a", 1), fakeProject("en/a", 1, false)]);

    await expect(getFeaturedProjects("es")).rejects.toThrow(/"a"/);
  });
});
