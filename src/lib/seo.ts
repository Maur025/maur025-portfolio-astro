import type { CollectionEntry } from "astro:content";
import type { Lang } from "../i18n/ui";

/** Name the site and its owner are searched by. */
export const SITE_NAME = "Mauro Moya";

/** Size of the social card; `og/default.png` must have exactly this size */
export const CARD_SIZE = { width: 1200, height: 630 };

/** Below this width a cover looks poor as a card */
const MIN_CARD_WIDTH = 600;

/**
 * Largest card with the proportions of `CARD_SIZE` that can be cut from an image
 * without enlarging it, up to `CARD_SIZE`; `undefined` if it would be too small.
 * SVG covers (the project placeholder) get no card either: Astro does not turn
 * them into JPG and social platforms do not show SVG.
 */
export function getCardSize(image: {
  width: number;
  height: number;
  format?: string;
}) {
  if (image.format === "svg") return undefined;

  const scale = Math.min(
    1,
    image.width / CARD_SIZE.width,
    image.height / CARD_SIZE.height,
  );
  const width = Math.round(CARD_SIZE.width * scale);
  if (width < MIN_CARD_WIDTH) return undefined;

  return { width, height: Math.round(CARD_SIZE.height * scale) };
}

const context = "https://schema.org";

/** Stable id, so every page describes the same person. */
const personId = (site: URL) => new URL("/#person", site).href;

interface PersonData {
  profile: CollectionEntry<"profile">["data"];
  skills: CollectionEntry<"skills">[];
  lang: Lang;
  site: URL;
}

// The email is left out on purpose: this block is easy to harvest
function personNode({ profile, skills, lang, site }: PersonData) {
  const { name, username, role, photo, contact, sheet } = profile;

  return {
    "@type": "Person",
    "@id": personId(site),
    name,
    alternateName: [SITE_NAME, username],
    // "Backend Developer · Java · Spring Boot" -> "Backend Developer"
    jobTitle: role[lang].split("·")[0].trim(),
    url: new URL("/", site).href,
    ...(photo && { image: new URL(photo.src, site).href }),
    homeLocation: { "@type": "Place", name: sheet.base[lang] },
    sameAs: [contact.github, contact.linkedin],
    knowsAbout: skills
      .filter((skill) => skill.data.onShelf)
      .map((skill) => skill.data.name),
  };
}

export function buildPerson(data: PersonData) {
  return { "@context": context, ...personNode(data) };
}

export function buildWebSite(site: URL) {
  return {
    "@context": context,
    "@type": "WebSite",
    name: SITE_NAME,
    url: new URL("/", site).href,
    inLanguage: ["es", "en"],
  };
}

export function buildProfilePage(data: PersonData & { url: URL }) {
  return {
    "@context": context,
    "@type": "ProfilePage",
    url: data.url.href,
    inLanguage: data.lang,
    mainEntity: personNode(data),
  };
}

/** Breadcrumb trail, from the home page to the current one. */
export function buildBreadcrumbList(crumbs: { name: string; url: URL }[]) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url.href,
    })),
  };
}

/** JSON for a `<script>`: with `<` escaped, no value can close the tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
