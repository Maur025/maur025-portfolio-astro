import { describe, expect, it } from "vitest";

import {
  CERTIFICATIONS_PAGE_SIZE,
  getFirstPaintClass,
  getPageCount,
  getPageOfIndex,
  parsePage,
  PROJECTS_PAGE_SIZE,
} from "../../src/lib/pagination";

describe("page sizes", () => {
  it("fit the rows of each list", () => {
    expect(PROJECTS_PAGE_SIZE).toEqual({ mobile: 4, desktop: 9 });
    expect(CERTIFICATIONS_PAGE_SIZE).toEqual({ mobile: 4, desktop: 8 });
  });
});

describe("getPageCount", () => {
  it.each([
    [15, 4, 4],
    [15, 8, 2],
    [15, 9, 2],
    [4, 4, 1],
    [5, 4, 2],
  ])("splits %i items by %i into %i pages", (total, size, pages) => {
    expect(getPageCount(total, size)).toBe(pages);
  });

  it("gives one page to an empty list", () => {
    expect(getPageCount(0, 4)).toBe(1);
  });
});

describe("parsePage", () => {
  it("reads a page inside the range", () => {
    expect(parsePage("1", 4)).toBe(1);
    expect(parsePage("3", 4)).toBe(3);
  });

  it.each([null, "", "0", "-1", "abc", "2.5", "2abc", " 2"])(
    "gives the first page for %j",
    (value) => {
      expect(parsePage(value, 4)).toBe(1);
    },
  );

  it("gives the last page for a number above the range", () => {
    expect(parsePage("99", 4)).toBe(4);
  });
});

describe("getPageOfIndex", () => {
  it.each([
    [0, 4, 1],
    [3, 4, 1],
    [4, 4, 2],
    [14, 4, 4],
    [8, 9, 1],
    [9, 9, 2],
  ])("puts item %i, by %i, on page %i", (index, size, page) => {
    expect(getPageOfIndex(index, size)).toBe(page);
  });
});

describe("getFirstPaintClass", () => {
  const size = { mobile: 4, desktop: 9 };

  it("leaves the items of the first mobile page alone", () => {
    expect(getFirstPaintClass(3, size)).toBeUndefined();
  });

  it("hides on mobile the items only the desktop page holds", () => {
    expect(getFirstPaintClass(4, size)).toContain("max-md:hidden");
    expect(getFirstPaintClass(8, size)).toContain("max-md:hidden");
  });

  it("hides at any width the items of no first page", () => {
    expect(getFirstPaintClass(9, size)).toMatch(/list:hidden$/);
  });
});
