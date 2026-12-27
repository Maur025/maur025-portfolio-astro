// HTML of the CV, a Letter sheet meant only to be printed. The layout comes from
// references/template/cv/cv-template.html.
import { ui } from "../../src/i18n/ui.ts";
import type { CvData } from "./data.ts";

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const list = (items: string[]) =>
  items.length
    ? `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`
    : "";

const link = (href: string, content: string) =>
  `<a href="${escape(href)}">${content}</a>`;

const paths = {
  phone:
    "M8 6l2 0 1 3-1.500 1.200a8 8 0 0 0 4.300 4.300L15 13l3 1v2c0 1.200-1 2-2 2C10.500 18 6 13.500 6 8c0-1 .8-2 2-2z",
  email: "M5.500 7.500h13v9h-13zM5.500 8l6.500 5 6.500-5",
  location:
    "M12 5a4.500 4.500 0 0 0-4.500 4.500C7.500 13 12 19 12 19s4.500-6 4.500-9.500A4.500 4.500 0 0 0 12 5zM12 8a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z",
};

const icon = (name: keyof typeof paths) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="${paths[name]}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

const styles = `
  :root {
    --ink: #000;
    --paper: #fff;
    --rule: 1px solid var(--ink);
    --font: Cambria, Caladea, "Noto Serif", Georgia, serif;
    --aside: 51mm;
  }
  @page { size: letter; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--paper); color: var(--ink); font: 10pt/1.25 var(--font); }
  a { color: inherit; text-decoration: none; }
  ul { padding-left: 4.5mm; }

  .sheet {
    width: 215.9mm;
    min-height: 279mm;
    padding: 8mm 10.5mm;
    display: flex;
    flex-direction: column;
  }

  /* Header */
  .masthead {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8mm;
    margin-bottom: 4mm;
  }
  .identity { flex: 1; text-align: center; }
  h1 {
    font-size: 29pt;
    line-height: 1.05;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    text-wrap: balance;
  }
  .degree {
    margin-top: 1mm;
    font-size: 12.5pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .role { margin-top: 1mm; font-size: 10.5pt; }
  .photo {
    flex: none;
    width: 30mm;
    height: 38mm;
    object-fit: cover;
    object-position: 50% 25%; /* keeps the hair and the shoulders */
  }
  .contact {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1mm 5mm;
    padding: 1.5mm 0;
    border-block: var(--rule);
  }
  .contact > * { display: flex; align-items: center; gap: 1.5mm; }
  .contact svg { flex: none; width: 5mm; height: 5mm; }

  /* Sections */
  h2 { font-size: 11.5pt; text-transform: uppercase; }
  .about { padding: 2.5mm 0 3.5mm; border-bottom: var(--rule); }
  .about p { text-align: justify; }
  .columns {
    flex: 1;
    display: grid;
    grid-template-columns: var(--aside) 1fr;
    margin-top: 3mm;
  }
  aside {
    padding: 3mm 4mm 0 0;
    border-right: var(--rule);
    font-size: 8.5pt;
    line-height: 1.2;
  }
  aside h3 { font-size: 9pt; }
  aside section + section { margin-top: 3.5mm; }
  .education { padding-bottom: 3.5mm; border-bottom: var(--rule); }
  .education article + article { margin-top: 2mm; }
  .main { padding: 3mm 0 0 7mm; display: flex; flex-direction: column; }
  .job { margin-bottom: 6mm; break-inside: avoid; }
  .job h3 { font-size: 10.5pt; }
  .job .details { margin-left: 23mm; }
  .position { font-style: italic; text-transform: uppercase; }
  .links {
    margin-top: auto;
    padding-top: 4mm;
    border-top: var(--rule);
    overflow-wrap: anywhere;
  }
  .links b { text-transform: uppercase; }
`;

/** `data.photo` must be a URL the browser can load, such as a data URI. */
export function renderCv(data: CvData): string {
  const t = ui[data.lang];
  const name = escape(data.name);
  const heading = (key: keyof typeof t) => `<h2>${escape(t[key])}</h2>`;

  const contact = [
    data.phone && `<span>${icon("phone")}${escape(data.phone)}</span>`,
    link(`mailto:${data.email}`, `${icon("email")}${escape(data.email)}`),
    `<span>${icon("location")}${escape(data.location)}</span>`,
  ];

  const education = data.education.map(
    (entry) => `<article>
      <h3>${escape(entry.degree)}</h3>
      <p>${escape(entry.place)}</p>
      <p>${escape(entry.period)}</p>
    </article>`,
  );

  const skills = data.skills.map(
    (group) => `<h3>${escape(group.area)}</h3>${list(group.items)}`,
  );

  const jobs = data.experience.map(
    (job) => `<article class="job">
      <h3>${escape(job.period)} | ${escape(job.company.toUpperCase())}</h3>
      <div class="details">
        <p class="position">${escape(job.role)}</p>
        <p>${escape(job.summary)}</p>
        ${list(job.highlights)}
      </div>
    </article>`,
  );

  const links = [
    ["GitHub", data.github],
    [t["cv.portfolio"], data.portfolio],
    ["LinkedIn", data.linkedin],
  ].map(
    ([label, url]) =>
      `<p><b>${escape(label)}: </b>${link(url, escape(url))}</p>`,
  );

  return `<!doctype html>
<html lang="${data.lang}">
<head>
<meta charset="utf-8">
<title>CV - ${name}</title>
<style>${styles}</style>
</head>
<body>
<main class="sheet">
  <header>
    <div class="masthead">
      <div class="identity">
        <h1>${name}</h1>
        <p class="degree">${escape(data.professionalTitle)}</p>
        <p class="role">${escape(data.role)}</p>
      </div>
      <img class="photo" src="${escape(data.photo)}" alt="${escape(t["cv.photoAlt"])} ${name}">
    </div>
    <div class="contact">${contact.filter(Boolean).join("")}</div>
  </header>
  <section class="about">
    ${heading("cv.about")}
    <p>${escape(data.about)}</p>
  </section>
  <div class="columns">
    <aside>
      <section class="education">${heading("cv.education")}${education.join("")}</section>
      <section>${heading("cv.skills")}${skills.join("")}</section>
      <section>${heading("cv.languages")}${list(data.languages)}</section>
    </aside>
    <div class="main">
      <section>${heading("cv.experience")}${jobs.join("")}</section>
      <section class="links">${links.join("")}</section>
    </div>
  </div>
</main>
</body>
</html>
`;
}
