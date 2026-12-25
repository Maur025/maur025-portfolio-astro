# SPEC 09 — SEO técnico y página 404

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02, SPEC 03, SPEC 04
> **Date:** 2026-12-24
> **Objective:** Hacer que buscadores y redes sociales identifiquen, indexen y muestren bien cada página del sitio, incluida una página 404 propia.

## Por qué existe este spec

El sitio está publicado, pero los specs anteriores dejaron fuera Open Graph, los datos estructurados y la 404. La revisión del 2026-12-24 encontró:

- No hay `site`, canonical, sitemap, Open Graph ni datos estructurados.
- Los `hreflang` usan rutas relativas y Google exige URLs absolutas.
- `https://maur025.dev`, `https://www.maur025.dev` y `http://maur025.dev` responden 200 con el mismo contenido.
- `proyecto-4` a `proyecto-7` tienen dos `<h1>` en inglés.
- `/proyectos/proyecto-1/` no describe el proyecto.
- `wrangler.jsonc` espera un `404.html` que no existe.

## Alcance

**Dentro** (todas las páginas, en es y en):

- Canonical y `hreflang` absolutos sobre `https://maur025.dev`.
- Sitemap y `robots.txt` propio.
- Open Graph y Twitter Card, con imagen por página.
- Datos estructurados (JSON-LD) de persona, sitio, perfil y migas de pan.
- Títulos y descripciones nuevos para Home, proyectos, sobre mí y habilidades.
- URLs descriptivas en los 7 proyectos, con redirección 301 desde las antiguas.
- Un solo `<h1>` por página.
- Página 404 en español y en inglés.
- Dos ajustes manuales en Cloudflare: `www` y HTTPS.

**Fuera de alcance (para futuros specs):**

- Optimización para asistentes de IA: versión Markdown de las páginas, `llms.txt` y cambios en los bots bloqueados.
- Google Search Console y analíticas.
- Auditoría de rendimiento con Lighthouse.
- Cambios en los textos visibles de las páginas existentes.
- Imágenes Open Graph generadas por página.
- CV en PDF y escena 3D.

## Modelo de datos

No cambian los esquemas de las colecciones.

### `BaseLayout.astro`

```ts
interface Props {
  title?: string;
  description?: string;
  image?: ImageMetadata; // sin valor: imagen general
  jsonLd?: object[]; // un <script type="application/ld+json"> por elemento
  noindex?: boolean; // por defecto false
}
```

### URLs de los proyectos

Se renombra el `.md` en `es/` y en `en/`. Las carpetas de imágenes no cambian.

| Antes        | Después          |
| ------------ | ---------------- |
| `proyecto-1` | `inbus-app`      |
| `proyecto-2` | `bap`            |
| `proyecto-3` | `epic-travel`    |
| `proyecto-4` | `ise-ltda`       |
| `proyecto-5` | `ribercart`      |
| `proyecto-6` | `vision-moderna` |
| `proyecto-7` | `simpli-7`       |

`public/_redirects` lleva una regla 301 por idioma y por forma de la URL (con y sin barra final), 28 en total. El destino siempre termina en barra:

```text
/proyectos/proyecto-1 /proyectos/inbus-app/ 301
/proyectos/proyecto-1/ /proyectos/inbus-app/ 301
```

### Títulos y descripciones

En `src/i18n/ui.ts`:

| Clave                           | es                                                                                                                                        | en                                                                                                                           |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `site.title`                    | Mauro Moya · Desarrollador Backend Java y Spring Boot                                                                                     | Mauro Moya · Java & Spring Boot Backend Developer                                                                            |
| `site.description`              | Portafolio de Mauro Moya, desarrollador backend con Java y Spring Boot en La Paz, Bolivia. Proyectos, experiencia y habilidades.          | Portfolio of Mauro Moya, a Java and Spring Boot backend developer in La Paz, Bolivia. Projects, experience and skills.       |
| `projects.list.metaTitle`       | Proyectos web y móviles · Mauro Moya                                                                                                      | Web and mobile projects · Mauro Moya                                                                                         |
| `projects.list.metaDescription` | Proyectos de Mauro Moya, desarrollador de software en La Paz, Bolivia: ERP, facturación, gestión de clínicas, sitios web y una app móvil. | Projects by Mauro Moya, a software developer in La Paz, Bolivia: ERP, billing, clinic management, websites and a mobile app. |
| `about.page.metaTitle`          | Sobre mí · Mauro Moya, desarrollador backend                                                                                              | About me · Mauro Moya, backend developer                                                                                     |
| `about.page.description`        | Perfil, experiencia y certificados de Mauro Moya, desarrollador backend con Java y Spring Boot en La Paz, Bolivia.                        | Profile, experience and certificates of Mauro Moya, a Java and Spring Boot backend developer in La Paz, Bolivia.             |
| `skills.page.metaTitle`         | Habilidades: Java, Spring Boot y más · Mauro Moya                                                                                         | Skills: Java, Spring Boot and more · Mauro Moya                                                                              |
| `skills.page.description`       | Lenguajes, frameworks, herramientas, testing y bases de datos que usa Mauro Moya, desarrollador backend con Java y Spring Boot.           | Languages, frameworks, tools, testing and databases used by Mauro Moya, a Java and Spring Boot backend developer.            |

El detalle de proyecto no cambia: `<título> · Mauro Moya` y su `summary`.

### Textos de la 404

| Clave                | es                                                    | en                                                        |
| -------------------- | ----------------------------------------------------- | --------------------------------------------------------- |
| `notFound.metaTitle` | Página no encontrada · Mauro Moya                     | Page not found · Mauro Moya                               |
| `notFound.title`     | Página no encontrada                                  | Page not found                                            |
| `notFound.text`      | La página que buscas no existe o cambió de dirección. | The page you are looking for does not exist or has moved. |
| `notFound.home`      | Volver al inicio                                      | Back to home                                              |

El enlace a los proyectos reutiliza `projects.viewAll`.

### Imagen al compartir

| Página                                   | Imagen                                 |
| ---------------------------------------- | -------------------------------------- |
| Home, listado, sobre mí, habilidades     | General                                |
| Proyecto con `cover` de 1200 × 630 o más | Portada recortada a 1200 × 630, en JPG |
| Proyecto sin `cover` o con una menor     | General, aunque tenga `gallery`        |

La general es `src/assets/images/og/default.png`, de 1200 × 630: logotipo y «Mauro Moya» centrados sobre el fondo oscuro del sitio. No lleva texto traducible, así que sirve para los dos idiomas.

### Datos estructurados

Todo sale de `profile.json`, `skills.json` y los proyectos. El correo no se incluye.

| Página              | JSON-LD                                                   |
| ------------------- | --------------------------------------------------------- |
| Home                | `WebSite` y `Person`                                      |
| Sobre mí            | `ProfilePage`, con `Person` como `mainEntity`             |
| Detalle de proyecto | `BreadcrumbList`: inicio, proyectos y título del proyecto |
| Resto               | Ninguno                                                   |

`Person` lleva `@id` (`https://maur025.dev/#person`), `name`, `alternateName` («Mauro Moya» y `username`), `jobTitle` (primera parte de `role`), `url`, `image` si hay `photo`, `homeLocation`, `sameAs` (GitHub y LinkedIn) y `knowsAbout` (habilidades con `onShelf`).

### Comportamiento de la 404

| Situación                         | Resultado                                                 |
| --------------------------------- | --------------------------------------------------------- |
| Ruta inexistente fuera de `/en/`  | `404.html` en español, con estado 404                     |
| Ruta inexistente dentro de `/en/` | `en/404.html` en inglés, con estado 404                   |
| Cambiar de idioma desde la 404    | Lleva al Home del otro idioma                             |
| Buscadores                        | `noindex`, sin canonical ni `hreflang`, fuera del sitemap |

## Plan de implementación

Cada paso deja el sitio compilando.

1. **Dominio y enlaces absolutos.** Añadir `site: "https://maur025.dev"` a `astro.config.mjs`. En `BaseLayout.astro`, añadir el canonical (sin parámetros como `?skill=`) y hacer absolutos los `hreflang`.
2. **Un solo `<h1>`.** Cambiar `# The problem` por `## The problem` en los cuatro proyectos. Añadir a `tests/data/` un caso que falle si el cuerpo de un proyecto tiene un título de nivel 1.
3. **URLs descriptivas.** Renombrar los 14 archivos con `git mv` y crear `public/_redirects`.
4. **Títulos y descripciones.** Actualizar `ui.ts` con la tabla.
5. **Imagen general.** Componerla en una página HTML temporal con `logotipo.svg` y los tokens del sitio, capturarla con Playwright a 1200 × 630 y guardar solo el PNG.
6. **Open Graph.** Añadir `image` a `BaseLayout.astro` y las etiquetas `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:locale` (`es_BO` o `en_US`), `og:locale:alternate`, `og:image` con ancho y alto, y `twitter:card` (`summary_large_image`). Pasar `cover` desde `ProjectDetailPage.astro`.
7. **Datos estructurados.** Crear `src/lib/seo.ts` con funciones puras que construyen cada objeto, y `tests/lib/seo.test.ts`. Añadir `jsonLd` a `BaseLayout.astro`, escapando `<`, y usarlo en Home, sobre mí y detalle.
8. **Página 404.** Crear `NotFoundPage.astro`, `src/pages/404.astro` y `src/pages/en/404.astro`. Texto y botones a la izquierda y `HeroPoster.astro` a la derecha, con la misma disposición que `Hero.astro`. `getPathInLang` devuelve el Home del otro idioma para la ruta 404.
9. **404 en inglés.** Astro solo genera `404.html` en la raíz; la inglesa sale como `en/404/index.html`. Un hook `astro:build:done` en `astro.config.mjs` la mueve a `en/404.html`.
10. **Sitemap y robots.** Añadir `@astrojs/sitemap`, excluir las dos 404 y crear `public/robots.txt`, que permite todo y enlaza `https://maur025.dev/sitemap-index.xml`.
11. **Documentación.** Actualizar `AGENTS.md` (la 404 ya existe, `src/lib/seo.ts`, `_redirects` al renombrar un proyecto), `PRODUCT.md` (dominio y 404) y `_plantilla.md` (el nombre del archivo debe describir el proyecto y `cover` es la imagen al compartir).
12. **Cloudflare (manual, lo hace Mauro).** Crear una regla de redirección 301 de `www.maur025.dev/*` a `https://maur025.dev/*` que conserve la ruta, y activar «Always Use HTTPS».

## Criterios de aceptación

**En local:**

- [x] `pnpm lint`, `pnpm check`, `pnpm test` y `pnpm build` pasan.
- [x] Cada página de `dist/`, salvo las 404, tiene un canonical absoluto a su propia URL, con barra final.
- [x] Los `hreflang` (`es`, `en` y `x-default`) son absolutos y apuntan a páginas que existen en `dist/`.
- [x] Cada página de `dist/` tiene exactamente un `<h1>`.
- [x] Ningún título ni descripción se repite entre páginas del mismo idioma.
- [x] Los títulos y descripciones coinciden con la tabla.
- [x] El sitemap contiene las 22 páginas y ninguna 404.
- [x] Todas las páginas, salvo las 404, tienen `og:image` absoluta de 1200 × 630, y el archivo existe en `dist/`.
- [x] Un proyecto de prueba sin `cover` usa la imagen general. El proyecto de prueba no se guarda.
- [x] El JSON-LD es JSON válido, coincide con los datos y no contiene el correo.
- [x] No queda ningún enlace interno a `/proyecto-N` en `dist/`.
- [x] Existen `dist/404.html` y `dist/en/404.html`, cada una en su idioma y con `noindex`.
- [x] La 404 no tiene scroll horizontal a 360, 390, 768 y 1280 px, y sus botones miden al menos 44 px de alto.
- [x] Los textos visibles de las páginas existentes no cambian.

**Después de desplegar:**

- [x] `/noexiste` y `/en/noexiste` devuelven 404 con la página de su idioma.
- [x] Las 28 URLs antiguas devuelven 301 a la nueva.
- [x] `robots.txt` incluye la línea `Sitemap:` y el sitemap responde 200.
- [x] `https://www.maur025.dev/proyectos/` devuelve 301 a `https://maur025.dev/proyectos/`.
- [x] `http://maur025.dev/` devuelve 301 o 308 a `https://maur025.dev/`.
- [x] La prueba de resultados enriquecidos de Google no da errores en sobre mí ni en un proyecto.

## Cambios tras la revisión en producción (2026-12-24)

- El título del detalle de proyecto usa el campo opcional `metaTitle` (`<metaTitle> · Mauro Moya`); sin él, `title`. Sustituye a la regla anterior.
- La imagen al compartir ya no exige una portada de 1200 × 630: se recorta a la misma proporción sin ampliar, desde 600 × 315.
- La prueba de resultados enriquecidos de Google sigue pendiente.

## Decisiones

- **Sí:** `https://maur025.dev` como única dirección. **No:** `www`.
- **Sí:** URLs descriptivas con 301, ahora que el sitio es reciente. **No:** renombrar sin redirigir, que rompe enlaces compartidos.
- **Sí:** el mismo slug en los dos idiomas, porque `src/lib/projects.ts` empareja las traducciones por nombre.
- **Sí:** optimizar para el nombre, el rol backend y Bolivia. El título del Home lleva rol y stack; la ubicación va en la descripción.
- **Sí:** portada como imagen del proyecto y logotipo con nombre como respaldo. **No:** imágenes generadas por página, que añaden dependencias.
- **Sí:** JPG y PNG para compartir. **No:** WebP, que no todas las plataformas muestran.
- **Sí:** `@astrojs/sitemap` sin alternativas de idioma. Su opción `i18n` no conoce los segmentos traducidos, y los `hreflang` del HTML ya cumplen esa función.
- **Sí:** 404 sencilla que reutiliza la ilustración del Home.
- **Sí:** una 404 por idioma, porque Cloudflare sirve el `404.html` más cercano. **No:** una sola con los dos idiomas.
- **No:** cambiar los bots de IA bloqueados por Cloudflare. No afecta a la búsqueda normal y se tratará en el spec de asistentes de IA.
- **No:** resolver `www` en `_redirects`, que no admite reglas por dominio.

## Riesgos

| Riesgo                                                                            | Mitigación                                                                                   |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Los buscadores tardan semanas en reflejar los cambios                             | Los criterios verifican el sitio, no la posición en Google.                                  |
| Una regla de Cloudflare mal escrita crea un bucle de redirecciones                | Comprobar con `curl` las tres direcciones justo después de activarla.                        |
| El hook de la 404 falla si Astro cambia su salida                                 | El hook detiene el build si no encuentra el archivo.                                         |
| Cloudflare antepone sus reglas a `robots.txt` y quedan dos grupos `User-agent: *` | Los dos permiten todo, así que no se contradicen. Se revisa el archivo final tras desplegar. |
| Un proyecto se renombra en el futuro sin redirección                              | Queda documentado en `AGENTS.md`.                                                            |

## Qué **no** está en este spec

- Optimización para asistentes de IA, incluida la versión Markdown del contenido. Es el siguiente spec previsto.
- Search Console, analíticas y auditoría de rendimiento.
- Cambios en los textos visibles de las páginas existentes.
- CV en PDF y escena 3D.

Cada uno, si se aborda, va en su propio spec.
