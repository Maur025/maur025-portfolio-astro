import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLang, languages, ui, type Lang, type UiKey } from "./ui";

export const supportedLangs = Object.keys(languages) as Lang[];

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

/** Same page as `url`, but in `targetLang` (keeps the route, swaps the prefix). */
export function getPathInLang(url: URL, targetLang: Lang): string {
  const currentLang = getLangFromUrl(url);
  const prefix = `/${currentLang}`;
  const pathWithoutLang =
    currentLang !== defaultLang && url.pathname.startsWith(prefix)
      ? url.pathname.slice(prefix.length)
      : url.pathname;
  return getRelativeLocaleUrl(targetLang, pathWithoutLang);
}
