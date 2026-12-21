import { beforeEach, describe, expect, it, vi } from "vitest";

const getCollectionMock = vi.hoisted(() => vi.fn());

vi.mock("astro:content", () => ({ getCollection: getCollectionMock }));

import { getHomeShelves, getSkillShelves } from "../../src/lib/skills";

const fakeSkill = (id: string, category: string, onShelf = true) => ({
  id,
  data: { category, onShelf },
});

const summaryOf = (shelves: Awaited<ReturnType<typeof getSkillShelves>>) =>
  shelves.map((shelf) => [shelf.category, shelf.skills.map(({ id }) => id)]);

// Deliberately mixed, so the shelf order does not come from the file order
const skills = [
  fakeSkill("db", "database", false),
  fakeSkill("test", "test"),
  fakeSkill("tool", "tool"),
  fakeSkill("lang-b", "language"),
  fakeSkill("framework", "framework"),
  fakeSkill("lang-a", "language", false),
];

beforeEach(() => {
  getCollectionMock.mockReset();
  getCollectionMock.mockResolvedValue(skills);
});

describe("getSkillShelves", () => {
  it("returns every skill in the five shelves, keeping the file order", async () => {
    expect(summaryOf(await getSkillShelves())).toEqual([
      ["language", ["lang-b", "lang-a"]],
      ["framework", ["framework"]],
      ["tool", ["tool"]],
      ["test", ["test"]],
      ["database", ["db"]],
    ]);
  });

  it("skips the categories without skills", async () => {
    getCollectionMock.mockResolvedValue([fakeSkill("tool", "tool")]);

    expect(summaryOf(await getSkillShelves())).toEqual([["tool", ["tool"]]]);
  });
});

describe("getHomeShelves", () => {
  it("returns only onShelf skills of the three home categories", async () => {
    expect(summaryOf(await getHomeShelves())).toEqual([
      ["language", ["lang-b"]],
      ["framework", ["framework"]],
      ["tool", ["tool"]],
    ]);
  });

  it("skips a home category with no onShelf skills", async () => {
    getCollectionMock.mockResolvedValue([
      fakeSkill("lang", "language", false),
      fakeSkill("tool", "tool"),
    ]);

    expect(summaryOf(await getHomeShelves())).toEqual([["tool", ["tool"]]]);
  });
});
