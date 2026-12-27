import { describe, expect, it } from "vitest";
import { getCvData, readSources } from "../../scripts/cv/data";
import { renderCv } from "../../scripts/cv/template";

const privateData = { phone: "000 111 222", address: "Secret street 1" };

const realData = (lang: "es" | "en", secret?: typeof privateData) => ({
  ...getCvData(lang, readSources(), secret),
  photo: "data:image/webp;base64,AAAA",
});

describe("renderCv", () => {
  it("keeps private data out of the public version", () => {
    const html = renderCv(realData("es"));

    expect(html).toContain("La Paz, Bolivia");
    expect(html).not.toContain(privateData.phone);
    expect(html).not.toContain(privateData.address);
    expect(html).not.toContain("Disponible en la versión completa");
  });

  it("shows the phone and the address in the full version", () => {
    const html = renderCv(realData("es", privateData));

    expect(html).toContain(privateData.phone);
    expect(html).toContain(privateData.address);
  });

  it("puts the professional title before the role", () => {
    const data = realData("es");
    const html = renderCv(data);

    expect(html.indexOf(data.professionalTitle)).toBeGreaterThan(
      html.indexOf("<h1>"),
    );
    expect(html.indexOf(data.role)).toBeGreaterThan(
      html.indexOf(data.professionalTitle),
    );
  });

  it("links the email and the profiles", () => {
    const data = realData("en");
    const html = renderCv(data);

    for (const href of [
      `mailto:${data.email}`,
      data.github,
      data.linkedin,
      data.portfolio,
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("uses the section titles of the language", () => {
    const html = renderCv(realData("en"));

    expect(html).toContain('<html lang="en">');
    expect(html).toContain("<h2>Experience</h2>");
    expect(html).not.toContain("<h2>Experiencia</h2>");
  });

  it("escapes the text", () => {
    const html = renderCv({
      ...realData("es"),
      about: `<script>alert("x")</script> & more`,
      portfolio: `https://site.dev/"><img>`,
    });

    expect(html).not.toContain("<script>");
    expect(html).not.toContain('"><img>');
    expect(html).toContain("&#60;script&#62;");
  });

  it("draws no list for a job without highlights", () => {
    const data = realData("es");
    const html = renderCv({
      ...data,
      experience: [{ ...data.experience[0], highlights: [] }],
      skills: [],
      languages: [],
    });

    expect(html).not.toContain("<ul>");
  });
});
