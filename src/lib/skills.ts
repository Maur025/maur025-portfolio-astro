import { getCollection, type CollectionEntry } from "astro:content";

export type Skill = CollectionEntry<"skills">;
export type SkillCategory = Skill["data"]["category"];

export type SkillShelf = {
  category: SkillCategory;
  skills: Skill[];
};

/** Shelves of the skills page, top to bottom. */
const pageCategories: SkillCategory[] = [
  "language",
  "framework",
  "tool",
  "test",
  "database",
];

/** Shelves of the compact version on the home page. */
const homeCategories: SkillCategory[] = ["language", "framework", "tool"];

/**
 * One shelf per category, skipping the empty ones. Skills keep the order of
 * `skills.json` (the `file()` loader preserves it).
 */
function groupByCategory(
  skills: Skill[],
  categories: SkillCategory[],
): SkillShelf[] {
  return categories
    .map((category) => ({
      category,
      skills: skills.filter((skill) => skill.data.category === category),
    }))
    .filter((shelf) => shelf.skills.length > 0);
}

/** Every skill, for the skills page. `onShelf` is ignored. */
export async function getSkillShelves(): Promise<SkillShelf[]> {
  return groupByCategory(await getCollection("skills"), pageCategories);
}

/** Only `onShelf` skills of the home categories. */
export async function getHomeShelves(): Promise<SkillShelf[]> {
  const skills = await getCollection("skills");
  return groupByCategory(
    skills.filter((skill) => skill.data.onShelf),
    homeCategories,
  );
}
