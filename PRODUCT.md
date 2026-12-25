# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal:** reclutadores locales (La Paz y Bolivia), que leen sobre todo en español y evalúan si Mauro encaja en un puesto de desarrollo.
- **Secundarios:** reclutadores de empleo remoto y clientes que buscan encargar un proyecto.

## Product Purpose

Portafolio personal de Mauro Eduardo Moya Palli: presenta su perfil, proyectos, experiencia y habilidades para conseguir empleo (local o remoto) y trabajos con clientes. Se considera logrado cuando el visitante entiende su perfil y puede descargar el CV o contactarle.

## Positioning

- Desarrollador backend (Java · Spring Boot) con base frontend real: también ha construido interfaces con React, React Native, Next.js y Angular. El backend es el foco; el frontend lo respalda, sin presentarse como perfil Full Stack a partes iguales.
- Rasgo distintivo del sitio: una habitación 3D explorable, montada como mejora progresiva sobre una web HTML completa (planificada, todavía no implementada).

## Operating Context

- El HTML es la versión completa; en móvil es la experiencia por defecto y el 3D es opcional.
- En escritorio, la isla 3D tendrá que poder desactivarse («Ver versión simple»).
- El contacto es solo por enlaces (correo, GitHub, LinkedIn); no hay formulario.
- El CV se descarga en PDF, uno por idioma, y debe estar siempre a un clic.

## Capabilities and Constraints

- Bilingüe: español por defecto sin prefijo, inglés bajo `/en/`; sin redirección automática por idioma.
- Secciones: home, lista y detalle de proyectos, sobre mí, habilidades. Página 404 propia en cada idioma. Pendientes: CV en PDF, escena 3D.
- Sitio estático en Astro, sin CMS: el contenido vive en Content Collections y JSON versionados en Git. Hosting: Cloudflare, en `https://maur025.dev` (sin `www`).
- Si WebGL falla o no está disponible, todo el contenido sigue accesible.
- Sin modo claro, sin blog y sin sonido en la v1.
- Los proyectos de empresa se describen sin código ni datos confidenciales.
- Sin decidir: qué proyectos van como caso de estudio.

## Brand Commitments

- Nombre real y foto; usuario `maur025`.
- Temática nocturna lo-fi: la web hereda el lenguaje visual de la habitación.
- Diseño visual aprobado como base (ajustes de detalle, no de fondo): `references/planning/portafolio_decisiones_web.md` y `references/template/portafolio-noche-lo-fi/`.

## Evidence on Hand

- **En el repositorio:** nombre, rol, ubicación, enlaces de contacto, experiencia en Kernotec S.A. y Comtech (`src/data/profile.json`, `src/data/experience.json`) y lista de tecnologías (`src/data/skills.json`).
- **Disponible pero todavía sin cargar:** proyectos personales, descripciones de trabajo en empresas, certificados y menciones reales.
- **Placeholders actuales:** proyectos (`src/content/projects/`), certificados (`src/data/certifications.json`), logros y ciudad de cada experiencia, textos de «sobre mí», foto, portadas.
- **No inventar:** métricas, logros, testimonios, clientes ni certificados. Los periodos de experiencia están entre corchetes y conviene confirmarlos.

## Product Principles

1. El contenido completo está en HTML; el 3D suma, nunca condiciona.
2. Un reclutador debe identificar rápido el perfil y llegar al CV o al contacto.
3. El backend va primero y el frontend aparece como respaldo.
4. Solo afirmaciones verificables; lo que falta se muestra como pendiente, no se inventa.
5. Un único origen de datos alimenta web, CV y 3D, en los dos idiomas.

## Accessibility & Inclusion

- Contraste mínimo 4,5:1 en texto y 3:1 en títulos grandes y UI.
- Foco visible y controles de al menos 44 px de alto.
- Respetar `prefers-reduced-motion`.
- Contenido legible con lector de pantalla, sin depender del canvas 3D.
