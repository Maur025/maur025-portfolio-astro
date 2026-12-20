import { getCollection, type CollectionEntry } from "astro:content";
import { languages, type Lang } from "../i18n/ui";

export type Project = CollectionEntry<"projects">;

/** Folder-based language: `es/my-app` -> lang `es`, slug `my-app`. */
function splitProjectId(id: string) {
  const [lang, ...slugParts] = id.split("/");
  return { lang, slug: slugParts.join("/") };
}

export function getProjectSlug(project: Project): string {
  return splitProjectId(project.id).slug;
}

/**
 * Featured projects of one language, ordered by `order`.
 * Fails the build when a featured project is missing in any other language.
 */
export async function getFeaturedProjects(lang: Lang): Promise<Project[]> {
  const allProjects = await getCollection("projects");
  const featuredSlugsByLang = new Map<string, Set<string>>();

  for (const project of allProjects) {
    if (!project.data.featured) continue;
    const { lang: projectLang, slug } = splitProjectId(project.id);
    const slugs = featuredSlugsByLang.get(projectLang) ?? new Set<string>();
    slugs.add(slug);
    featuredSlugsByLang.set(projectLang, slugs);
  }

  const currentSlugs = featuredSlugsByLang.get(lang) ?? new Set<string>();
  for (const otherLang of Object.keys(languages)) {
    const otherSlugs = featuredSlugsByLang.get(otherLang) ?? new Set<string>();
    for (const slug of currentSlugs) {
      if (!otherSlugs.has(slug)) {
        throw new Error(
          `Featured project "${slug}" exists in "${lang}" but not in "${otherLang}".`,
        );
      }
    }
  }

  return allProjects
    .filter(
      (project) =>
        project.data.featured && splitProjectId(project.id).lang === lang,
    )
    .sort((a, b) => a.data.order - b.data.order);
}
