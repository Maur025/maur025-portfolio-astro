import { describe, expect, it } from "vitest";
import {
  buildBreadcrumbList,
  buildPerson,
  buildProfilePage,
  buildWebSite,
  getCardSize,
  serializeJsonLd,
} from "../../src/lib/seo";

const site = new URL("https://example.com");

const profile = {
  name: "Ada Byron Lovelace",
  username: "ada",
  photo: { src: "/_astro/ada.webp", width: 10, height: 10, format: "webp" },
  role: {
    es: "Desarrolladora · Java",
    en: "Developer · Java",
  },
  contact: {
    email: "ada@example.com",
    github: "https://github.com/ada",
    linkedin: "https://www.linkedin.com/in/ada/",
  },
  sheet: { base: { es: "Londres", en: "London" } },
};

const fakeSkill = (name: string, onShelf: boolean) => ({
  data: { name, onShelf },
});

// Only the fields the builders read
const data = {
  profile,
  skills: [fakeSkill("Java", true), fakeSkill("Redis", false)],
  lang: "en",
  site,
} as unknown as Parameters<typeof buildPerson>[0];

describe("buildPerson", () => {
  it("describes the owner in the page language", () => {
    expect(buildPerson(data)).toEqual({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://example.com/#person",
      name: "Ada Byron Lovelace",
      alternateName: ["Mauro Moya", "ada"],
      jobTitle: "Developer",
      url: "https://example.com/",
      image: "https://example.com/_astro/ada.webp",
      homeLocation: { "@type": "Place", name: "London" },
      sameAs: ["https://github.com/ada", "https://www.linkedin.com/in/ada/"],
      knowsAbout: ["Java"],
    });
  });

  it("leaves no image when there is no photo", () => {
    const person = buildPerson({
      ...data,
      profile: { ...data.profile, photo: undefined },
    });

    expect(person).not.toHaveProperty("image");
  });

  it("never includes the email", () => {
    expect(JSON.stringify(buildPerson(data))).not.toContain("ada@example.com");
  });
});

describe("buildWebSite", () => {
  it("points to the site root", () => {
    expect(buildWebSite(site)).toMatchObject({
      "@type": "WebSite",
      name: "Mauro Moya",
      url: "https://example.com/",
    });
  });
});

describe("buildProfilePage", () => {
  it("has the person as its main entity", () => {
    const url = new URL("/en/about/", site);

    expect(buildProfilePage({ ...data, url })).toMatchObject({
      "@type": "ProfilePage",
      url: "https://example.com/en/about/",
      mainEntity: { "@type": "Person", "@id": "https://example.com/#person" },
    });
  });
});

describe("buildBreadcrumbList", () => {
  it("numbers the crumbs from 1", () => {
    const list = buildBreadcrumbList([
      { name: "Home", url: new URL("/", site) },
      { name: "Projects", url: new URL("/projects/", site) },
    ]);

    expect(list.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://example.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: "https://example.com/projects/",
      },
    ]);
  });
});

describe("getCardSize", () => {
  it.each([
    ["a large cover", 2112, 1109, { width: 1200, height: 630 }],
    ["a cover a bit short", 1280, 610, { width: 1162, height: 610 }],
    ["a vertical cover", 800, 1600, { width: 800, height: 420 }],
  ])("sizes the card for %s", (_name, width, height, card) => {
    expect(getCardSize({ width, height })).toEqual(card);
  });

  it("rejects an SVG cover, whatever its size", () => {
    const cover = { width: 1600, height: 900, format: "svg" };

    expect(getCardSize(cover)).toBeUndefined();
  });

  it("rejects a cover that is too small", () => {
    expect(getCardSize({ width: 599, height: 900 })).toBeUndefined();
  });
});

describe("serializeJsonLd", () => {
  it("cannot close the script tag and stays valid JSON", () => {
    const value = { name: "</script><script>" };
    const json = serializeJsonLd(value);

    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual(value);
  });
});
