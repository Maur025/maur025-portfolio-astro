// `pnpm cv`: prints the CV to PDF with the Chrome installed in this computer.
// Every PDF is built in memory, so a failure leaves the files on disk untouched.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, type Browser } from "playwright-core";
import { getCvData, readPrivateData, readSources } from "./data.ts";
import { renderCv } from "./template.ts";

const ROOT = new URL("../../", import.meta.url);
const LANGS = ["es", "en"] as const;

const PX_PER_MM = 96 / 25.4;
const PAGE = { width: 215.9, height: 279.4 }; // Letter, in mm
// The photo prints at 30 × 38 mm: this covers that box at 300 dpi.
const PHOTO = { width: 355, height: 449 };

async function launchChrome(): Promise<Browser> {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch (error) {
    const [reason] = (error as Error).message.split("\n");
    throw new Error(
      `Could not open Google Chrome. Is it installed?\n  ${reason}`,
    );
  }
}

/** The original photo is far bigger than needed and would bloat each PDF. */
async function shrinkPhoto(browser: Browser, file: string): Promise<string> {
  const type = extname(file).slice(1).replace("jpg", "jpeg");
  const source = `data:image/${type};base64,${readFileSync(file, "base64")}`;
  const page = await browser.newPage();

  const result = await page.evaluate(
    async ({ source, box }) => {
      const image = new Image();
      image.src = source;
      await image.decode();

      const scale = Math.min(
        1,
        Math.max(box.width / image.width, box.height / image.height),
      );
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext("2d")!;
      context.imageSmoothingQuality = "high";
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.85);
    },
    { source, box: PHOTO },
  );

  await page.close();
  return result;
}

async function printPdf(
  browser: Browser,
  html: string,
  label: string,
): Promise<Buffer> {
  const page = await browser.newPage({
    viewport: {
      width: Math.round(PAGE.width * PX_PER_MM),
      height: Math.round(PAGE.height * PX_PER_MM),
    },
  });
  await page.emulateMedia({ media: "print" });
  await page.setContent(html);

  const height = await page.evaluate(async () => {
    await document.fonts.ready;
    return document.querySelector(".sheet")!.getBoundingClientRect().height;
  });
  const excess = height / PX_PER_MM - PAGE.height;
  // Half a pixel of slack for layout rounding
  if (excess > 0.5 / PX_PER_MM) {
    throw new Error(
      `The ${label} CV does not fit in one page: ${excess.toFixed(1)} mm too long`,
    );
  }

  const pdf = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  await page.close();
  return pdf;
}

async function main() {
  const sources = readSources();
  const privateData = readPrivateData(new URL("private/cv.json", ROOT));
  // The public version never receives the private data.
  const versions = LANGS.map((lang) => ({
    label: `${lang} public`,
    file: new URL(`public/cv-${lang}.pdf`, ROOT),
    data: getCvData(lang, sources),
  }));
  if (privateData !== undefined) {
    versions.push(
      ...LANGS.map((lang) => ({
        label: `${lang} full`,
        file: new URL(`private/cv-${lang}-completo.pdf`, ROOT),
        data: getCvData(lang, sources, privateData),
      })),
    );
  }

  const browser = await launchChrome();
  const files: { file: URL; pdf: Buffer }[] = [];
  try {
    const photo = await shrinkPhoto(browser, versions[0].data.photo);
    for (const { label, file, data } of versions) {
      const html = renderCv({ ...data, photo });
      files.push({ file, pdf: await printPdf(browser, html, label) });
    }
  } finally {
    await browser.close();
  }

  for (const { file, pdf } of files) {
    mkdirSync(new URL(".", file), { recursive: true });
    writeFileSync(file, pdf);
    console.log(relative(fileURLToPath(ROOT), fileURLToPath(file)));
  }
  if (privateData === undefined) {
    console.warn("private/cv.json is missing: the full versions were skipped");
  }
}

try {
  await main();
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
