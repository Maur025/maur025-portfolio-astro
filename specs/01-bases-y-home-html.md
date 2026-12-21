# SPEC 01 — Bases del sitio y Home HTML (es/en) desde el template

> **Status:** Implementado
> **Depends on:** ninguna
> **Date:** 2026-12-19
> **Objective:** Adaptar el template de referencia "Portafolio · Noche lo-fi" a Astro: tokens, fuentes, i18n es/en, colecciones con placeholders y el Home HTML completo (nav, hero, proyectos destacados, estante de skills, ficha y hojas, footer).

## Por qué existe este spec

El template (`references/template/portafolio-noche-lo-fi/`) es un lienzo de 7 pantallas con estilos inline y React de exportación: no es código reutilizable, solo diseño. Implementarlo entero no cabe en un spec. Este spec cubre solo la web HTML (MVP) y deja fuera 3D, CV, móvil específico y el resto de páginas. Las decisiones de base ya están en `references/planning/portafolio_decisiones_web.md` y este spec no las reabre.

## Alcance

**Dentro:**

- Tokens de color y tipografía en `@theme` de `src/styles/global.css` (incluye colores de apoyo del diseño: `border`, `surface-bar`, `bg-alt`, `bg-deep`, `paper`, `wood`, `interactive-hover`).
- Fuentes Space Grotesk, Inter y JetBrains Mono con la Fonts API de Astro.
- i18n: `es` sin prefijo, `en` bajo `/en/`, diccionarios, selector ES/EN, `hreflang` y `lang` correctos.
- `BaseLayout` con meta, `hreflang`, fuentes y estilos globales.
- Componentes UI: `Window`, `Sheet`, `Spine`, `Button` (primario, secundario, deshabilitado).
- Secciones del Home: Nav, Hero (con póster isométrico SVG estático), Proyectos destacados, Estante de skills, Ficha y hojas del escritorio, Footer.
- Colecciones Zod: `skills`, `projects`, `profile`, `experience`, `certifications`.
- Datos 100 % placeholder en formato `[corchetes]`, pensados para que el autor los reemplace a mano.
- Responsive básico (el layout del template ya usa flex-wrap) y foco visible, botones ≥ 44 px.
- Botones "Explorar en 3D" y "Descargar CV" visibles pero deshabilitados.

**Fuera de alcance (specs futuros):**

- Isla 3D, Three.js, GLBs, escena, pantalla de la laptop, aviso móvil de carga 3D.
- Páginas `/proyectos`, `/proyectos/[slug]`, `/sobre-mi`, `/skills` (y equivalentes `/en/`).
- CV en PDF (`/cv/print/[lang]`, Playwright, `cv-es.pdf`, `cv-en.pdf`).
- Página 404.
- Hosting, dominio y analíticas de Cloudflare.
- Contenido real (nombre, foto, textos, proyectos): lo carga el autor después.
- Logos SVG reales de tecnologías (se usan monogramas provisionales).
- Página de sistema visual (`Sistema.dc.html`): solo se usa como referencia de tokens.

## Modelo de datos

Esquemas en `src/content.config.ts`. Texto corto bilingüe usa `{ es, en }`; texto largo usa un archivo por idioma.

```ts
const localized = z.object({ es: z.string(), en: z.string() });

const skills = defineCollection({
  loader: file("src/data/skills.json"),
  schema: z.object({
    name: z.string(),
    logo: z.string(), // monogram id for now; SVG id later
    category: z.enum(["language", "framework", "tool", "infra"]),
    onShelf: z.boolean().default(false),
    summary: localized,
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160),
      stack: z.array(reference("skills")),
      cover: image(),
      repo: z.url().optional(),
      demo: z.url().optional(),
      caseStudy: z.boolean().default(false),
      featured: z.boolean().default(false),
      order: z.number(),
    }),
});

const profile = defineCollection({
  loader: file("src/data/profile.json"),
  schema: z.object({
    name: z.string(),
    role: localized,
    tagline: localized,
    contact: z.object({
      email: z.string(),
      github: z.url(),
      linkedin: z.url(),
    }),
    // character sheet: stats, base, languages, mode
    sheet: z.object({
      class: localized,
      stats: z.array(
        z.object({ label: localized, value: z.number().min(0).max(100) }),
      ),
      base: localized,
      languages: z.array(localized),
      mode: localized,
    }),
  }),
});

const experience = defineCollection({
  loader: file("src/data/experience.json"),
  schema: z.object({
    company: z.string(),
    role: localized,
    period: z.string(),
    summary: localized,
  }),
});

const certifications = defineCollection({
  loader: file("src/data/certifications.json"),
  schema: z.object({ title: localized, issuer: z.string(), year: z.number() }),
});
```

Convenciones:

- Proyectos: `src/content/projects/es/<slug>.md` y `src/content/projects/en/<slug>.md`; el idioma se deduce de la carpeta.
- `projects.stack` referencia ids de `skills`.
- Placeholders: todo texto pendiente va entre `[corchetes]`; la portada es una imagen genérica en `src/assets/`.
- Diccionarios de UI: `src/i18n/ui.ts` con `{ es: {...}, en: {...} }` y helper `useTranslations(lang)` en `src/i18n/utils.ts`.

## Plan de implementación

Cada paso deja el sitio compilando (`pnpm build`).

1. **Tokens y fuentes.** Definir `@theme` en `src/styles/global.css` (colores, familias, escala display/h2/h3/body/mono) y configurar la Fonts API en `astro.config.mjs`. Verificación: una clase `bg-bg text-text font-body` aplica en `index.astro`.
2. **i18n y layout base.** Configurar `i18n` en `astro.config.mjs`, crear `src/i18n/ui.ts`, `src/i18n/utils.ts` y `src/layouts/BaseLayout.astro` (meta, `lang`, `hreflang`, fuentes). Verificación: `/` con `lang="es"` y `/en/` con `lang="en"`.
3. **Esquemas y datos de ejemplo.** Crear `src/content.config.ts`, `src/data/*.json` y 3 proyectos placeholder por idioma con portada genérica. Verificación: `pnpm build` valida los esquemas sin errores.
4. **Componentes UI.** Crear `Button`, `Window`, `Sheet`, `Spine` en `src/components/ui/` con foco visible y objetivo táctil ≥ 44 px. Verificación: renderizarlos temporalmente en `index.astro`.
5. **Nav y Footer.** Crear `src/components/sections/Nav.astro` (logo, anclas, selector ES/EN, botón CV deshabilitado) y `Footer.astro` ("¿Hablamos?" con GitHub, LinkedIn, correo). El selector conserva la ruta equivalente en el otro idioma.
6. **Hero.** Crear `Hero.astro` con título, rol, frase, botones deshabilitados y el póster SVG isométrico (`src/assets/` o inline), con `role="img"` y `aria-label` traducido.
7. **Proyectos destacados y estante.** Crear `FeaturedProjects.astro` (3 `Window` desde `projects` con `featured`) y `SkillsShelf.astro` (`Spine` agrupados por categoría con `onShelf`, desplazamiento horizontal si no caben).
8. **Ficha y hojas.** Crear `ProfileSheets.astro` (ficha de personaje, experiencia, certificados como `Sheet`).
9. **Ensamblar páginas.** Crear `src/pages/index.astro` y `src/pages/en/index.astro` componiendo las secciones con el idioma correspondiente; compartir la composición en un componente `HomePage.astro`.
10. **Pulido de formato.** Ejecutar `pnpm format` y `pnpm lint`; corregir hallazgos.

## Criterios de aceptación

- [x] `pnpm build` termina sin errores ni warnings de esquema.
- [x] `pnpm lint` y `pnpm format:check` pasan.
- [x] `/` renderiza con `<html lang="es">` y `/en/` con `<html lang="en">`.
- [x] Ambas páginas incluyen `<link rel="alternate" hreflang>` para `es`, `en` y `x-default`.
- [x] El selector ES/EN lleva de `/` a `/en/` y viceversa; el idioma activo se marca con `aria-current`.
- [x] No hay redirección automática por idioma del navegador.
- [x] Ningún componente contiene colores hexadecimales sueltos; todo sale de tokens `@theme`.
- [x] Las tres fuentes se sirven desde el propio dominio (sin peticiones a `fonts.googleapis.com`).
- [x] El Home muestra Nav, Hero, 3 proyectos destacados, estante de skills, ficha, hojas y Footer, en ambos idiomas.
- [x] Los botones "Explorar en 3D" y "Descargar CV" tienen `disabled`/`aria-disabled="true"` y no navegan.
- [x] Editar un valor de `src/data/profile.json` cambia el texto visible tras recargar, sin tocar componentes.
- [x] Todos los textos de datos son `[placeholder]` y no hay contenido inventado que parezca real.
- [x] Todo elemento interactivo muestra contorno de foco con Tab y mide ≥ 44 px de alto.
- [x] A 390 px de ancho no hay scroll horizontal en la página (el estante puede desplazarse dentro de su contenedor).
- [x] El texto pequeño nunca usa `primary` sobre `bg`.
- [x] No hay enlaces a rutas inexistentes: el nav usa anclas (`#proyectos`, `#skills`, `#sobre-mi`).

## Decisiones

- **Sí:** alcance "Bases + Home HTML". El template son 7 pantallas; cabe en un spec solo el home y su base.
- **No:** replicar el HTML/React inline del template. Se reinterpreta en Astro + Tailwind con tokens, manteniendo medidas, escala y componentes.
- **Sí:** fidelidad alta al diseño (tokens, escala tipográfica, espaciados, componentes). Cualquier desvío se anota en el commit.
- **Sí:** i18n completo ahora. Es más barato que reajustar rutas y colecciones después.
- **Sí:** colecciones con Zod y placeholders. El autor reemplaza datos a mano en `src/data/` y `src/content/`.
- **No:** datos hardcodeados en componentes. Provocaría migración posterior.
- **Sí:** Fonts API de Astro (autohospedado, sin petición a Google). Ya presente en Astro 7.
- **No:** `@fontsource`. Dependencia extra innecesaria.
- **Sí:** botones 3D y CV visibles pero deshabilitados, para conservar la composición del diseño y activarlos en specs futuros.
- **Sí:** nav con anclas del propio home, porque las páginas destino no existen aún. Cambiarán a rutas cuando existan.
- **Sí:** póster del hero como SVG estático. Es ilustración, no escena 3D.
- **Sí:** monogramas provisionales en `Spine`, como indica el template.
- **No:** página 404, aviso móvil de 3D, CV ni página de sistema visual. Cada uno en su spec.

## Riesgos

| Riesgo                                                                   | Mitigación                                                                         |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Fonts API de Astro 7 distinta a lo descrito en planning (escrito para 6) | Consultar docs.astro.build en el paso 1; si falla, registrar la desviación.        |
| `image()` exige portada real en cada proyecto                            | Una imagen genérica compartida en `src/assets/` para todos los placeholders.       |
| `primary` sobre `bg` ≈ 4,1:1 no pasa para texto pequeño                  | Usar `primary` solo en títulos grandes y superficies; texto pequeño usa `text`.    |
| Datos de ejemplo parecen reales y se publican                            | Formato `[corchetes]` obligatorio y criterio de aceptación explícito.              |
| Divergencia es/en en los proyectos (un archivo por idioma)               | Mismo `slug` en ambas carpetas; el build falla si falta un idioma de un destacado. |

## Qué **no** está en este spec

- Isla 3D, Three.js, GLBs, pantalla de la laptop y aviso móvil.
- Páginas de lista y detalle de proyectos, Sobre mí y Skills.
- CV en PDF.
- Página 404.
- Hosting, dominio, analíticas.
- Contenido real y logos SVG definitivos.

Cada uno, si se aborda, va en su propio spec.
