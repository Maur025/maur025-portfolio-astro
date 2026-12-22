# SPEC 05 — Versión móvil del Home (según `HomeMovil.dc.html`)

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 03, SPEC 04
> **Date:** 2026-12-21
> **Objective:** Adaptar el Home a móvil (menos de 768 px) siguiendo `HomeMovil.dc.html`, con menú hamburguesa y footer móvil en todo el sitio, sin cambiar el diseño desde 768 px.

## Por qué existe este spec

El SPEC 01 dejó un responsive básico y aplazó el diseño móvil. A 390 px el nav ocupa tres filas y el Home es muy largo: muestra portadas, tres estantes, barras de stats, experiencia y certificados. El template `references/template/portafolio-noche-lo-fi/HomeMovil.dc.html` define una versión más corta.

## Alcance

**Dentro** (todo por debajo de `md`, 768 px):

- **Header (todo el sitio):** una fila con el `username`, un enlace al otro idioma y el botón de menú.
- **Menú (todo el sitio):** panel desplegable bajo el header con Proyectos, Sobre mí y Habilidades.
- **Hero:** nombre, rol, frase, "Descargar CV" como botón principal a todo el ancho y una tarjeta 3D con el póster, el aviso y el botón "Explorar en 3D". Ambos botones siguen deshabilitados.
- **Proyectos:** tarjetas sin portada.
- **Skills:** un solo estante, el de Lenguajes, con libros más pequeños.
- **Sobre mí:** ficha compacta (foto, nombre, clase y base) y el enlace "Ver más sobre mí".
- **Footer (todo el sitio):** título, correo, GitHub y LinkedIn a mitad de ancho cada uno, y la línea de ©. Sin botón de CV.
- Márgenes laterales y espaciados del Home según el template (20 px a los lados, unos 40 px entre secciones, `h2` de 28 px).

**Fuera de alcance (specs futuros):**

- Generar el CV en PDF y activar "Descargar CV".
- Escena 3D y activar "Explorar en 3D".
- Rediseño móvil del contenido de `/proyectos`, `/proyectos/[slug]`, `/sobre-mi` y `/habilidades`. En esas páginas solo cambian header y footer.
- Cualquier cambio visual desde 768 px.
- Contenido real y logos SVG.

## Modelo de datos

No hay cambios en colecciones ni en `src/data/`. Solo se añaden textos en `src/i18n/ui.ts`:

| Clave             | es                                                                            | en                                                                            |
| ----------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `nav.openMenu`    | Abrir menú                                                                    | Open menu                                                                     |
| `nav.closeMenu`   | Cerrar menú                                                                   | Close menu                                                                    |
| `hero.roomTitle`  | Hay una habitación en 3D                                                      | There is a 3D room                                                            |
| `hero.roomNotice` | Funciona mejor en computadora. En el celular puede ir lenta y gastar batería. | It works best on a computer. On a phone it may be slow and drain the battery. |

Los demás textos del Home se reutilizan tal como están; no se copian los textos de ejemplo del template.

### Qué se ve según el ancho

| Elemento                   | Menos de 768 px            | Desde 768 px           |
| -------------------------- | -------------------------- | ---------------------- |
| Enlaces del nav            | En el panel desplegable    | En el header           |
| Selector de idioma         | Un enlace al otro idioma   | Grupo ES/EN            |
| CV en el header            | Oculto                     | Visible, deshabilitado |
| Tarjeta 3D del Hero        | Visible                    | Oculta                 |
| Portadas (Home)            | Ocultas                    | Visibles               |
| Estantes (Home)            | Solo Lenguajes             | Los tres               |
| Texto de "Skills"          | Etiqueta y título          | Con descripción        |
| Ficha                      | Foto, nombre, clase y base | Completa, con stats    |
| Título e intro "Sobre mí"  | Ocultos                    | Visibles               |
| Experiencia y certificados | Ocultos                    | Visibles               |
| CV en el footer            | Oculto                     | Visible, deshabilitado |

Si no hay ningún lenguaje con `onShelf`, en móvil no se muestra ningún estante y queda el enlace "Ver más →".

### Comportamiento del menú

| Situación                | Resultado                                                  |
| ------------------------ | ---------------------------------------------------------- |
| Cargar la página         | Panel cerrado                                              |
| Tocar el botón           | Se abre o se cierra; cambian `aria-expanded` y la etiqueta |
| Esc con el panel abierto | Se cierra y el foco vuelve al botón                        |
| Página actual            | Su enlace tiene `aria-current="page"`                      |
| Sin JavaScript           | Los enlaces se ven sin necesidad del botón                 |

## Plan de implementación

Cada paso deja el sitio compilando (`pnpm build`).

1. **Textos.** Añadir las cuatro claves en `src/i18n/ui.ts`, en es y en.
2. **Header móvil.** En `src/components/sections/Nav.astro`, añadir la fila móvil con `username`, enlace al otro idioma y botón de menú; ocultar el selector ES/EN y el botón CV por debajo de `md`.
3. **Menú desplegable.** En el mismo componente, añadir el panel y un `<script>` sin framework con los estados de la tabla anterior, sin parpadeo del panel abierto al cargar.
4. **Hero.** En `Hero.astro`, añadir el botón de CV a todo el ancho y la tarjeta 3D (póster de `HeroPoster.astro` en una zona de unos 190 px de alto, título, aviso y botón), sin duplicar el `h1`.
5. **Proyectos.** Añadir a `ui/ProjectCard.astro` una opción para ocultar la portada en móvil y usarla solo desde `FeaturedProjects.astro`.
6. **Estante.** En `SkillsShelf.astro`, ocultar en móvil la descripción y los estantes que no sean Lenguajes. Añadir a `skills/Shelf.astro` y `ui/Spine.astro` una variante compacta para el Home (lomo de unos 46 px de ancho y 148–172 px de alto, círculo de 30 px, nombre de 13 px).
7. **Ficha.** En `ui/CharacterSheet.astro` (variante `summary`) y `ProfileSheets.astro`, aplicar la versión compacta de la tabla.
8. **Footer.** En `Footer.astro`, repartir GitHub y LinkedIn a mitad de ancho y ocultar el botón de CV en móvil.
9. **Pulido.** `pnpm format`, `pnpm lint`, `pnpm test` y `pnpm build`; comparar con el template a 390 px y revisar 360, 767, 768 y 1280 px.

## Criterios de aceptación

- [x] `pnpm build`, `pnpm test`, `pnpm lint` y `pnpm format:check` pasan.
- [x] A 390 px el header ocupa una sola fila en todas las páginas, en es y en.
- [x] El enlace de idioma del header móvil lleva a la página equivalente en el otro idioma.
- [x] El menú se abre y se cierra con el botón, se cierra con Esc y devuelve el foco al botón.
- [x] `aria-expanded` y la etiqueta del botón reflejan el estado del menú.
- [x] Con JavaScript desactivado se puede navegar a las tres secciones a 390 px.
- [x] A 390 px "Descargar CV" es el botón principal, a todo el ancho, y la tarjeta 3D muestra póster, aviso y botón.
- [x] "Descargar CV" y "Explorar en 3D" siguen deshabilitados y no navegan.
- [x] A 390 px los proyectos del Home no muestran portada; en `/proyectos` sí.
- [x] A 390 px el Home muestra solo el estante de Lenguajes y cada libro lleva a su ficha en la página de Skills.
- [x] Los libros de la página de Skills no cambian de tamaño.
- [x] A 390 px la ficha muestra foto, nombre, clase y base, sin stats, experiencia ni certificados.
- [x] A 390 px el footer no muestra botón de CV y GitHub y LinkedIn tienen el mismo ancho.
- [x] A 768 y 1280 px el Home, el header y el footer se ven igual que antes de este spec.
- [x] A 360 y 390 px no hay scroll horizontal de página.
- [x] Todo elemento interactivo móvil mide al menos 44 px de alto y muestra foco visible.
- [x] La página tiene un solo `h1`.
- [x] Ningún componente contiene colores hexadecimales; todo sale de tokens `@theme`.
- [x] Los textos de interfaz salen de `ui.ts` en ambos idiomas.

## Decisiones

- **Sí:** un solo breakpoint, `md` (768 px). **No:** `lg`, para que las tablets conserven el layout actual.
- **Sí:** header y footer móviles en todo el sitio, por consistencia.
- **Sí:** panel desplegable. **No:** menú a pantalla completa con foco atrapado; son solo tres enlaces.
- **Sí:** CV y tarjeta 3D maquetados e inactivos, como el template. **No:** ocultarlos hasta que existan.
- **Sí:** proyectos sin portada en el Home móvil, para acortar la página.
- **Sí:** un estante, el de Lenguajes, para cargar menos información en móvil. **No:** los tres del SPEC 04 ni un estante con todas las categorías. El SPEC 04 sigue vigente desde 768 px.
- **Sí:** ficha compacta; el detalle queda en `/sobre-mi`.
- **Sí:** se conservan los textos actuales de `ui.ts` y `profile.json`.
- **Sí:** el stack de las tarjetas sigue como chips. **No:** texto separado por puntos como en el template.
- **No:** un componente Home separado para móvil. Se usa el mismo HTML con clases responsive y solo se añade marcado donde la estructura cambia.

## Riesgos

| Riesgo                                                                    | Mitigación                                                 |
| ------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Los cambios en componentes compartidos alteran escritorio u otras páginas | Variantes opcionales y revisión a 768 y 1280 px.           |
| El panel del menú parpadea abierto antes de ejecutar el script            | Ocultarlo por CSS cuando hay scripting disponible.         |
| El póster se recorta o se deforma en la zona de 190 px                    | Escalar el SVG completo dentro de la zona, sin recortarlo. |

## Qué **no** está en este spec

- CV en PDF y escena 3D.
- Rediseño móvil del contenido de las demás páginas.
- Cambios desde 768 px.

Cada uno, si se aborda, va en su propio spec.
