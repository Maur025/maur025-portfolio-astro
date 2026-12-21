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

/** Fails the build when a project is missing in any language. */
function assertTranslated(projects: Project[]) {
  const ids = new Set(projects.map((project) => project.id));

  for (const project of projects) {
    const { lang, slug } = splitProjectId(project.id);
    for (const otherLang of Object.keys(languages)) {
      if (!ids.has(`${otherLang}/${slug}`)) {
        throw new Error(
          `Project "${slug}" exists in "${lang}" but not in "${otherLang}".`,
        );
      }
    }
  }
}

/**
 * All projects of one language: by `order` ascending, then those without
 * `order` by `title`.
 */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const allProjects = await getCollection("projects");
  assertTranslated(allProjects);

  return allProjects
    .filter((project) => splitProjectId(project.id).lang === lang)
    .sort(
      (a, b) =>
        // `||` also covers NaN (Infinity - Infinity) when both lack `order`
        (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
        a.data.title.localeCompare(b.data.title, lang),
    );
}

/**
 * Featured projects of one language, in the same order as `getProjects`.
 * Fails the build when `featured` differs between translations.
 */
export async function getFeaturedProjects(lang: Lang): Promise<Project[]> {
  const projects = await getProjects(lang);
  const allProjects = await getCollection("projects");
  const featuredById = new Map(
    allProjects.map((project) => [project.id, project.data.featured]),
  );

  for (const project of projects) {
    const slug = getProjectSlug(project);
    for (const otherLang of Object.keys(languages)) {
      if (featuredById.get(`${otherLang}/${slug}`) !== project.data.featured) {
        throw new Error(
          `Project "${slug}" has a different "featured" value in "${lang}" and "${otherLang}".`,
        );
      }
    }
  }

  return projects.filter((project) => project.data.featured);
}

/**
 * Previous and next projects of a list, wrapping around.
 * One project has no neighbours; with two there is only `next`.
 */
export function getAdjacentProjects(projects: Project[], slug: string) {
  const index = projects.findIndex(
    (project) => getProjectSlug(project) === slug,
  );
  const count = projects.length;
  if (index === -1 || count < 2) return {};

  return {
    previous: count > 2 ? projects[(index - 1 + count) % count] : undefined,
    next: projects[(index + 1) % count],
  };
}
