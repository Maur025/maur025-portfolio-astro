import { existsSync } from "node:fs";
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
  getAboutPath,
  getCvPath,
  getLangFromUrl,
  getPathInLang,
  getProjectsPath,
  getSkillsPath,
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

  it("does not match prototype keys as languages", () => {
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
  it("goes from the 404 page to the other language's home", () => {
    for (const path of ["/404", "/404/", "/404.html"]) {
      expect(getPathInLang(url(path), "en")).toBe("/en/");
      expect(getPathInLang(url(path), "es")).toBe("/");
    }
    for (const path of ["/en/404", "/en/404/", "/en/404.html"]) {
      expect(getPathInLang(url(path), "es")).toBe("/");
      expect(getPathInLang(url(path), "en")).toBe("/en/");
    }
  });

  it("does not treat other paths ending in 404 as the 404 page", () => {
    expect(getPathInLang(url("/blog/404"), "en")).toBe("/en/blog/404");
  });

  it("adds the prefix when going from the default language", () => {
    expect(getPathInLang(url("/blog"), "en")).toBe("/en/blog");
    expect(getPathInLang(url("/"), "en")).toBe("/en/");
  });

  it("strips the current prefix when going to the default language", () => {
    expect(getPathInLang(url("/en/blog"), "es")).toBe("/blog");
    expect(getPathInLang(url("/en/"), "es")).toBe("/");
  });

  it("translates the projects segment from es to en", () => {
    expect(getPathInLang(url("/proyectos"), "en")).toBe("/en/projects");
    expect(getPathInLang(url("/proyectos/"), "en")).toBe("/en/projects/");
    expect(getPathInLang(url("/proyectos/my-app/"), "en")).toBe(
      "/en/projects/my-app/",
    );
  });

  it("translates the projects segment from en to es", () => {
    expect(getPathInLang(url("/en/projects"), "es")).toBe("/proyectos");
    expect(getPathInLang(url("/en/projects/my-app/"), "es")).toBe(
      "/proyectos/my-app/",
    );
  });

  it("translates the about segment from es to en", () => {
    expect(getPathInLang(url("/sobre-mi"), "en")).toBe("/en/about");
    expect(getPathInLang(url("/sobre-mi/"), "en")).toBe("/en/about/");
  });

  it("translates the about segment from en to es", () => {
    expect(getPathInLang(url("/en/about"), "es")).toBe("/sobre-mi");
    expect(getPathInLang(url("/en/about/"), "es")).toBe("/sobre-mi/");
  });

  it("translates the skills segment from es to en", () => {
    expect(getPathInLang(url("/habilidades"), "en")).toBe("/en/skills");
    expect(getPathInLang(url("/habilidades/"), "en")).toBe("/en/skills/");
  });

  it("translates the skills segment from en to es", () => {
    expect(getPathInLang(url("/en/skills"), "es")).toBe("/habilidades");
    expect(getPathInLang(url("/en/skills/"), "es")).toBe("/habilidades/");
  });

  it("only translates the first segment", () => {
    expect(getPathInLang(url("/proyectos/proyectos"), "en")).toBe(
      "/en/projects/proyectos",
    );
    expect(getPathInLang(url("/blog/proyectos"), "en")).toBe(
      "/en/blog/proyectos",
    );
  });

  it("keeps the route when the language does not change", () => {
    expect(getPathInLang(url("/en/projects"), "en")).toBe("/en/projects");
    expect(getPathInLang(url("/proyectos"), "es")).toBe("/proyectos");
  });

  it("delegates the final URL to Astro with the unprefixed route", () => {
    getRelativeLocaleUrlMock.mockClear();
    getPathInLang(url("/en/blog"), "es");
    expect(getRelativeLocaleUrlMock).toHaveBeenCalledWith("es", "/blog");
  });
});

describe("getProjectsPath", () => {
  it("builds the list path of each language", () => {
    expect(getProjectsPath("es")).toBe("/proyectos");
    expect(getProjectsPath("en")).toBe("/en/projects");
  });

  it("builds the detail path of each language", () => {
    expect(getProjectsPath("es", "my-app")).toBe("/proyectos/my-app");
    expect(getProjectsPath("en", "my-app")).toBe("/en/projects/my-app");
  });
});

describe("getAboutPath", () => {
  it("builds the about path of each language", () => {
    expect(getAboutPath("es")).toBe("/sobre-mi");
    expect(getAboutPath("en")).toBe("/en/about");
  });
});

describe("getSkillsPath", () => {
  it("builds the skills path of each language", () => {
    expect(getSkillsPath("es")).toBe("/habilidades");
    expect(getSkillsPath("en")).toBe("/en/skills");
  });
});

describe("getCvPath", () => {
  it.each(["es", "en"] as const)("points to a published PDF in %s", (lang) => {
    const file = new URL(`../../public${getCvPath(lang)}`, import.meta.url);

    expect(getCvPath(lang)).toBe(`/cv-${lang}.pdf`);
    expect(existsSync(file), "run `pnpm cv`").toBe(true);
  });
});
