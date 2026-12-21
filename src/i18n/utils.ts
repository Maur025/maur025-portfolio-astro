import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLang, languages, ui, type Lang, type UiKey } from "./ui";

export const supportedLangs = Object.keys(languages) as Lang[];

// URL segment of the projects section in each language
const projectsSegment: Record<Lang, string> = {
  es: "proyectos",
  en: "projects",
};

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
 * projects segment.
 */
export function getPathInLang(url: URL, targetLang: Lang): string {
  const currentLang = getLangFromUrl(url);
  const prefix = `/${currentLang}`;
  const pathWithoutLang =
    currentLang !== defaultLang && url.pathname.startsWith(prefix)
      ? url.pathname.slice(prefix.length)
      : url.pathname;

  const segments = pathWithoutLang.split("/");
  if (segments[1] === projectsSegment[currentLang]) {
    segments[1] = projectsSegment[targetLang];
  }

  return getRelativeLocaleUrl(targetLang, segments.join("/"));
}

/** Projects list, or the detail page of `slug`, in one language. */
export function getProjectsPath(lang: Lang, slug?: string): string {
  const path = [projectsSegment[lang], slug].filter(Boolean).join("/");
  return getRelativeLocaleUrl(lang, `/${path}`);
}
