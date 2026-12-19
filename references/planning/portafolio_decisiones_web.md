# Portafolio: decisiones de la página web

> Resumen para retomar la implementación. Estado: **diseño visual aprobado como base** (puede tener ajustes de detalle, no de fondo); siguiente paso: **pasar el diseño a código** con datos de ejemplo.
> Documentos complementarios: `portafolio_decisiones_3d.md` (escena 3D) y `prompt_blender_habitacion.md` (modelos).
> Diseño de referencia: lienzo **"Portafolio · Noche lo-fi"** (7 pantallas).

---

## 1. Decisiones de base

| Tema | Decisión |
|---|---|
| Idiomas | **Español + inglés** desde el primer commit (empleo local y remoto) |
| Identidad | **Nombre real + foto** (a diferencia del GitHub, que sigue siendo anónimo) |
| Proyectos | Hay **3 a 5** presentables: 2–3 como **caso de estudio**, el resto como tarjeta |
| Tiempos | **Sin fecha**, a mi ritmo, pero avanzando por **hitos publicables** (ver §9) |
| Datos | **Placeholders** por ahora; la data real se carga después. Orden: diseño → apariencia → funcionalidad |

---

## 2. Idea central: el home en HTML *es* la versión simple

- Hay **una sola página** de home. El HTML (hero con el póster, proyectos destacados, skills, sobre mí y CV) se renderiza **siempre**: es lo que leen Google, los lectores de pantalla y los móviles.
- En escritorio, la **isla 3D se monta encima** como mejora progresiva. "Ver versión simple" la desmonta y deja el HTML que ya estaba debajo.
- Ventajas: no se duplica contenido, el SEO del home queda resuelto y, si WebGL falla, el usuario igual ve todo.
- El **estado de la cámara se sincroniza con la URL** (`/#proyectos`, `/#skills`...): el botón "atrás" del navegador te saca del zoom, se pueden compartir enlaces a una vista y la tecla **Esc** vuelve a la habitación.

---

## 3. Mapa del sitio

| Ruta (es / en) | Contenido |
|---|---|
| `/` · `/en/` | Home (HTML + isla 3D) |
| `/proyectos` · `/en/projects` | Lista de proyectos |
| `/proyectos/[slug]` · `/en/projects/[slug]` | Caso de estudio o detalle |
| `/sobre-mi` · `/en/about` | Ficha, foto, experiencia, certificados |
| `/skills` · `/en/skills` | El estante: tecnologías por categoría |
| `/cv-es.pdf` · `/cv-en.pdf` | CV generado |
| `404` | Con la estética de la habitación (lámpara apagada) |

- **Contacto:** sin página propia; va en el footer y en "Sobre mí" (correo, GitHub, LinkedIn).
- **Blog:** fuera de la v1 (agregarlo después es solo una colección más).

### i18n
- Español por defecto **sin prefijo**; inglés bajo `/en/`.
- `hreflang` alternos en el layout.
- **Sin redirección automática** por idioma del navegador (perjudica a los crawlers): solo un aviso discreto "This site is also available in English".

```js
// astro.config.mjs
i18n: {
  locales: ['es', 'en'],
  defaultLocale: 'es',
  routing: { prefixDefaultLocale: false },
},
```

---

## 4. Datos: Content Collections, sin CMS

- **Content Collections con esquemas Zod** (Astro 6: Content Layer API, Zod 4, Node 22+). Git es el CMS.
- **JSON Resume** solo como **salida** opcional (`/resume.json`), no como fuente.
- i18n del contenido:
  - **Texto largo** (casos de estudio): un archivo por idioma → `projects/es/mi-app.md`, `projects/en/mi-app.md`.
  - **Texto corto** (skills, experiencia): JSON con campos `{ es, en }`.
- Colecciones: `projects`, `skills`, `experience`, `certifications`, `profile`.
- `projects.stack` usa `reference('skills')`: la laptop, las tarjetas y los libros comparten los mismos logos y datos.

```ts
// src/content.config.ts
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const t = z.object({ es: z.string(), en: z.string() });

const skills = defineCollection({
  loader: file('src/data/skills.json'),
  schema: z.object({
    name: z.string(),
    logo: z.string(),                    // id del SVG: lomo del libro Y web
    category: z.enum(['language', 'framework', 'tool', 'infra']),
    onShelf: z.boolean().default(false), // ¿tiene libro en el estante 3D?
    summary: t,
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string().max(160),        // también meta description
    stack: z.array(reference('skills')),
    cover: image(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    caseStudy: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

export const collections = { skills, projects /*, experience, certifications, profile */ };
```

### CV en PDF
- Página `/cv/print/[lang]` alimentada por las mismas colecciones; **Playwright** la imprime a PDF en el build o en CI (un PDF por idioma).
- **El CV no usa la paleta oscura:** claro, una sola columna, texto real (se imprime y pasa por filtros ATS). Comparte la tipografía con la web, no los colores.

---

## 5. Sistema visual

### Color (tokens por función, en `theme/tokens.ts`)

| Token | Hex | Uso |
|---|---|---|
| `bg` | `#1A1430` | Fondo, sombras |
| `surface` | `#2A2150` | Paneles, paredes |
| `primary` | `#7C5CFF` | Morado principal, libros |
| `warm` | `#FFB547` | Lámpara, acentos, etiquetas de sección |
| `interactive` | `#3DD9C5` | **Todo lo clicable** (botones, enlaces, foco, contornos 3D) |
| `text` | `#EDE9FE` | Texto principal |
| `text-muted` | `#B3A9DB` | **Nuevo:** texto secundario (pasa 4,5:1 sobre `bg` y `surface`) |

Colores de apoyo usados en el diseño (pasarlos a tokens): bordes `#3D3270`, barra de ventana `#221A44`, fondo de sección alterna `#150F29`, fondo profundo `#120E22`, papel `#F4EFE6` (texto `#2A2150`, acento `#5A4A9E`), madera del estante `#4A3D85`, hover de `interactive` `#8EF0E3`.

- ⚠️ **Contraste:** `primary` sobre `bg` ≈ **4,1:1** → sirve para títulos grandes y UI (mínimo 3:1), **no para texto pequeño** (mínimo 4,5:1).
- **Sin modo claro** en la v1: la web es nocturna como la habitación.

### Tipografía (Google Fonts, cargadas con la Fonts API de Astro 6)

| Fuente | Pesos | Uso |
|---|---|---|
| **Space Grotesk** | 500, 700 | Títulos, nombre, lomos de libros |
| **Inter** | 400, 500, 600 | Texto de lectura, botones, navegación |
| **JetBrains Mono** | 400, 600 | Etiquetas (`01 / proyectos`), chips del stack, ficha, UI de la laptop |

Escala: display 64 px (40 en móvil, interlineado 1,02, tracking −0,02 em) · h2 40 · h3 22 · cuerpo 16 (interlineado 1,6) · mono 12–14.
Opción futura: fuente pixel (p. ej. Silkscreen) **solo** en los stats de la ficha.

### Componentes que salen de la habitación

| Componente | Objeto 3D | Uso en la web |
|---|---|---|
| `Window` | Pantalla de la laptop | Tarjetas de proyecto (barra con `nombre.app` + etiqueta) |
| `Sheet` | Hojas del escritorio | Ficha de personaje, experiencia, certificados (papel claro, levemente rotado, con sombra) |
| `Spine` | Libros del estante | Skills: lomo morado, monograma en círculo, nombre vertical; **seleccionado = sube y contorno cian** |
| Luz cálida | Lámpara | Ámbar solo para destacar |

Reglas: botones de al menos 44–48 px de alto; foco visible con contorno; iconos SVG de trazo (sin emoji); los logos de tecnologías son **monogramas provisionales** hasta tener los SVG.

---

## 6. Pantallas diseñadas (lienzo de referencia)

1. **Home (HTML):** nav (logo `[nombre].dev`, Proyectos, Sobre mí, Skills, selector ES/EN, botón CV) → hero (título, nombre, frase, "Explorar en 3D" + "Descargar CV", **póster isométrico** de la habitación) → 3 proyectos destacados → el estante con espacio libre → ficha + "Las hojas del escritorio" → footer "¿Hablamos?" con GitHub, LinkedIn y CV.
2. **Proyecto (caso de estudio):** migas de pan → título, resumen, demo y repositorio → captura principal → lateral (rol, duración, equipo, stack, índice) → El problema · Decisiones (numeradas) · Arquitectura (diagrama de cajas) · Resultado y aprendizajes (métricas) → anterior / siguiente.
3. **Sobre mí:** ficha de personaje (foto, clase, barras de stats, base, idiomas, modo) + texto y CV → línea de tiempo de experiencia → certificados y menciones como hojas.
4. **Skills:** estantes por categoría (Lenguajes, Frameworks, Herramientas); al elegir un libro se abre su página con descripción y "Usado en" (enlaces a proyectos).
5. **Sistema visual:** tokens, tipografía, estados de botones y componentes.
6. **Pantalla de la laptop (16:10, dentro del 3D):** barra superior `[nombre]OS`, íconos de proyectos a la izquierda, ventana del proyecto abierto (resumen, stack, bloque tipo terminal con logros, demo y repositorio, capturas, "abrir página ↗"), barra inferior "Volver a la habitación · Esc".
7. **Home móvil:** menú hamburguesa, CV como acción principal, **tarjeta de aviso** antes de cargar el 3D ("Funciona mejor en computadora..."), proyectos apilados, estante con desplazamiento horizontal, ficha y footer.

---

## 7. Decisiones del 3D que quedaban pendientes

| Tema | Decisión | Motivo |
|---|---|---|
| Iluminación | **Tiempo real primero, lightmaps horneados después** | Mientras los modelos se regeneran con el script, rehornear frena. Al hornear: **solo iluminación con albedo blanco**, para que los tokens de color sigan intercambiables. Fundido entre los dos lightmaps con un shader pequeño (`onBeforeCompile`). |
| Stack | **Three.js puro + TypeScript** | La web no necesita React, `CSS3DRenderer` es igual en ambos y la escena ya se dirige con `scene.config.ts`. |
| Renderer | **`WebGLRenderer`** en la v1 | La escena (materiales planos y lightmaps) no aprovecha WebGPU. **Fijar la versión** de three y leer la guía de migración antes de actualizar. |
| Animaciones | GSAP (o tween propio) | Ver tabla abajo |

| Objeto | Secuencia |
|---|---|
| Cámara | Tween de posición + target hacia `cam_<id>` (~0,8 s, *ease-in-out*); al volver, el camino inverso |
| Laptop | La tapa termina de abrirse → "arranca" la pantalla → aparece el HTML |
| Hoja | Se levanta → gira hacia la cámara → se monta el HTML |
| Libro | Sale del estante → gira → se abre la tapa → aparece la página |
| Impresora | Sale la hoja → al terminar, empieza la descarga |
| Lámpara | 2–3 parpadeos irregulares → encendido estable |

Con `prefers-reduced-motion`: la cámara corta directo y las piezas aparecen con un fundido corto.

---

## 8. Extras, hosting y dominio

- **Contacto:** solo enlaces en la v1 (un formulario implica backend y spam).
- **Analíticas:** Cloudflare Web Analytics (gratis, sin cookies → sin banner).
- **Hosting:** Cloudflare, salida estática (Astro 6 trata a Cloudflare como runtime de primera clase).
- **Dominio:** GitHub Student Pack (Name.com con .dev/.app y otras, Namecheap .me, .tech). **Revisar el precio de renovación** antes de elegir: es gratis solo el primer año (.tech sube mucho). Preferencia: `nombreapellido.dev`.

---

## 9. Hitos

1. **M0 · Bases:** proyecto Astro 6, `tokens.ts`, i18n, esquemas de colecciones, layout base, **datos de ejemplo**.
2. **M1 · Versión simple publicada:** home HTML, proyectos, sobre mí, skills, CV en PDF, deploy y dominio. **Aquí ya se publica.**
3. **M2 · Escena estática:** GLBs, cámara fija, póster, secuencia de carga, detección de clics.
4. **M3 · Interacción:** point-and-click, paneles CSS3D, animaciones, sincronización con la URL.
5. **M4 · Pulido:** lightmaps, niveles de calidad, presupuesto de rendimiento, revisión de accesibilidad.

---

## 10. Pendiente

- Revisión fina del diseño (ajustes de detalle).
- Cargar la data real: nombre, foto, textos, 3–5 proyectos (elegir cuáles van como caso de estudio), experiencia, certificados.
- SVG de los logos de tecnologías para lomos y chips.
- Elegir y registrar el dominio.

### Recursos
- Astro: guías de *Internationalization* y *Content Collections* (docs.astro.build).
- *Discover three.js* (gratis, buena base de arquitectura).
- *Three.js Journey* (Bruno Simon): lecciones de horneado en Blender muy cercanas a este caso.
