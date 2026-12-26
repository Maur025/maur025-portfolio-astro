# SPEC 10 — Navbar flotante

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 04, SPEC 05
> **Date:** 2026-12-26
> **Objective:** Mantener la navegación entre secciones a mano durante el scroll, con el navbar actual fijo en móvil y una píldora compacta y centrada en escritorio.

## Alcance

**Dentro** (todas las páginas, en es y en):

- Móvil (menos de 768 px): el navbar actual queda fijo arriba, con fondo sólido.
- Escritorio (desde 768 px): píldora flotante arriba y centrada, con Inicio, Proyectos, Sobre mí y Habilidades, solo en texto.
- La píldora se ve mientras el navbar original está fuera de la pantalla.
- Ajuste de las anclas y de la ficha fija de Habilidades para que nada quede tapado.
- Documentación en `DESIGN.md` y `AGENTS.md`.

**Fuera de alcance (para futuros specs):**

- Cambios en el contenido o la apariencia del navbar original en escritorio.
- Idioma, CV y logotipo dentro de la píldora.
- Iconos en la píldora.
- Ocultar o mostrar según la dirección del scroll.
- Botón «volver arriba» e indicador de progreso de lectura.
- Marcar la sección visible del Home durante el scroll.

## Modelo de datos

No hay cambios en las colecciones. Textos nuevos en `src/i18n/ui.ts`:

| Clave          | es                | en               |
| -------------- | ----------------- | ---------------- |
| `nav.home`     | Inicio            | Home             |
| `nav.floating` | Navegación rápida | Quick navigation |

`nav.floating` es el nombre accesible de la píldora. Las otras tres etiquetas reutilizan `nav.projects`, `nav.about` y `nav.skills`.

### Apariencia de la píldora

| Aspecto        | Valor                                                                   |
| -------------- | ----------------------------------------------------------------------- |
| Posición       | Fija, centrada, a 12 px del borde superior                              |
| Fondo y borde  | `surface-bar` opaco, borde de 1 px `border-control`                     |
| Forma          | Radio completo, 4 px de relleno interior                                |
| Enlaces        | Inter 1rem, `text`, al menos 44 px de alto                              |
| Sección actual | Segmento `surface` de radio completo y texto `interactive`              |
| Entrada        | Baja desde arriba con fundido, 200 ms, sin rebote; la salida es inversa |

No lleva sombra ni desenfoque.

### Comportamiento

| Situación                                     | Resultado                                                  |
| --------------------------------------------- | ---------------------------------------------------------- |
| Escritorio, navbar original visible           | Píldora oculta y fuera del orden de Tab                    |
| Escritorio, navbar original fuera de pantalla | Píldora visible, al bajar y al subir                       |
| Abrir o recargar una página ya desplazada     | Píldora visible sin animación de entrada                   |
| Detalle de proyecto                           | «Proyectos» marcado como actual, igual que en el navbar    |
| Página 404                                    | Píldora sin ningún enlace marcado                          |
| Página más corta que la pantalla              | La píldora no aparece                                      |
| Móvil, en cualquier punto del scroll          | Navbar visible; idioma y menú funcionan sin volver arriba  |
| Móvil, scroll con el menú abierto             | El menú sigue abierto; se cierra como hoy                  |
| La ventana cruza los 768 px                   | Se muestra solo la versión que corresponde                 |
| Sin JavaScript                                | Sin píldora ni navbar fijo; el navbar se comporta como hoy |
| Al imprimir                                   | Sin píldora ni navbar fijo                                 |

Sin JavaScript el navbar móvil no se fija porque su menú queda siempre desplegado y taparía buena parte de la pantalla.

### Capas

| Elemento                                     | `z-index`       |
| -------------------------------------------- | --------------- |
| Panel de skills                              | 10 (sin cambio) |
| Hoja de certificado abierta                  | 20 (sin cambio) |
| Navbar móvil fijo y píldora                  | 30              |
| Enlace «Saltar al contenido» de `BaseLayout` | 40 (hoy 20)     |

## Plan de implementación

Cada paso deja el sitio compilando.

1. **Espacio para las anclas.** Añadir `scroll-padding-top: 4.5rem` a `html` en `src/styles/global.css`. Cubre los 69 px del navbar móvil y los 66 px que ocupa la píldora. Los `scroll-mt-4` actuales se conservan como aire. Subir a 40 la capa del enlace «Saltar al contenido».
2. **Navbar móvil fijo.** En el `<header>` de `src/components/sections/Nav.astro`: `sticky` arriba, fondo `bg` y capa 30, solo por debajo de `md`, con `scripting: enabled` y fuera de impresión.
3. **Píldora sin comportamiento.** Añadir los textos a `ui.ts`. Crear `src/components/sections/FloatingNav.astro`, que recibe los enlaces por props. `Nav.astro` lo muestra después del `<header>` y le pasa Inicio más su lista `links`, para no duplicar rutas ni el cálculo de la página actual. Queda oculta con `visibility: hidden`.
4. **Mostrar y ocultar.** Un `<script>` en `FloatingNav.astro` observa el `<header>` con `IntersectionObserver` y cambia un atributo de estado. La primera lectura se aplica sin transición. Después, la opacidad y el desplazamiento se animan en 200 ms.
5. **Ficha de Habilidades.** En `src/components/SkillsPage.astro`, cambiar `lg:top-6` por `lg:top-20` en el panel fijo, para que quede debajo de la píldora.
6. **Documentación.** En `DESIGN.md`, describir las dos versiones en «Navigation», la entrada en «Motion» y el radio completo en «Shapes». En `AGENTS.md`, añadir el script a la lista de JavaScript de cliente.

## Criterios de aceptación

- [x] `pnpm lint`, `pnpm check`, `pnpm test` y `pnpm build` pasan.
- [x] A 768 y 1280 px, la píldora no se ve al abrir la página y aparece cuando el navbar sale por completo de la pantalla.
- [x] Al volver arriba, la píldora desaparece en cuanto asoma el navbar.
- [x] La píldora está centrada y muestra los cuatro enlaces en una línea, en es y en.
- [x] Cada enlace lleva a su página en el idioma actual.
- [x] La sección actual tiene `aria-current="page"` en Home, listado, detalle de proyecto, sobre mí y habilidades; en la 404 no hay ninguna.
- [x] Oculta, la píldora no recibe foco con Tab; visible, sus enlaces muestran el anillo de foco completo.
- [x] Los enlaces de la píldora miden al menos 44 px de alto y sus textos tienen un contraste de 4,5:1 o más.
- [x] A 360 y 390 px, el navbar sigue arriba en todo el scroll, el contenido no se transparenta y el menú abre y cierra a mitad de página.
- [x] A 360, 390, 768 y 1280 px no hay scroll horizontal.
- [x] Los enlaces de «En esta página» en un proyecto dejan el título visible, sin taparlo, en móvil y en escritorio.
- [x] A 1280 px, la ficha de Habilidades no se solapa con la píldora.
- [x] A 390 y 800 px, el panel de skills abre y cierra igual que antes.
- [x] Una hoja de certificado abierta pasa por debajo de la píldora y del navbar móvil.
- [x] El enlace «Saltar al contenido» se ve por encima del navbar al recibir el foco.
- [x] Con `prefers-reduced-motion`, la píldora aparece y desaparece sin animación.
- [x] Al recargar a mitad de página, la píldora se muestra sin animación de entrada.
- [x] Sin JavaScript no hay píldora, y el navbar móvil no queda fijo.
- [x] El navbar original en escritorio se ve igual que antes.
- [x] Ningún componente contiene colores hexadecimales.

## Decisiones

- **Sí:** píldora arriba. **No:** abajo como en iOS; se prefirió la posición habitual en la web, aunque obliga a ajustar anclas y ficha.
- **Sí:** visible siempre que el navbar esté fuera de pantalla. **No:** depender de la dirección del scroll, que es menos predecible.
- **Sí:** Inicio y tres secciones. **No:** idioma ni CV, que siguen en el navbar original.
- **Sí:** solo texto. **No:** iconos; «Sobre mí» y «Habilidades» no se entienden bien sin etiqueta, y con ella la barra crece.
- **Sí:** fondo sólido con borde. **No:** cristal difuminado ni sombra; `DESIGN.md` los descarta.
- **Sí:** segmento resaltado para la sección actual. **No:** subrayado, que queda forzado dentro de una píldora.
- **Sí:** el mismo navbar en móvil, fijo con CSS. **No:** una segunda barra móvil ni una entrada animada.
- **Sí:** navbar móvil fijo solo con JavaScript activo, porque sin él el menú está siempre desplegado.
- **Sí:** `IntersectionObserver` sobre el navbar. **No:** escuchar `scroll` y comparar píxeles.
- **Sí:** un solo `scroll-padding-top` global. **No:** cambiar cada `scroll-mt-4`.

## Riesgos

| Riesgo                                                                      | Mitigación                                                                           |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| El navbar fijo resta unos 69 px de alto en móvil, más visible en horizontal | Se acepta. Si molesta, compactarlo va en otro spec.                                  |
| La ficha de Habilidades baja 56 px y puede cortarse en pantallas bajas      | Comprobar a 1280 × 720 con la ficha más larga.                                       |
| `scroll-padding-top` cambia el desplazamiento automático de los libros      | Comprobar `?skill=<id>` a 390 px: el libro queda visible entre el navbar y el panel. |
| Dos regiones de navegación con los mismos enlaces en lectores de pantalla   | Nombres accesibles distintos, y la píldora no se expone mientras está oculta.        |

## Qué **no** está en este spec

- Iconos, idioma, CV o logotipo en la píldora.
- Rediseño del navbar original.
- Botón «volver arriba» e indicador de progreso.
- Resaltar la sección visible del Home durante el scroll.

Cada uno, si se aborda, va en su propio spec.
