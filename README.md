# Portafolio · maur025

Portafolio personal con estética nocturna lo-fi: una habitación 3D interactiva sobre una web HTML completa y accesible.

## 🎯 Objetivo

Presentar mi perfil, proyectos y habilidades a reclutadores y clientes (empleo local y remoto) con una web rápida, bilingüe y bien posicionada, y con un toque diferenciador: una habitación 3D por la que se navega para explorar el contenido.

## 📝 Descripción

- **Una sola página de home.** El HTML (hero, proyectos destacados, skills, sobre mí y CV) se renderiza siempre: es lo que leen Google, los lectores de pantalla y los móviles.
- **Isla 3D como mejora progresiva** (escritorio): se monta encima del HTML. "Ver versión simple" la desmonta. Si WebGL falla, el contenido sigue ahí.
- **Español + inglés** desde el inicio (español sin prefijo, inglés bajo `/en/`).
- **Sin CMS:** el contenido vive en Content Collections con esquemas Zod; Git es el CMS.
- **Sin modo claro** en la v1: la web es nocturna como la habitación.

### Secciones

| Ruta (es / en)                              | Contenido                              |
| :------------------------------------------ | :------------------------------------- |
| `/` · `/en/`                                | Home (HTML + isla 3D)                  |
| `/proyectos` · `/en/projects`               | Lista de proyectos                     |
| `/proyectos/[slug]` · `/en/projects/[slug]` | Caso de estudio o detalle              |
| `/sobre-mi` · `/en/about`                   | Ficha, foto, experiencia, certificados |
| `/skills` · `/en/skills`                    | Tecnologías por categoría (el estante) |
| `/cv-es.pdf` · `/cv-en.pdf`                 | CV generado                            |
| `404`                                       | Con la estética de la habitación       |

### Paleta

| Token         | Hex       | Uso                                       |
| :------------ | :-------- | :---------------------------------------- |
| `bg`          | `#1A1430` | Fondo, sombras                            |
| `surface`     | `#2A2150` | Paneles, paredes                          |
| `primary`     | `#7C5CFF` | Morado principal, libros                  |
| `warm`        | `#FFB547` | Lámpara, acentos, etiquetas de sección    |
| `interactive` | `#3DD9C5` | Todo lo clicable (botones, enlaces, foco) |
| `text`        | `#EDE9FE` | Texto principal                           |
| `text-muted`  | `#B3A9DB` | Texto secundario                          |

> `primary` sobre `bg` ≈ 4,1:1: solo para títulos grandes y UI, no para texto pequeño.

Tipografías: **Space Grotesk** (títulos), **Inter** (lectura) y **JetBrains Mono** (etiquetas y chips).

## 🛠️ Tecnologías

- [Astro](https://astro.build): framework, salida estática, i18n y Content Collections.
- [Tailwind CSS](https://tailwindcss.com) v4 (vía `@tailwindcss/vite`): estilos de casi todo el proyecto.
- TypeScript (config `strict` de Astro).
- Zod: esquemas del contenido.
- Three.js (planeado, hito M2+): escena 3D.
- Cloudflare: hosting estático y analíticas (planeado).

## 🎨 Convenciones de estilo

- **Tailwind primero.** Los colores y la tipografía se definen como tokens en `@theme` dentro de `src/styles/global.css` y se usan como utilidades (`bg-bg`, `text-interactive`, etc.).
- **CSS puro solo en casos excepcionales** (animaciones complejas, selectores que Tailwind no cubre bien). Debe ir acotado al componente (`<style>` de Astro) y justificado con un comentario.
- Nada de colores hexadecimales sueltos en componentes: siempre tokens.
- Código y comentarios en inglés; contenido en español/inglés.

## 🧱 Estructura del proyecto

Estructura clásica de Astro con pocos retoques:

```text
/
├── public/                 # Estáticos servidos tal cual (favicon, GLBs, PDFs)
├── references/             # Material de planificación y diseño (solo consulta)
│   ├── planning/           #   Decisiones web/3D y prompts de modelos
│   └── template/           #   Diseño visual de referencia
├── src/
│   ├── assets/             # Imágenes y SVG procesados por Astro
│   ├── components/         # Componentes reutilizables
│   │   ├── ui/             #   Piezas genéricas (Window, Sheet, Spine, botones)
│   │   └── sections/       #   Secciones del home y de las páginas
│   ├── content/            # Content Collections (projects/es, projects/en, ...)
│   ├── data/               # Datos en JSON (skills, experiencia, ...)
│   ├── i18n/               # Diccionarios y utilidades de traducción
│   ├── layouts/            # Layouts base (hreflang, meta, fuentes)
│   ├── pages/              # Rutas (es en la raíz, en bajo `en/`)
│   ├── styles/             # global.css (Tailwind + tokens `@theme`)
│   └── content.config.ts   # Esquemas de las colecciones
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

> Las carpetas se crean a medida que se necesitan; no se añade estructura vacía.

> `references/` se excluye de TypeScript/`astro check` y del vigilante de archivos de desarrollo. No forma parte del build.

## 🧞 Comandos

All commands are run from the root of the project, from a terminal:

| Command                | Action                                           |
| :--------------------- | :----------------------------------------------- |
| `pnpm install`         | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm cv`              | Generates the CV PDFs (needs Google Chrome)      |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

## 🗺️ Hitos

1. **M0 · Bases:** proyecto, tokens, i18n, esquemas de colecciones, layout base, datos de ejemplo.
2. **M1 · Versión simple publicada:** home HTML, proyectos, sobre mí, skills, CV en PDF, deploy y dominio.
3. **M2 · Escena estática:** GLBs, cámara fija, póster, detección de clics.
4. **M3 · Interacción:** point-and-click, paneles CSS3D, animaciones, sincronización con la URL.
5. **M4 · Pulido:** lightmaps, niveles de calidad, rendimiento y accesibilidad.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
