# SPEC 04 — Página Skills (es/en) con estante y ficha de detalle

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 03
> **Date:** 2026-12-21
> **Objective:** Crear la página "Skills" (según `Skills.dc.html`) con todas las skills en cinco estantes y una ficha de detalle, y dejar en el Home una versión compacta de tres estantes que enlace a ella.

## Por qué existe este spec

Hoy las skills son solo una sección del Home (`SkillsShelf.astro`): los libros no son clicables y el `summary` de cada skill no se muestra en ningún sitio. El template trae una página propia (`references/template/portafolio-noche-lo-fi/Skills.dc.html`), que aquí se adapta con los cambios listados en "Decisiones".

## Alcance

**Dentro:**

- Página en `/habilidades` y `/en/skills`: etiqueta, título "El estante", descripción, estantes a la izquierda y ficha a la derecha.
- Cinco estantes, en este orden: Lenguajes, Frameworks y librerías, Herramientas y DevOps, Testing y Bases de datos.
- La página muestra todas las skills.
- Ficha con monograma, nombre, categoría, `summary`, tag de nivel, año de inicio y pie "pág. 1".
- En escritorio, ficha siempre visible, con la primera skill seleccionada al entrar.
- En móvil, ficha como panel inferior con botón de cerrar.
- Selección desde la URL: `/habilidades?skill=<id>` (en inglés, `/en/skills?skill=<id>`).
- En el Home: tres estantes (Lenguajes, Frameworks y librerías, Herramientas y DevOps), solo con las skills `onShelf`, libros que enlazan a su ficha y enlace "Ver más →".
- Categoría nueva `database` con PostgreSQL, MongoDB y Redis.
- Campos opcionales `level` y `since` en las skills.
- La categoría `tool` pasa a llamarse "Herramientas y DevOps" / "Tools & DevOps".
- Nav: "Skills" apunta a la página, con `aria-current="page"`.
- Selector ES/EN y `hreflang` correctos entre `/habilidades` y `/en/skills`.

**Fuera de alcance (specs futuros):**

- Enlaces "Usado en" hacia proyectos o experiencias.
- Más hojas en la ficha (pág. 2 en adelante) y controles para pasarlas.
- Enlaces a skills desde los chips de stack de proyectos y experiencia.
- Página o ruta propia por skill.
- Búsqueda o filtros por categoría o nivel.
- Logos SVG en lugar de monogramas.
- Valores reales de `level` y `since`: los completa el autor.

## Modelo de datos

Cambios en la colección `skills` de `src/content.config.ts`:

```ts
category: z.enum(["language", "framework", "tool", "test", "database"]),
level: z.enum(["basic", "intermediate", "advanced"]).optional(),
since: z.number().int().optional(), // year the author started using it
```

Los demás campos (`name`, `logo`, `onShelf`, `summary`) no cambian.

Entradas nuevas en `src/data/skills.json`, con `category: "database"`, `onShelf: false` y `summary` en es y en:

| `name`     | `logo` |
| ---------- | ------ |
| PostgreSQL | PG     |
| MongoDB    | MG     |
| Redis      | RD     |

SQL se queda en `language`.

Reglas:

- El orden dentro de cada estante es el del archivo `skills.json`.
- `onShelf` decide qué skills salen en el Home, dentro de sus tres categorías. La página lo ignora.
- Etiquetas de nivel en `src/i18n/ui.ts`:

| Valor          | es       | en           |
| -------------- | -------- | ------------ |
| `basic`        | Básico   | Basic        |
| `intermediate` | Medio    | Intermediate |
| `advanced`     | Avanzado | Advanced     |

### Qué pasa cuando falta un dato

| Falta                      | Resultado                                       |
| -------------------------- | ----------------------------------------------- |
| `level`                    | La ficha no muestra el tag                      |
| `since`                    | La ficha no muestra "Desde AAAA"                |
| Ambos                      | Sin fila de tags ni contenedor vacío            |
| Skills de una categoría    | Ese estante no se muestra                       |
| `?skill=` o id inexistente | Se selecciona la primera (móvil: panel cerrado) |

### Comportamiento de la selección

| Situación          | Escritorio (desde `lg`)    | Móvil (por debajo de `lg`)   |
| ------------------ | -------------------------- | ---------------------------- |
| Entrar sin `skill` | Primera skill seleccionada | Panel cerrado, sin selección |
| Entrar con `skill` | Esa skill seleccionada     | Panel abierto con esa skill  |
| Clic en un libro   | La ficha cambia            | Se abre el panel             |
| Cerrar             | No aplica                  | Botón de cerrar o Esc        |

- Al seleccionar un libro, la URL se actualiza con `?skill=<id>` sin recargar ni añadir entradas al historial.
- El libro seleccionado sube, tiene contorno `interactive` y `aria-pressed="true"`.
- Las fichas se generan en el build; un `<script>` sin framework muestra la que corresponde.
- Sin JavaScript se ven los estantes y la ficha de la primera skill.

## Plan de implementación

Cada paso deja el sitio compilando (`pnpm build`).

1. **Esquema, datos y textos.** Añadir `level`, `since` y la categoría `database` en `src/content.config.ts`; añadir las tres bases de datos a `src/data/skills.json`; añadir en `src/i18n/ui.ts` las etiquetas de categoría, nivel y página. Actualizar `tests/content.config.test.ts` y `tests/data/data-files.test.ts`.
2. **Lógica.** Crear `src/lib/skills.ts` con las funciones que agrupan las skills en estantes para la página (todas) y para el Home (tres categorías y `onShelf`), y sus tests en `tests/lib/skills.test.ts`.
3. **Rutas localizadas.** En `src/i18n/utils.ts`, mapear `habilidades` ↔ `skills` en `getPathInLang` y añadir `getSkillsPath(lang)`. Actualizar `tests/i18n/utils.test.ts`.
4. **Componentes compartidos.** Ampliar `src/components/ui/Spine.astro` para que pueda ser un botón. Crear `src/components/sections/skills/Shelf.astro` a partir del marcado actual de `SkillsShelf.astro`.
5. **Página.** Crear `src/components/SkillsPage.astro`, `src/pages/habilidades.astro` y `src/pages/en/skills.astro`, con `title` y `description` propios y los cinco estantes.
6. **Ficha.** Crear `src/components/sections/skills/SkillCard.astro` y mostrarla a la derecha, fija al hacer scroll, con la primera skill visible.
7. **Selección en escritorio.** Script de selección: clic, estado del libro y parámetro `skill` en la URL.
8. **Panel móvil.** Panel inferior con botón de cerrar y Esc, altura máxima con scroll propio y espacio al final de la página para que no tape el último estante.
9. **Home y nav.** `SkillsShelf.astro` usa la función del Home, enlaza cada libro a `/habilidades?skill=<id>` (en inglés, `/en/skills?skill=<id>`) y añade "Ver más →"; `Nav.astro` enlaza a la página y marca la sección actual.
10. **Pulido.** `pnpm format`, `pnpm lint`, `pnpm test` y `pnpm build`; revisar a 390 px.

## Criterios de aceptación

- [x] `pnpm build`, `pnpm test`, `pnpm lint` y `pnpm format:check` pasan.
- [x] Existen `/habilidades` y `/en/skills`, con `title` y `description` propios en cada idioma.
- [x] La página muestra cinco estantes en el orden definido y todas las skills de `skills.json`.
- [x] El Home muestra solo Lenguajes, Frameworks y librerías y Herramientas y DevOps.
- [x] Una skill con `onShelf: false` no sale en el Home y sí en la página.
- [x] Cada libro del Home lleva a la página del idioma actual con su ficha abierta.
- [x] "Ver más →" lleva a la página del idioma actual.
- [x] En escritorio, al entrar sin parámetro se ve la ficha de la primera skill.
- [x] Al hacer clic en un libro cambian la ficha, el libro resaltado y el parámetro de la URL.
- [x] Un `?skill=` inexistente no produce errores en consola.
- [x] Una skill sin `level` ni `since` no deja tags ni contenedores vacíos; con ambos, se ven traducidos.
- [x] A 390 px el panel empieza cerrado, se abre al tocar un libro y se cierra con el botón y con Esc.
- [x] A 390 px se puede llegar al último estante y tocar sus libros con el panel abierto.
- [x] Los libros se pueden recorrer y seleccionar con el teclado, con foco visible.
- [x] La ficha no muestra enlaces a proyectos.
- [x] El nav "Skills" lleva a la página desde cualquier ruta y solo allí tiene `aria-current="page"`.
- [x] El selector ES/EN lleva de `/habilidades` a `/en/skills` y viceversa; `hreflang` coincide.
- [x] A 390 px de ancho no hay scroll horizontal de página en `/habilidades` ni en el Home.
- [x] Ningún componente contiene colores hexadecimales; todo sale de tokens `@theme`.
- [x] Los textos de interfaz salen de `ui.ts` en ambos idiomas.

## Decisiones

- **Sí:** la ficha reutiliza el `summary` existente. **No:** un texto nuevo por skill.
- **Sí:** tags de nivel Básico, Medio y Avanzado, y año de inicio.
- **Sí:** `level` y `since` opcionales y vacíos al inicio. **No:** valores inventados.
- **No:** enlaces "Usado en" por ahora, para reducir el ruido.
- **Sí:** cinco estantes en la página y tres en el Home, para que el Home sea compacto.
- **Sí:** `onShelf` filtra el Home.
- **Sí:** ficha siempre visible en escritorio. **No:** cerrarla con Esc como en el template.
- **Sí:** panel inferior en móvil. **No:** ficha bajo los estantes ni bajo cada estante.
- **Sí:** los libros del Home abren su ficha en la página.
- **Sí:** `/habilidades` en español y `/en/skills` en inglés, como las demás páginas. **No:** `/skills` en español.
- **Sí:** selección por parámetro `?skill=`. **No:** una ruta por skill.
- **Sí:** una sola hoja en la ficha; el pie "pág. 1" anticipa las siguientes.
- **Sí:** SQL sigue en Lenguajes; las bases de datos son PostgreSQL, MongoDB y Redis.
- **Sí:** script propio sin framework de UI.

## Riesgos

| Riesgo                                                                             | Mitigación                                                                     |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| El selector ES/EN pierde la skill seleccionada                                     | Se acepta: el selector conserva la página, no el parámetro.                    |
| El contorno y la elevación del libro se cortan en el estante con scroll horizontal | Dejar margen interior en el estante y verificarlo en el primer y último libro. |
| El panel móvil tapa el libro recién tocado                                         | Limitar su altura y desplazar el libro a la zona visible.                      |

## Qué **no** está en este spec

- Enlaces "Usado en" y enlaces desde los chips de stack.
- Hojas adicionales en la ficha.
- Rutas por skill, búsqueda, filtros y logos SVG.

Cada uno, si se aborda, va en su propio spec.
