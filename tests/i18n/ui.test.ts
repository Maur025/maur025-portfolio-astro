import { describe, expect, it } from "vitest";
import { defaultLang, languages, ui } from "../../src/i18n/ui";

const langs = Object.keys(languages) as (keyof typeof ui)[];

describe("ui translations", () => {
  it("has a dictionary for every language", () => {
    expect(Object.keys(ui).sort()).toEqual([...langs].sort());
  });

  it("uses a configured language as default", () => {
    expect(langs).toContain(defaultLang);
  });

  it("has the same keys in every language", () => {
    const referenceKeys = Object.keys(ui[defaultLang]).sort();
    for (const lang of langs) {
      expect(Object.keys(ui[lang]).sort(), `language "${lang}"`).toEqual(
        referenceKeys,
      );
    }
  });

  it("has no empty translations", () => {
    for (const lang of langs) {
      for (const [key, value] of Object.entries(ui[lang])) {
        expect(value.trim(), `${lang}:${key}`).not.toBe("");
      }
    }
  });
});
