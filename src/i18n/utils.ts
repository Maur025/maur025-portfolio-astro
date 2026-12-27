import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLang, languages, ui, type Lang, type UiKey } from "./ui";

export const supportedLangs = Object.keys(languages) as Lang[];

// URL segment of each translated section in each language
const projectsSegment: Record<Lang, string> = {
  es: "proyectos",
  en: "projects",
};
const aboutSegment: Record<Lang, string> = {
  es: "sobre-mi",
  en: "about",
};
const skillsSegment: Record<Lang, string> = {
  es: "habilidades",
  en: "skills",
};
const translatedSegments = [projectsSegment, aboutSegment, skillsSegment];

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && Object.hasOwn(languages, value);
}

/** Language of the current page, taken from the first URL segment. */
export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split("/");
  return isLang(firstSegment) ? firstSegment : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key];
  };
}

/**
 * Same page as `url`, but in `targetLang`: swaps the prefix and translates the
 * section segment.
 */
export function getPathInLang(url: URL, targetLang: Lang): string {
  const currentLang = getLangFromUrl(url);
  const prefix = `/${currentLang}`;
  const pathWithoutLang =
    currentLang !== defaultLang && url.pathname.startsWith(prefix)
      ? url.pathname.slice(prefix.length)
      : url.pathname;

  // A missing page has no translation: offer the other language's home
  if (/^\/404(\.html|\/)?$/.test(pathWithoutLang)) {
    return getRelativeLocaleUrl(targetLang, "/");
  }

  const segments = pathWithoutLang.split("/");
  const section = translatedSegments.find(
    (names) => names[currentLang] === segments[1],
  );
  if (section) {
    segments[1] = section[targetLang];
  }

  return getRelativeLocaleUrl(targetLang, segments.join("/"));
}

/** Projects list, or the detail page of `slug`, in one language. */
export function getProjectsPath(lang: Lang, slug?: string): string {
  const path = [projectsSegment[lang], slug].filter(Boolean).join("/");
  return getRelativeLocaleUrl(lang, `/${path}`);
}

export function getAboutPath(lang: Lang): string {
  return getRelativeLocaleUrl(lang, `/${aboutSegment[lang]}`);
}

export function getSkillsPath(lang: Lang): string {
  return getRelativeLocaleUrl(lang, `/${skillsSegment[lang]}`);
}

/** Public PDF of the CV, written by `pnpm cv`. */
export function getCvPath(lang: Lang): string {
  return `/cv-${lang}.pdf`;
}

/** Name the CV is saved with when downloaded. */
export function getCvFileName(lang: Lang): string {
  return `cv-mauro-moya-${lang}.pdf`;
}
