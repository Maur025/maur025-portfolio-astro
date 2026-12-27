import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getCvData, readPrivateData, readSources } from "../../scripts/cv/data";

const localized = (text: string) => ({ es: `${text} es`, en: `${text} en` });

const sources = () => ({
  profile: [
    {
      id: "profile",
      name: "Name",
      photo: "../assets/photo.webp",
      role: localized("role"),
      professionalTitle: localized("degree"),
      contact: {
        email: "a@b.c",
        github: "https://github.com/user",
        linkedin: "https://linkedin.com/in/user",
      },
      sheet: { base: localized("city") },
      about: { intro: localized("intro") },
    },
  ],
  experience: [
    {
      id: "experience-1",
      company: "Company",
      role: localized("job"),
      period: "[2023 – 2026]",
      summary: localized("summary"),
    },
  ],
  skills: [
    { id: "skill-01", name: "Java" },
    { id: "skill-03", name: "Spring Boot" },
  ],
  cv: {
    portfolio: { es: "https://site.dev", en: "https://site.dev/en/" },
    highlights: { "experience-1": [localized("point")] },
    education: [
      {
        degree: localized("title"),
        place: "Place",
        period: localized("when"),
      },
    ],
    skills: [
      {
        area: localized("area"),
        items: [
          "{skill-01} / {skill-03}",
          { es: "{skill-01} (básico)", en: "{skill-01} (basic)" },
        ],
      },
    ],
    languages: [localized("language"), "Esperanto"],
  },
});

const privateData = { phone: "000 111", address: "Secret street 1" };

describe("getCvData", () => {
  it("returns every text in the requested language", () => {
    const data = getCvData("en", sources());

    expect(data).toMatchObject({
      professionalTitle: "degree en",
      role: "role en",
      portfolio: "https://site.dev/en/",
      about: "intro en",
      education: [{ degree: "title en", place: "Place", period: "when en" }],
      languages: ["language en", "Esperanto"],
    });
    expect(data.experience[0].highlights).toEqual(["point en"]);
  });

  it("replaces skill ids with their names", () => {
    expect(getCvData("es", sources()).skills[0].items).toEqual([
      "Java / Spring Boot",
      "Java (básico)",
    ]);
  });

  it("removes the brackets of a period", () => {
    expect(getCvData("es", sources()).experience[0].period).toBe("2023 – 2026");
  });

  it("leaves a job without highlights with an empty list", () => {
    const input = sources();
    input.cv.highlights = {} as typeof input.cv.highlights;

    expect(getCvData("es", input).experience[0].highlights).toEqual([]);
  });

  it("shows only the city without private data", () => {
    const data = getCvData("es", sources());

    expect(data.location).toBe("city es");
    expect(data).not.toHaveProperty("phone");
  });

  it("adds the phone and the address with private data", () => {
    expect(getCvData("es", sources(), privateData)).toMatchObject({
      phone: "000 111",
      location: "Secret street 1",
    });
  });

  it("names an unknown skill id", () => {
    const input = sources();
    input.cv.skills[0].items = ["{skill-99}"];

    expect(() => getCvData("es", input)).toThrow('"skill-99"');
  });

  it("names an unknown experience id", () => {
    const input = sources();
    Object.assign(input.cv.highlights, { "experience-99": [] });

    expect(() => getCvData("es", input)).toThrow('"experience-99"');
  });

  it("names the field missing in the private data", () => {
    expect(() => getCvData("es", sources(), { phone: "000 111" })).toThrow(
      /private\/cv\.json[\s\S]*address/,
    );
  });

  it("does not show private values in the error", () => {
    const invalid = { phone: 70000000, address: "", extra: "Secret street 1" };
    let message = "";
    try {
      getCvData("es", sources(), invalid);
    } catch (error) {
      message = (error as Error).message;
    }

    expect(message).toContain("phone");
    expect(message).not.toContain("70000000");
    expect(message).not.toContain("Secret street");
  });

  it.each(["es", "en"] as const)("reads the real data in %s", (lang) => {
    const data = getCvData(lang, readSources());

    expect(existsSync(data.photo)).toBe(true);
    expect(JSON.stringify(data)).not.toContain("{skill-");
  });
});

describe("readPrivateData", () => {
  it("returns undefined when the file does not exist", () => {
    const missing = new URL("./no-such-file.json", import.meta.url);

    expect(readPrivateData(missing)).toBeUndefined();
  });

  it("does not quote a file that is not valid JSON", () => {
    // This test file is a handy example of a text that is not JSON.
    const notJson = new URL(import.meta.url);

    expect(() => readPrivateData(notJson)).toThrow(
      /^Invalid private\/cv\.json\n  It is not valid JSON$/,
    );
  });
});
