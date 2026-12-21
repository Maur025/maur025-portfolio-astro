# SPEC 02 — Páginas de proyectos: listado y detalle (es/en)

> **Status:** Implementado
> **Depends on:** SPEC 01
> **Date:** 2026-12-21
> **Objective:** Crear el listado de proyectos y la página de detalle (según `Proyecto.dc.html`), con casi todos los datos opcionales y una plantilla para que el autor agregue proyectos por su cuenta.

## Por qué existe este spec

El Home (SPEC 01) muestra tres tarjetas que no llevan a ningún sitio. El template trae el diseño del detalle (`references/template/portafolio-noche-lo-fi/Proyecto.dc.html`), pero no el del listado: este se compone reutilizando la tarjeta del Home.

## Alcance

**Dentro:**

- Listado en `/proyectos` y `/en/projects`: encabezado y cuadrícula de tarjetas, sin filtros.
- Detalle en `/proyectos/[slug]` y `/en/projects/[slug]`, fiel a `Proyecto.dc.html`: migas, cabecera con botones, captura, lateral con datos e índice, contenido, decisiones, arquitectura, resultado y navegación anterior/siguiente.
- Campo `category` obligatorio en los proyectos; sustituye a `caseStudy`.
- Todos los demás campos opcionales: la vista oculta lo que no exista.
- Plantilla `src/content/projects/_plantilla.md` para crear proyectos nuevos.
- Componente `ProjectCard` compartido entre el Home y el listado.
- Enlaces: nav, tarjetas del Home y "Ver todos los proyectos →".
- Selector ES/EN y `hreflang` correctos entre `/proyectos` y `/en/projects`.
- El build falla si un proyecto no existe en los dos idiomas.

**Fuera de alcance (specs futuros):**

- Filtros, búsqueda, paginación u orden elegido por el visitante.
- Páginas `/sobre-mi` y `/skills`, y los enlaces "Usado en".
- Galería de varias capturas y vídeo.
- MDX o componentes dentro del contenido.
- CV, isla 3D, página 404 y datos estructurados / Open Graph.
- Contenido real de los proyectos.
- Menú móvil (`HomeMovil.dc.html`).

## Modelo de datos

Cambios en la colección `projects` de `src/content.config.ts`:

```ts
export const projectCategories = [
  "work",
  "personal",
  "case-study",
  "course",
] as const;

const projects = defineCollection({
  loader: glob({
    pattern: ["**/*.md", "!**/_*.md"],
    base: "./src/content/projects",
  }),
  schema: ({ image }) =>
    z.object({
      // Required
      title: z.string().min(1),
      summary: z.string().min(1).max(160),
      category: z.enum(projectCategories),

      // Optional
      stack: z.array(reference("skills")).default([]),
      cover: image().optional(),
      repo: z.url().optional(),
      demo: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number().optional(),
      year: z.number().int().optional(),
      role: z.string().optional(),
      duration: z.string().optional(),
      team: z.string().optional(),
      decisions: z
        .array(
          z.object({ title: z.string(), description: z.string().optional() }),
        )
        .default([]),
      architecture: z
        .object({
          nodes: z
            .array(
              z.object({
                name: z.string(),
                tech: z.string().optional(),
                highlight: z.boolean().default(false),
              }),
            )
            .min(1),
          caption: z.string().optional(),
        })
        .optional(),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),
      learnings: z.string().optional(),
    }),
});
```

Convenciones:

- Archivos planos: `src/content/projects/<es|en>/<slug>.md`. El slug es el nombre del archivo y es el mismo en ambos idiomas.
- Los textos del frontmatter van en el idioma de su carpeta (no usan `{ es, en }`).
- El cuerpo Markdown contiene el texto largo ("El problema" y cualquier otra sección libre, cada una con `##`).
- Los archivos que empiezan por `_` no se publican ni se validan.
- Orden del listado: `order` ascendente; los que no lo tengan van después, por `title`.
- Etiquetas de categoría en `src/i18n/ui.ts`:

| Valor        | es              | en         |
| ------------ | --------------- | ---------- |
| `work`       | Trabajo         | Work       |
| `personal`   | Personal        | Personal   |
| `case-study` | Caso de estudio | Case study |
| `course`     | Curso           | Course     |

### Qué pasa cuando falta un dato opcional

| Falta                                   | Tarjeta                       | Detalle                                        |
| --------------------------------------- | ----------------------------- | ---------------------------------------------- |
| `cover`                                 | Bloque "Captura del proyecto" | El mismo bloque, en 21:9                       |
| `stack`                                 | Sin chips                     | Sin fila "Stack"                               |
| `year`                                  | —                             | La etiqueta superior muestra solo la categoría |
| `demo` / `repo`                         | —                             | Sin ese botón                                  |
| `role` / `duration` / `team`            | —                             | Sin esa fila                                   |
| Cuerpo Markdown                         | —                             | Sin bloque de texto                            |
| `decisions`                             | —                             | Sin sección "Decisiones"                       |
| `decisions[].description`               | —                             | Solo número y título                           |
| `architecture`                          | —                             | Sin sección "Arquitectura"                     |
| `metrics` y `learnings` (ambos)         | —                             | Sin sección "Resultado y aprendizajes"         |
| Todos los datos del lateral y secciones | —                             | Sin lateral                                    |

El índice "En esta página" lista solo los `##` del cuerpo y las secciones que se muestran; con menos de dos entradas no aparece.

## Plan de implementación

Cada paso deja el sitio compilando (`pnpm build`).

1. **Esquema y contenido.** Actualizar `src/content.config.ts` y adaptar los 6 archivos de ejemplo: `proyecto-1` completo (`case-study`), `proyecto-2` intermedio (`work`), `proyecto-3` solo con los obligatorios y `featured`. Ajustar `FeaturedProjects.astro` (categoría, portada y stack opcionales) y `tests/content.config.test.ts`.
2. **Lógica de proyectos.** En `src/lib/projects.ts`, añadir `getProjects(lang)` (ordenado, falla si falta una traducción) y `getAdjacentProjects`; `getFeaturedProjects` se apoya en ellas. Actualizar `tests/lib/projects.test.ts`.
3. **Rutas localizadas.** En `src/i18n/`, mapear `proyectos` ↔ `projects` en `getPathInLang` y añadir un helper para construir las rutas de listado y detalle. Actualizar `tests/i18n/utils.test.ts`.
4. **Tarjeta compartida.** Crear `src/components/ui/ProjectCard.astro` (basada en `Window`, con bloque de relleno) y usarla en el Home.
5. **Listado.** Crear `src/components/ProjectsPage.astro`, `src/pages/proyectos/index.astro` y `src/pages/en/projects/index.astro`, con `title` y `description` propios.
6. **Detalle: cabecera y lateral.** Crear `src/components/ProjectDetailPage.astro` y las rutas `[slug].astro` en ambos idiomas: migas, etiqueta, título, resumen, botones, captura, lateral y cuerpo Markdown.
7. **Detalle: secciones y navegación.** Crear en `src/components/sections/project/` los componentes de decisiones, arquitectura, resultado y anterior/siguiente, y completar el índice.
8. **Enlaces.** Nav: "Proyectos" va al listado, con `aria-current="page"` y el subrayado del template en listado y detalle; "Sobre mí" y "Skills" apuntan a las anclas del Home desde cualquier página (`/#sobre-mi`, `/en/#skills`). Home: tarjetas enlazadas y "Ver todos los proyectos →".
9. **Plantilla.** Crear `src/content/projects/_plantilla.md` con todos los campos comentados, indicando cuáles son obligatorios y cómo duplicarlo en `es/` y `en/`.
10. **Pulido.** `pnpm format`, `pnpm lint`, `pnpm test` y `pnpm build`.

## Criterios de aceptación

- [x] `pnpm build`, `pnpm test`, `pnpm lint` y `pnpm format:check` pasan.
- [x] Existen `/proyectos`, `/en/projects` y un detalle por proyecto y por idioma.
- [x] El listado muestra todos los proyectos del idioma, destacados o no, en el orden definido.
- [x] Sin proyectos, el listado muestra un mensaje de lista vacía y el build no falla.
- [x] Un proyecto con solo `title`, `summary` y `category` compila, y su detalle no muestra secciones, filas, botones ni etiquetas vacías.
- [x] Un proyecto sin `cover` muestra el bloque de relleno en tarjeta y detalle.
- [x] Omitir `title`, `summary` o `category`, o usar una categoría desconocida, hace fallar el build.
- [x] Un proyecto presente solo en un idioma hace fallar el build con un mensaje que nombra el slug.
- [x] `_plantilla.md` no genera página ni aparece en el listado.
- [x] Copiar la plantilla a `es/` y `en/` y rellenarla publica el proyecto sin tocar componentes.
- [x] El selector ES/EN lleva de `/proyectos/proyecto-1` a `/en/projects/proyecto-1` y viceversa; `hreflang` coincide.
- [x] El índice solo enlaza a secciones que existen en la página.
- [x] Con un solo proyecto no hay anterior/siguiente; con dos, solo "siguiente"; con más, ambos, en ciclo.
- [x] Toda la tarjeta es clicable, con un único enlace y foco visible.
- [x] No hay enlaces a rutas inexistentes.
- [x] A 390 px de ancho no hay scroll horizontal en listado ni detalle.
- [x] Ningún componente contiene colores hexadecimales; todo sale de tokens `@theme`.
- [x] Los textos de interfaz salen de `ui.ts` en ambos idiomas y los datos de ejemplo van entre `[corchetes]`.

## Decisiones

- **Sí:** listado y detalle en el mismo spec, para que ninguna tarjeta quede sin destino.
- **Sí:** el listado reutiliza la tarjeta del Home. No hay diseño propio en el template.
- **No:** filtros. Con pocos proyectos no aportan y exigirían JavaScript en el cliente.
- **Sí:** `category` (Trabajo, Personal, Caso de estudio, Curso) sustituye a `caseStudy`. Mantener ambos permitiría datos contradictorios.
- **Sí:** una sola plantilla de detalle para todas las categorías; las secciones dependen de los datos, no de la categoría.
- **Sí:** datos estructurados en el frontmatter y texto largo en el cuerpo Markdown.
- **Sí:** `learnings` va en el frontmatter para que quede junto a las métricas, después de decisiones y arquitectura, como en el template. El cuerpo se renderiza entero antes de "Decisiones".
- **No:** MDX. Añade una dependencia y complica agregar proyectos.
- **Sí:** slug tomado del nombre del archivo, sin campo aparte que pueda duplicarse.
- **Sí:** diagrama lineal de cajas, como el template.
- **No:** diagramas con ramas o imágenes de arquitectura.
- **Sí:** traducción obligatoria, para que el selector de idioma nunca lleve a una página inexistente.

## Riesgos

| Riesgo                                                          | Mitigación                                                                 |
| --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| El patrón de exclusión del loader `glob` no ignora la plantilla | Criterio de aceptación explícito; consultar docs.astro.build en el paso 1. |
| Muchos nodos de arquitectura desbordan en móvil                 | La cadena hace salto de línea (`flex-wrap`); verificar a 390 px.           |
| El cambio de segmento (`proyectos`/`projects`) rompe `hreflang` | Tests de `getPathInLang` en ambos sentidos.                                |

## Qué **no** está en este spec

- Filtros, búsqueda y paginación.
- Páginas Sobre mí y Skills.
- Galería de capturas, vídeo y MDX.
- CV, 3D, 404, Open Graph y menú móvil.
- Contenido real.

Cada uno, si se aborda, va en su propio spec.
