import { beforeEach, describe, expect, it, vi } from "vitest";

const getCollectionMock = vi.hoisted(() => vi.fn());

vi.mock("astro:content", () => ({ getCollection: getCollectionMock }));

import { getCertifications, getExperience } from "../../src/lib/about";

const fakeExperience = (id: string) => ({ id, data: {} });
const fakeCertification = (id: string, year: number) => ({
  id,
  data: { year },
});

const idsOf = (entries: { id: string }[]) => entries.map((entry) => entry.id);

beforeEach(() => getCollectionMock.mockReset());

describe("getExperience", () => {
  const entries = ["c", "a", "b"].map(fakeExperience);

  it("returns every entry in file order without a limit", async () => {
    getCollectionMock.mockResolvedValue(entries);

    expect(idsOf(await getExperience())).toEqual(["c", "a", "b"]);
  });

  it("returns only the first entries with a limit", async () => {
    getCollectionMock.mockResolvedValue(entries);

    expect(idsOf(await getExperience(2))).toEqual(["c", "a"]);
  });

  it("returns an empty list when there is no experience", async () => {
    getCollectionMock.mockResolvedValue([]);

    expect(await getExperience(2)).toEqual([]);
  });
});

describe("getCertifications", () => {
  const entries = [
    fakeCertification("oldest", 2019),
    fakeCertification("first-2024", 2024),
    fakeCertification("middle", 2022),
    fakeCertification("second-2024", 2024),
  ];

  it("sorts by year descending, keeping file order within a year", async () => {
    getCollectionMock.mockResolvedValue(entries);

    expect(idsOf(await getCertifications())).toEqual([
      "first-2024",
      "second-2024",
      "middle",
      "oldest",
    ]);
  });

  it("applies the limit after sorting", async () => {
    getCollectionMock.mockResolvedValue(entries);

    expect(idsOf(await getCertifications(2))).toEqual([
      "first-2024",
      "second-2024",
    ]);
  });

  it("does not reorder the collection it received", async () => {
    getCollectionMock.mockResolvedValue(entries);

    await getCertifications();

    expect(entries[0].id).toBe("oldest");
  });

  it("returns an empty list when there are no certificates", async () => {
    getCollectionMock.mockResolvedValue([]);

    expect(await getCertifications(2)).toEqual([]);
  });
});
