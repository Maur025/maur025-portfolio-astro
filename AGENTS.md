# AGENTS.md

This file provides guidance to AI agents on how to interact with this repository. It is not a specification for humans.

## Commands

The package manager is pnpm. `astro ...` means `pnpm astro ...`.

```sh
pnpm dev            # localhost:4321 (agents use --background, see below)
pnpm build          # static output in dist/
pnpm preview
pnpm cv             # writes the CV PDFs (needs Google Chrome installed)
pnpm lint           # oxlint (lint:fix to apply)
pnpm check          # astro check (types)
pnpm test           # vitest run (test:watch for watch mode)
pnpm format         # prettier --write . (format:check is not part of CI)
```

Agents start the dev server in background mode (`pnpm dev --background`) and manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

Single test file or single case:

```sh
pnpm test tests/lib/projects.test.ts
pnpm test -t "rejects an unknown category"
```

CI (`.github/workflows/ci.yml`, Node 26) runs lint → check → test → build. Work goes to `develop`; a push to `main` deploys `dist/` to Cloudflare (`wrangler.jsonc`).

## Architecture

Static Astro 7 site, Tailwind v4, no UI framework and no CMS. Client JS is limited to small inline `<script>`s (mobile menu in `Nav.astro`, floating pill in `sections/FloatingNav.astro`, skill card in `SkillsPage.astro`, certificate sheets in `sections/about/Certifications.astro`, screenshot carousel in `sections/project/Gallery.astro`, pagination in `ui/Pagination.astro`, scroll reveal in `ui/Reveal.astro`, background image loading in `HomePage.astro`, CV download indicator in `ui/CvButton.astro`). The 3D room described in the README is planned, not implemented.

### One component per page, two thin routes

Spanish is the default (no prefix), English lives under `/en/`. Each file in `src/pages/` only renders a shared component from `src/components/` (`HomePage`, `ProjectsPage`, ...); `[slug].astro` also does `getStaticPaths` for its language. Components receive no `lang` prop: they derive it with `getLangFromUrl(Astro.url)`.

URL segments are translated (`/sobre-mi` ↔ `/en/about`, `/proyectos` ↔ `/en/projects`, `/habilidades` ↔ `/en/skills`). The mapping lives in `src/i18n/utils.ts`, which drives the language switcher and `hreflang` links. A new section needs its segment there, a path helper, and a page file in both `pages/` and `pages/en/`. Never hardcode internal paths; use those helpers.

### Pagination

The projects list and the certificates of the about page are split into pages in the browser by `ui/Pagination.astro`; every item stays in the HTML. Page sizes are in `src/lib/pagination.ts`. A paginated list needs an `id`, the `group/list` class and `getFirstPaintClass` on each item, so the extra items never flash. The counter and arrows come from `ui/StepControls.astro`, shared with the screenshot carousel.

### SEO and 404

- `layouts/BaseLayout.astro` writes canonical, `hreflang`, Open Graph and JSON-LD; absolute URLs come from `site` in `astro.config.mjs`. Pages only pass `title`, `description`, `image` and `jsonLd`.
- The structured data builders are pure functions in `src/lib/seo.ts`. The email is left out of them on purpose.
- The card of a `cover` is cut to 1200 × 630, or smaller with the same proportions (`getCardSize`). A cover too small for 600 × 315, or an SVG one such as the project placeholder, is not used: the page gets `src/assets/images/og/default.png`.
- A project's `<title>` uses the optional `metaTitle`, or `title` without it.
- Every page has exactly one `<h1>`, so project bodies start at `##` (a test checks it).
- Each language has its own 404 (`pages/404.astro`, `pages/en/404.astro`). A hook in `astro.config.mjs` moves the English one to `en/404.html`, the file Cloudflare serves.
- Renaming a project changes its URL: rename both `.md` files and add 301 rules to `public/_redirects` for each language, with and without the trailing slash.

### Three places for text

- UI strings: `src/i18n/ui.ts`, same keys in `es` and `en`.
- Short data strings: `{ es, en }` objects inside `src/data/*.json`, read with `[lang]`.
- Long content: `src/content/projects/<lang>/<slug>.md`, one file per language with the same name. `_plantilla.md` documents every field.

### Content collections

Schemas are in `src/content.config.ts`; pages query through `src/lib/` rather than calling `getCollection` with their own ordering.

- The build fails if a project is missing in one language, or if `featured` differs between translations (`src/lib/projects.ts`).
- Order in the JSON files is meaningful: experience and skills are shown as written.
- `stack` entries reference ids in `skills.json`; `onShelf` controls what the home shelf shows.
- A skill `icon` is a Simple Icons id, drawn by `ui/BrandIcon.astro`; without it, the `logo` monogram shows. An unknown id breaks the build.
- Optional fields that are absent must leave no trace in the page.

### CV in PDF

`pnpm cv` runs `scripts/cv/generate.ts` on plain Node, outside Astro (relative imports need the `.ts` extension). `data.ts` reads and validates the data, `template.ts` returns the HTML and `generate.ts` prints it with the local Chrome. It is not part of the build or CI.

- It writes the public `public/cv-<lang>.pdf` (committed, linked from the site) and, when `private/cv.json` exists, the full `private/cv-<lang>-completo.pdf`. Never commit anything from `private/` nor print its values.
- `private/cv.json` is written by the owner: `{ "phone": "…", "address": "…" }`, both required and no other keys.
- `src/data/cv.json` holds what only the CV shows: portfolio URL, points per job (keys are ids of `experience.json`), education, skills and languages. In `skills`, `{skill-NN}` becomes the name in `skills.json`. Name, role, degree (`professionalTitle`), about text and jobs come from the site data.
- Run `pnpm cv` after changing any data the CV uses and commit the public PDFs; nothing checks that they are up to date. Every run changes the internal date of the files, so commit them only when the content changed.
- Each CV must fit in one Letter page or the command fails and writes nothing. The Spanish one is nearly full.

### Tests

Vitest runs in plain Node, without the Astro runtime: tests mock `astro:content`, `astro/loaders` and `astro:i18n` with `vi.mock`. They cover `lib/`, `i18n/`, `scripts/cv/` (data and template), the schemas and the integrity of `src/data/`; there are no component tests.

## Conventions

- Code and comments in English; site content in Spanish and English; specs and docs in Spanish.
- Colors and fonts only through the `@theme` tokens in `src/styles/global.css`; no raw hex in components. Component `<style>` only when Tailwind cannot express it, with a comment saying why.
- Do not invent facts about the owner (metrics, achievements, clients, certificates). Missing data stays as a visible placeholder.
- Accessibility floor: 4.5:1 text contrast, controls at least 44px, visible focus, `prefers-reduced-motion`, content usable without JavaScript.
- Folders are created when needed; no empty scaffolding.

## Reference documents

- `PRODUCT.md`: audience, positioning (backend first) and constraints.
- `DESIGN.md`: design system and named rules; read it before UI work.
- `specs/NN-*.md`: one spec per feature, implemented on a `spec-NN-slug` branch (`specs/.spec-config.yml`).
- `references/`: planning notes and the approved design mockups. Read only; excluded from type check, lint and build.
