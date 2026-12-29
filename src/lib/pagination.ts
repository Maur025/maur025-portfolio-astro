/** Items per page below and from the `md` breakpoint (768px) */
export interface PageSize {
  mobile: number;
  desktop: number;
}

export const PROJECTS_PAGE_SIZE: PageSize = { mobile: 4, desktop: 9 };
export const CERTIFICATIONS_PAGE_SIZE: PageSize = { mobile: 4, desktop: 8 };

/** Number of pages; an empty list still has one */
export function getPageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / size));
}

/**
 * Valid page for the value of a `?page=` parameter: anything that is not a
 * positive whole number gives the first page, and too high a number the last.
 */
export function parsePage(value: string | null, pageCount: number): number {
  if (value === null || !/^\d+$/.test(value)) return 1;

  return Math.min(Math.max(Number(value), 1), pageCount);
}

/** Page, counted from 1, that holds the item at `index`, counted from 0 */
export function getPageOfIndex(index: number, size: number): number {
  return Math.floor(index / size) + 1;
}
