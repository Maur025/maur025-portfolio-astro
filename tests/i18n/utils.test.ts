import { describe, expect, it, vi } from "vitest";

const getRelativeLocaleUrlMock = vi.hoisted(() =>
  vi.fn((lang: string, path: string) =>
    lang === "es" ? path : `/${lang}${path}`,
  ),
);

vi.mock("astro:i18n", () => ({
  getRelativeLocaleUrl: getRelativeLocaleUrlMock,
}));

import { ui } from "../../src/i18n/ui";
import {
  getLangFromUrl,
  getPathInLang,
  supportedLangs,
  useTranslations,
} from "../../src/i18n/utils";

const url = (path: string) => new URL(`https://example.com${path}`);

describe("supportedLangs", () => {
  it("lists every configured language", () => {
    expect(supportedLangs).toEqual(["es", "en"]);
  });
});

describe("getLangFromUrl", () => {
  it("falls back to the default language on the root path", () => {
    expect(getLangFromUrl(url("/"))).toBe("es");
  });

  it("detects a language prefix", () => {
    expect(getLangFromUrl(url("/en/"))).toBe("en");
    expect(getLangFromUrl(url("/en/projects"))).toBe("en");
  });

  it("falls back to the default language for unknown prefixes", () => {
    expect(getLangFromUrl(url("/fr/"))).toBe("es");
    expect(getLangFromUrl(url("/projects"))).toBe("es");
  });

  // Known bug: `value in languages` also matches prototype keys. Remove `.fails` once fixed.
  it.fails("does not match prototype keys as languages", () => {
    expect(getLangFromUrl(url("/constructor"))).toBe("es");
  });
});

describe("useTranslations", () => {
  it("returns the text of the requested language", () => {
    expect(useTranslations("es")("nav.projects")).toBe(ui.es["nav.projects"]);
    expect(useTranslations("en")("nav.projects")).toBe(ui.en["nav.projects"]);
  });
});

describe("getPathInLang", () => {
  it("adds the prefix when going from the default language", () => {
    expect(getPathInLang(url("/projects"), "en")).toBe("/en/projects");
    expect(getPathInLang(url("/"), "en")).toBe("/en/");
  });

  it("strips the current prefix when going to the default language", () => {
    expect(getPathInLang(url("/en/projects"), "es")).toBe("/projects");
    expect(getPathInLang(url("/en/"), "es")).toBe("/");
  });

  it("keeps the route when the language does not change", () => {
    expect(getPathInLang(url("/en/projects"), "en")).toBe("/en/projects");
    expect(getPathInLang(url("/projects"), "es")).toBe("/projects");
  });

  it("delegates the final URL to Astro with the unprefixed route", () => {
    getRelativeLocaleUrlMock.mockClear();
    getPathInLang(url("/en/about"), "es");
    expect(getRelativeLocaleUrlMock).toHaveBeenCalledWith("es", "/about");
  });
});
