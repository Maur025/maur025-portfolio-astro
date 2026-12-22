# SPEC 03 — Página Sobre mí (es/en) y resumen en el Home

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02
> **Date:** 2026-12-21
> **Objective:** Crear la página "Sobre mí" (según `SobreMi.dc.html`) con la ficha, la trayectoria completa y todos los certificados, y dejar en el Home un resumen que enlace a ella.

## Por qué existe este spec

Hoy "Sobre mí" es solo una sección del Home (`ProfileSheets.astro`) y el nav apunta a su ancla. El template trae una página propia (`references/template/portafolio-noche-lo-fi/SobreMi.dc.html`) con más información de la que cabe en el Home.

## Alcance

**Dentro:**

- Página en `/sobre-mi` y `/en/about`, con la composición de `SobreMi.dc.html`: ficha de personaje, titular con dos párrafos y botón de CV, línea de tiempo de experiencia y cuadrícula de certificados y menciones.
- En la página: todas las experiencias, con logros y stack, y todos los certificados.
- En el Home: la sección se mantiene como resumen, con las 2 experiencias más recientes (descripción corta), los 2 certificados más recientes y el enlace "Ver más sobre mí →".
- Ficha compartida con dos variantes: resumen (Home, organización actual) y completa (página, organización del template).
- Campos nuevos en `experience`, `certifications` y `profile`.
- Foto de perfil opcional.
- Nav: "Sobre mí" apunta a la página, con `aria-current="page"`.
- Selector ES/EN y `hreflang` correctos entre `/sobre-mi` y `/en/about`.

**Fuera de alcance (specs futuros):**

- CV en PDF: el botón "Descargar CV (PDF)" se muestra deshabilitado.
- Página `/skills` y enlaces desde los chips de stack.
- Página de detalle por experiencia o por certificado.
- Imágenes de certificados o logos de empresas.
- Fechas estructuradas y cálculo de duración en experiencia.
- Menú móvil, 3D, página 404, Open Graph.
- Contenido real: los datos nuevos se cargan como placeholders.

## Modelo de datos

Solo se añaden campos en `src/content.config.ts`; los existentes no cambian.

```ts
// experience
location: localized.optional(), // city or "remote"
current: z.boolean().default(false),
highlights: z.array(localized).default([]),
stack: z.array(reference("skills")).default([]),

// certifications
kind: z.enum(["certificate", "award"]).default("certificate"),
url: z.url().optional(),

// profile (schema becomes a function to use image())
photo: image().optional(), // path relative to profile.json, e.g. "../assets/photo.jpg"
about: z.object({
  title: localized, // headline of the page
  intro: localized, // who you are and what you build
  goals: localized, // what you are learning and looking for
}),
```

Orden:

- Experiencia: el orden del archivo `experience.json` (la más reciente primero). El Home toma las 2 primeras.
- Certificados: `year` descendente; con el mismo año, orden del archivo. El Home toma los 2 primeros. Menciones y certificados cuentan por igual.

### Qué pasa cuando falta un dato

| Falta                  | Resultado                                               |
| ---------------------- | ------------------------------------------------------- |
| `photo`                | Hueco "[Foto]" en ambas variantes de la ficha           |
| `location`             | Solo el nombre de la empresa, sin separador             |
| `current`              | Punto de la línea de tiempo en `primary` (no resaltado) |
| `highlights`           | Se muestra `summary` en su lugar                        |
| `stack`                | Sin chips                                               |
| `url`                  | Sin enlace "Ver credencial →"                           |
| Toda la experiencia    | Sin sección de experiencia, en Home y página            |
| Todos los certificados | Sin sección de certificados, en Home y página           |

### Diferencias entre Home y página

| Elemento     | Home                     | Página                                                                                      |
| ------------ | ------------------------ | ------------------------------------------------------------------------------------------- |
| Ficha        | Organización actual      | Cabecera "FICHA DE PERSONAJE · N.º 001", foto grande y recuadros Base / Idiomas / Modalidad |
| Stats        | 0–100                    | 0–100                                                                                       |
| Texto        | `about.intro` de `ui.ts` | `profile.about` (titular y dos párrafos)                                                    |
| Experiencia  | 2, con `summary`         | Todas, con `highlights` y `stack`, en línea de tiempo                                       |
| Certificados | 2, sin enlace            | Todos, en tarjetas con tipo, año y enlace                                                   |

Los colores, tipografías, sombras, bordes y barras de stats son los mismos en ambos: cambian el contenido y su organización, no el estilo. Donde el template difiera del Home en estilo, manda el Home.

## Plan de implementación

Cada paso deja el sitio compilando (`pnpm build`).

1. **Esquema y datos.** Actualizar `src/content.config.ts`; añadir a `src/data/*.json` los campos nuevos con placeholders en `[corchetes]`. Ajustar `tests/data/data-files.test.ts` (el esquema de `profile` pasa a ser función y los `stack` de experiencia deben existir en `skills.json`) y `tests/content.config.test.ts`.
2. **Lógica.** Crear `src/lib/about.ts` con `getExperience(limit?)` y `getCertifications(limit?)`, y sus tests en `tests/lib/about.test.ts`.
3. **Rutas localizadas.** En `src/i18n/utils.ts`, mapear `sobre-mi` ↔ `about` en `getPathInLang` junto al segmento de proyectos y añadir `getAboutPath(lang)`. Actualizar `tests/i18n/utils.test.ts`.
4. **Ficha compartida.** Crear `src/components/ui/CharacterSheet.astro` (basada en `Sheet`, variantes `summary` y `full`, foto opcional) y usar `summary` en `ProfileSheets.astro`.
5. **Página: cabecera.** Crear `src/components/AboutPage.astro`, `src/pages/sobre-mi.astro` y `src/pages/en/about.astro`, con `title` y `description` propios, ficha `full`, titular, párrafos y botón de CV deshabilitado.
6. **Página: experiencia.** Crear `src/components/sections/about/ExperienceTimeline.astro`.
7. **Página: certificados.** Crear `src/components/sections/about/Certifications.astro`.
8. **Home y nav.** `ProfileSheets.astro` usa las funciones con límite 2 y añade "Ver más sobre mí →"; `Nav.astro` enlaza a la página y marca la sección actual.
9. **Pulido.** `pnpm format`, `pnpm lint`, `pnpm test` y `pnpm build`; revisar a 390 px.

## Criterios de aceptación

- [x] `pnpm build`, `pnpm test`, `pnpm lint` y `pnpm format:check` pasan.
- [x] Existen `/sobre-mi` y `/en/about`, con `title` y `description` propios en cada idioma.
- [x] El Home muestra como máximo 2 experiencias y 2 certificados; la página los muestra todos.
- [x] Con 3 experiencias y 3 certificados de prueba, el Home omite la tercera experiencia y el certificado más antiguo.
- [x] El enlace "Ver más sobre mí →" del Home lleva a la página en el idioma actual.
- [x] El nav "Sobre mí" lleva a la página desde cualquier ruta y solo allí tiene `aria-current="page"`.
- [x] El selector ES/EN lleva de `/sobre-mi` a `/en/about` y viceversa; `hreflang` coincide.
- [x] Un empleo sin `location`, `highlights` ni `stack` no deja filas, separadores ni contenedores vacíos.
- [x] Solo los empleos con `current: true` tienen el punto resaltado.
- [x] Un certificado sin `url` no muestra enlace.
- [x] Sin `photo` se ve el hueco "[Foto]"; con `photo` se ve la imagen optimizada con `alt`.
- [x] Un `stack` de experiencia con un id inexistente hace fallar los tests.
- [x] El botón "Descargar CV (PDF)" está deshabilitado y no navega.
- [x] A 390 px de ancho no hay scroll horizontal en la página ni en el Home.
- [x] Ningún componente contiene colores hexadecimales; todo sale de tokens `@theme`.
- [x] Los textos de interfaz salen de `ui.ts` en ambos idiomas y los datos nuevos van entre `[corchetes]`.

## Decisiones

- **Sí:** "Sobre mí" vive en el Home y en su página; el Home es un resumen.
- **Sí:** límite de 2 experiencias y 2 certificados en el Home.
- **Sí:** la ficha se repite con distinta organización y el mismo estilo.
- **No:** una ficha idéntica en ambos sitios, ni estilos propios del template en la página.
- **No:** mostrar los stats como x/5. Se mantiene 0–100 en ambos.
- **Sí:** `highlights` y `stack` opcionales en experiencia. **No:** un párrafo largo adicional.
- **No:** fechas estructuradas. `period` sigue siendo texto libre y `current` marca el empleo actual.
- **Sí:** `kind` y `url` opcional en certificados.
- **Sí:** titular y párrafos en `profile.json`, junto al resto de datos personales. **No:** `ui.ts` ni Markdown.
- **Sí:** foto opcional, para no bloquear la implementación.
- **Sí:** `/en/about` como ruta en inglés.

## Riesgos

| Riesgo                                                                 | Mitigación                                                                       |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `image()` no resuelve rutas en una colección con `file()`              | Consultar docs.astro.build en el paso 1 y probar con una imagen antes de seguir. |
| Generalizar `getPathInLang` rompe las rutas de proyectos               | Mantener los tests de proyectos y añadir los de `sobre-mi` en ambos sentidos.    |
| Añadir experiencias fuera de orden muestra las que no tocan en el Home | El orden del archivo es la regla; queda escrita en este spec.                    |
