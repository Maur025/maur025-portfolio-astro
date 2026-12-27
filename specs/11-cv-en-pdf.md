# SPEC 11 — CV en PDF

> **Status:** Aprobado
> **Depends on:** SPEC 01, SPEC 03, SPEC 04, SPEC 05
> **Date:** 2026-12-26
> **Objective:** Generar con un script local el CV en PDF, en español e inglés, en una versión pública descargable desde la web y otra completa que nunca sale del equipo.

## Alcance

**Dentro:**

- Comando `pnpm cv`, independiente de `astro dev` y `astro build`.
- Cuatro PDF: público y completo, en es y en.
- Diseño de `references/template/cv/cv-template.html`, con los datos de la web y los propios del CV.
- Título profesional y, debajo, el rol de la web.
- Botones «Descargar CV» activos en navbar, inicio, sobre mí y footer.
- Corrección de KernoTec en `experience.json`: ya no es el empleo actual.

**Fuera de alcance (para futuros specs):**

- Mostrar el título profesional en «Sobre mí».
- Certificados en el CV.
- Generar los PDF en CI o en el build.
- CV de más de una página.
- Botón de CV en el navbar y el footer móviles, y en la píldora.
- Quitar los corchetes de los periodos en la web.

## Archivos generados

| Archivo                      | Contenido | En Git | En producción |
| ---------------------------- | --------- | ------ | ------------- |
| `public/cv-es.pdf`           | Público   | Sí     | Sí            |
| `public/cv-en.pdf`           | Público   | Sí     | Sí            |
| `private/cv-es-completo.pdf` | Completo  | No     | No            |
| `private/cv-en-completo.pdf` | Completo  | No     | No            |

`private/` ya está en `.gitignore`.

| Dato      | Público            | Completo         |
| --------- | ------------------ | ---------------- |
| Foto      | Sí                 | Sí               |
| Correo    | Sí                 | Sí               |
| Teléfono  | Se omite sin aviso | Sí               |
| Ubicación | La Paz, Bolivia    | Dirección exacta |

## Modelo de datos

### Origen de cada parte

| Parte del CV                      | Origen                                                 |
| --------------------------------- | ------------------------------------------------------ |
| Nombre, rol, correo, foto, ciudad | `profile.json`                                         |
| Título profesional                | `profile.json`, campo nuevo `professionalTitle`        |
| Sobre mí                          | `profile.json`, `about.intro`                          |
| Empresa, cargo, periodo y resumen | `experience.json`; el periodo se muestra sin corchetes |
| Puntos de cada empresa            | `cv.json`                                              |
| Educación, habilidades e idiomas  | `cv.json`                                              |
| GitHub y LinkedIn                 | `profile.json`                                         |
| Portafolio                        | `cv.json`                                              |
| Títulos de sección                | `src/i18n/ui.ts`, claves `cv.*`                        |
| Teléfono y dirección              | `private/cv.json`                                      |

### Cambios en datos existentes

- `profile.json` y su esquema: `professionalTitle`, `{ es, en }`. Valores: «Técnico Superior en Sistemas Informáticos» y «Higher Technician in Computer Systems». La web no lo muestra.
- `experience.json`: `current: false` en KernoTec. El periodo 2023 – 2026 no cambia.

### `src/data/cv.json`

```jsonc
{
  "portfolio": { "es": "https://maur025.dev", "en": "https://maur025.dev/en/" },
  // Clave: id de experience.json
  "highlights": { "experience-1": [{ "es": "…", "en": "…" }] },
  "education": [
    {
      "degree": { "es": "…", "en": "…" },
      "place": "…",
      "period": { "es": "…", "en": "…" },
    },
  ],
  // Cada línea es un texto o { es, en }; {skill-NN} se sustituye por su nombre en skills.json
  "skills": [
    {
      "area": { "es": "Backend", "en": "Backend" },
      "items": ["{skill-01} / {skill-03}"],
    },
  ],
  "languages": [{ "es": "Inglés (básico)", "en": "English (basic)" }],
}
```

### `private/cv.json`

```json
{ "phone": "…", "address": "…" }
```

Los dos campos son obligatorios. Lo crea Mauro a mano.

### Contenido de `cv.json`

Puntos por empresa; los de Mitrhyls quedan vacíos y se muestra solo su resumen:

| Empresa  | es                                                                                           | en                                                                  |
| -------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| KernoTec | Contribución en el desarrollo de un sistema ERP con microservicios.                          | Contributed to the development of an ERP system with microservices. |
| KernoTec | Contribución en un sistema de rastreo y eventos por ubicación.                               | Contributed to a tracking system with location-based events.        |
| ComTech  | Sistema de Gestión de Ventas y Reservas: aplicación web.                                     | Sales and Booking Management System: web application.               |
| ComTech  | ERP: aplicación web.                                                                         | ERP: web application.                                               |
| ComTech  | Fork del ERP: agrega la sección de promociones y la venta de productos por código de barras. | ERP fork: adds a promotions section and product sales by barcode.   |
| ComTech  | App de delivery: aplicación móvil en Android.                                                | Delivery app: Android mobile application.                           |
| ComTech  | Galería de Arquitectura: página web.                                                         | Architecture Gallery: website.                                      |
| ComTech  | Catálogo de Productos y Servicios: página web.                                               | Product and Service Catalog: website.                               |
| ComTech  | Sistema de Facturación y Gestión de Ventas: aplicación web.                                  | Billing and Sales Management System: web application.               |

Educación:

| es                                        | en                                       | Lugar                                   | Periodo                                       |
| ----------------------------------------- | ---------------------------------------- | --------------------------------------- | --------------------------------------------- |
| Licenciatura en Ingeniería de Sistemas    | Bachelor's Degree in Systems Engineering | Universidad Adventista de Bolivia (UAB) | 2025 – 2026 (Egresado / Coursework completed) |
| Técnico Superior en Sistemas Informáticos | Higher Technician in Computer Systems    | Instituto Tecnológico Ayacucho (ITA)    | 2017 – 2019                                   |

Habilidades. Los nombres que existen en `skills.json` se citan por id:

| Área                                                              | Líneas                                                                                                         |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Arquitectura y buenas prácticas / Architecture and best practices | SOLID / CQRS / Design Patterns · Paradigmas: POO / Funcional (Paradigms: OOP / Functional) · Scrum             |
| Backend                                                           | Java / Spring Boot · Node.js / Express.js / NestJS / Socket.IO · Python / Django                               |
| Frontend                                                          | JavaScript / TypeScript · React / Next.js / React Native · Angular (básico) · Tailwind CSS / Bootstrap · UX/UI |
| Testing                                                           | JUnit / Mockito · Vitest / Jest · Playwright                                                                   |
| Bases de datos / Databases                                        | PostgreSQL / MongoDB / Redis                                                                                   |
| Otros / Other                                                     | Git / GitHub · Docker (básico) · CI/CD (básico): GitHub Actions                                                |

En inglés, «básico» es «basic». Idiomas: Español, Inglés (básico) y Aimara (básico).

## Comportamiento de `pnpm cv`

| Situación                                    | Resultado                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| Todo correcto                                | Escribe los 4 PDF, lista sus rutas y termina con código 0                 |
| Falta `private/cv.json`                      | Escribe los 2 públicos, avisa de qué archivo falta y termina con código 0 |
| `private/cv.json` incompleto o mal escrito   | Error con el campo, sin mostrar los valores; no escribe ningún PDF        |
| Algún CV pasa de una hoja Carta              | Error con el idioma, la versión y el exceso en mm; no escribe ningún PDF  |
| `{skill-NN}` o id de experiencia inexistente | Error con el id; no escribe ningún PDF                                    |
| Chrome no está instalado                     | Error que lo indica; no escribe ningún PDF                                |

Los PDF se generan en memoria y solo se escriben cuando todos son válidos.

## Plan de implementación

Cada paso deja el sitio compilando.

1. **Datos.** Añadir `professionalTitle` a `profile.json` y a `src/content.config.ts`. Corregir `current` en `experience.json`. Crear `src/data/cv.json` y las claves `cv.*` en `ui.ts`.
2. **Lectura y validación.** Crear `scripts/cv/data.ts`: lee los JSON, los valida con `astro/zod`, resuelve los `{skill-NN}` y devuelve los datos de un idioma. Los datos privados son un argumento opcional. Añadir `tests/scripts/cv-data.test.ts`.
3. **Plantilla.** Crear `scripts/cv/template.ts`: función pura que recibe esos datos y devuelve el HTML, con el CSS de la plantilla original. Escapa todo el texto. Quita los estilos de pantalla y los huecos de «Disponible en la versión completa», y añade la línea del rol. Añadir `tests/scripts/cv-template.test.ts`.
4. **PDF públicos.** Añadir `playwright-core` como dependencia de desarrollo y el comando `"cv": "node scripts/cv/generate.ts"`. `generate.ts` abre Chrome con `channel: "chrome"`, reduce la foto en el propio navegador, comprueba que la hoja no pase de 279,4 mm e imprime en Carta con texto real y etiquetas de accesibilidad.
5. **PDF completos.** Leer `private/cv.json` y generar las dos versiones completas, con los avisos y errores de la tabla.
6. **Botones.** Añadir `getCvPath(lang)` a `src/i18n/utils.ts` y las props `download` y `aria-label` a `Button.astro`. Activar los botones de `Nav.astro`, `Hero.astro`, `AboutPage.astro` y `Footer.astro`. El archivo se descarga como `cv-mauro-moya-<lang>.pdf`. En el navbar, el nombre accesible es el texto de `footer.cv`. Añadir un test que falle si falta alguno de los PDF públicos.
7. **Documentación.** En `AGENTS.md`: el comando, `cv.json`, el formato de `private/cv.json`, que se ejecuta `pnpm cv` tras cambiar datos del CV y que los PDF ya existen. Actualizar los pendientes de `PRODUCT.md` y el comando en `README.md`.

## Criterios de aceptación

- [ ] `pnpm lint`, `pnpm check`, `pnpm test` y `pnpm build` pasan.
- [ ] `pnpm cv` crea los 4 PDF sin tener `astro dev` en marcha.
- [ ] Cada PDF tiene exactamente una página tamaño Carta.
- [ ] El texto de cada PDF se puede seleccionar y copiar, con tildes correctas.
- [ ] Comparado con la plantilla, se conservan encabezado, barra de contacto, dos columnas y enlaces al pie.
- [ ] Bajo el nombre aparece el título profesional y, debajo, el rol de la web.
- [ ] Los PDF en inglés no contienen texto en español, salvo nombres propios.
- [ ] Los PDF públicos no contienen el teléfono, la dirección ni la frase «Disponible en la versión completa».
- [ ] Los PDF completos contienen el teléfono y la dirección.
- [ ] Correo, GitHub, LinkedIn y portafolio son enlaces que funcionan en los PDF.
- [ ] Cada PDF pesa menos de 500 KB.
- [ ] Sin `private/cv.json`, se generan los 2 públicos, se muestra el aviso y el código de salida es 0.
- [ ] Con un texto que desborda la hoja, el comando falla y los PDF anteriores no cambian.
- [ ] Con un `{skill-99}`, el comando falla y nombra ese id.
- [ ] `git status` no muestra nada de `private/`, y `dist/` no contiene los PDF completos.
- [ ] Los botones visibles de navbar, inicio, sobre mí y footer descargan el PDF del idioma de la página.
- [ ] Los botones se activan con teclado y muestran el foco.
- [ ] En «Sobre mí», KernoTec ya no aparece marcado como empleo actual.

## Decisiones

- **Sí:** cuatro PDF, uno público y uno completo por idioma, como pide `PRODUCT.md`.
- **Sí:** `playwright-core` con el Chrome instalado. **No:** descargar un Chromium ni usar una librería de PDF, que obligaría a rehacer el diseño.
- **Sí:** generar en local y guardar los PDF públicos en Git. **No:** generarlos en CI, que queda sin dependencia de un navegador.
- **Sí:** título profesional primero y rol después. En un CV pesa más la titulación; en la web, el rol.
- **Sí:** `professionalTitle` en `profile.json`, para poder mostrarlo en la web más adelante.
- **Sí:** puntos de experiencia en `cv.json`. **No:** en `highlights` de `experience.json`, porque sustituirían al resumen en «Sobre mí».
- **Sí:** habilidades seleccionadas por áreas. **No:** las 29 de la web, que alargan el CV y dejan fuera SOLID, CQRS y Scrum.
- **Sí:** «Sobre mí» de la web, enfocado en backend. **No:** el texto de la plantilla.
- **Sí:** foto y ciudad en el CV público, porque ya son públicas en la web.
- **No:** certificados; se mantienen las secciones de la plantilla.
- **Sí:** error si pasa de una página. **No:** reducir la letra de forma automática.
- **Sí:** `https://maur025.dev`. **No:** `www`, que la plantilla usaba y el SPEC 09 descartó.

## Riesgos

| Riesgo                                                                      | Mitigación                                                                                 |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Un dato privado acaba en el PDF público                                     | La versión pública nunca recibe los datos privados, y un test lo comprueba en el HTML.     |
| Los datos cambian y el PDF publicado queda desactualizado                   | Documentado en `AGENTS.md`. No hay comprobación automática.                                |
| Cambria no está en este equipo y se usa Noto Serif, más ancha               | Se conserva la lista de fuentes de la plantilla. El control de página detecta el desborde. |
| Cada ejecución cambia la fecha interna del PDF y Git lo marca como cambiado | Se acepta. Solo se hace commit cuando cambia el contenido.                                 |
| Las traducciones de títulos académicos no son oficiales                     | Mauro las revisa antes de aprobar el spec.                                                 |

## Qué **no** está en este spec

- Título profesional en la web.
- Certificados en el CV y CV de varias páginas.
- Generación en CI.
- Cambios en la píldora ni en los botones que hoy se ocultan en móvil.

Cada uno, si se aborda, va en su propio spec.
