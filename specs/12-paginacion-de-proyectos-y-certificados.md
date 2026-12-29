# SPEC 12 — Paginación de proyectos y certificados

> **Status:** Implementado
> **Depends on:** SPEC 02, SPEC 03, SPEC 06, SPEC 07, SPEC 08
> **Date:** 2026-12-28
> **Objective:** Mostrar los proyectos y los certificados por páginas, para que ninguna de las dos listas ocupe demasiado espacio.

## Por qué existe

La SPEC 02 descartó la paginación y la SPEC 06 decidió mostrar todos los certificados. Entonces había pocos elementos. Hoy hay 15 proyectos y 15 certificados, así que esta spec reemplaza esas dos decisiones.

## Alcance

**Dentro** (en es y en):

- Paginación en `/proyectos` y `/en/projects`.
- Paginación en la sección de certificados de `/sobre-mi` y `/en/about`.
- Contador y flechas debajo de cada lista, con el aspecto del carrusel de capturas.
- Página actual en la URL, solo en proyectos.
- Documentación en `DESIGN.md` y `AGENTS.md`.

**Fuera de alcance (para futuros specs):**

- Filtros, búsqueda u orden elegido por el visitante.
- Rutas estáticas por página, como `/proyectos/pagina/2`.
- Botones numerados, primera y última página.
- Paginar la experiencia, los skills o las secciones del Home.
- Conservar la página al cambiar de idioma o al usar la miga «Proyectos» de un detalle; ambos abren la página 1.
- Cambios en los datos o en el orden de las listas.

## Modelo de datos

No hay cambios en las colecciones.

### Elementos por página

| Lista        | Menos de 768 px | Desde 768 px | Páginas hoy (móvil / escritorio) |
| ------------ | --------------- | ------------ | -------------------------------- |
| Proyectos    | 4               | 9            | 4 / 2                            |
| Certificados | 4               | 8            | 4 / 2                            |

`src/lib/pagination.ts` guarda estos tamaños y el cálculo, en funciones puras:

```ts
export interface PageSize {
  mobile: number;
  desktop: number;
}

export const PROJECTS_PAGE_SIZE: PageSize = { mobile: 4, desktop: 9 };
export const CERTIFICATIONS_PAGE_SIZE: PageSize = { mobile: 4, desktop: 8 };
```

- `getPageCount(total, size)`: número de páginas, mínimo 1.
- `parsePage(value, pageCount)`: convierte el valor de `?page=` en una página válida.
- `getPageOfIndex(index, size)`: página que contiene un elemento.

### Textos nuevos en `src/i18n/ui.ts`

| Clave                 | es                         | en                      |
| --------------------- | -------------------------- | ----------------------- |
| `pagination.projects` | Paginación de proyectos    | Projects pagination     |
| `pagination.certs`    | Paginación de certificados | Certificates pagination |
| `pagination.previous` | Página anterior            | Previous page           |
| `pagination.next`     | Página siguiente           | Next page               |

Los dos primeros son el nombre accesible de cada grupo de controles.

### Comportamiento

| Situación                                       | Resultado                                                                   |
| ----------------------------------------------- | --------------------------------------------------------------------------- |
| Abrir la página                                 | Página 1, sin que lleguen a verse los elementos sobrantes                   |
| Flecha siguiente o anterior                     | Cambia los elementos, el contador y el estado de las flechas                |
| Primera o última página                         | La flecha que no aplica se desactiva sin perder el foco                     |
| El inicio de la lista quedó fuera de pantalla   | El scroll sube hasta él; es suave, o inmediato con `prefers-reduced-motion` |
| El inicio de la lista ya se ve                  | El scroll no se mueve                                                       |
| La lista cabe en una página a ese ancho         | Sin controles                                                               |
| Proyectos, cambio de página                     | `?page=N` en la URL, sin entrada nueva en el historial                      |
| Proyectos, página 1                             | La URL queda sin `?page`                                                    |
| Volver con «Atrás» desde un proyecto            | Se abre la página que estaba abierta                                        |
| `?page=0`, `-1`, `abc` o vacío                  | Página 1, y se corrige la URL                                               |
| `?page=99`                                      | Última página, y se corrige la URL                                          |
| `?page=2` abierto en otro ancho                 | Segunda página de ese ancho; puede tener otros proyectos                    |
| La ventana cruza los 768 px                     | Se abre la página que contiene el primer elemento visible                   |
| Certificados, al recargar o volver              | Página 1                                                                    |
| Certificados, cambio de página con hoja abierta | La hoja se cierra sin animación y no vuelve abierta                         |
| Sin JavaScript                                  | Listas completas, sin controles                                             |

## Plan de implementación

Cada paso deja el sitio compilando.

1. **Lógica.** Crear `src/lib/pagination.ts` con los tamaños y las tres funciones, y sus tests en `tests/lib/pagination.test.ts`.
2. **Controles compartidos.** Extraer de `src/components/sections/project/Gallery.astro` el contador y las dos flechas a `src/components/ui/StepControls.astro`. El carrusel lo usa y se ve y funciona igual que antes.
3. **Componente de paginación.** Añadir los textos a `ui.ts`. Crear `src/components/ui/Pagination.astro`, que recibe el id de la lista, el total, los tamaños, el nombre accesible y, si se guarda en la URL, el nombre del parámetro. Su `<script>` oculta los elementos con `hidden` y avisa a la lista con un evento al cambiar de página.
4. **Proyectos.** Usarlo en `src/components/ProjectsPage.astro` con `page` como parámetro. Los elementos que no son de la primera página nacen ocultos con clases que solo actúan con `scripting: enabled`, hasta que el script toma el control. Así no hay parpadeo.
5. **Certificados.** Usarlo en `src/components/sections/about/Certifications.astro`, sin parámetro. Al recibir el evento, su script cierra la hoja abierta sin animación y vuelve a medir los títulos cortados, porque un elemento oculto no se puede medir. La rejilla pasa de `auto-fit` a `auto-fill`, para que una última página con pocas hojas no las estire.
6. **Documentación.** En `DESIGN.md`, describir la paginación en «Components» y corregir en «Layout» que las páginas interiores conservan todo el contenido. En `AGENTS.md`, añadir el script a la lista de JavaScript de cliente y decir dónde se cambian los tamaños.

## Criterios de aceptación

- [x] `pnpm lint`, `pnpm check`, `pnpm test` y `pnpm build` pasan.
- [x] A 1280 px, proyectos muestra 9 y 6 elementos en dos páginas, y certificados 8 y 7.
- [x] A 390 px, las dos listas muestran 4, 4, 4 y 3 elementos en cuatro páginas.
- [x] Recorrer todas las páginas muestra cada elemento una sola vez y en el orden actual.
- [x] El contador indica la página y el total correctos en es y en.
- [x] En la primera y la última página, la flecha que no aplica tiene `aria-disabled="true"`, no hace nada y conserva el foco.
- [x] Las flechas miden al menos 44 × 44 px, se usan con Enter y Espacio, y muestran foco visible.
- [x] Los elementos ocultos no reciben foco con Tab ni los anuncia un lector de pantalla.
- [x] A 390 px, al cambiar de página el primer elemento queda visible, sin que lo tape el navbar.
- [x] Si el inicio de la lista ya se ve, cambiar de página no mueve el scroll.
- [x] Con `prefers-reduced-motion`, ese desplazamiento es inmediato.
- [x] En proyectos, abrir un detalle desde la página 2 y pulsar «Atrás» vuelve a la página 2; otro «Atrás» sale del listado.
- [x] `?page=abc` y `?page=0` abren la página 1; `?page=99` abre la última. La URL queda corregida.
- [x] En Sobre mí, cambiar de página no modifica la URL.
- [x] Al pasar de 1280 a 390 px y al revés, el primer elemento visible antes del cambio sigue en la página mostrada.
- [x] En la página 2 de certificados, solo las hojas con título cortado tienen flecha, y se abren y cierran bien.
- [x] Con una hoja abierta, cambiar de página y volver la muestra cerrada.
- [x] Al abrir la página 1 no se ven los elementos sobrantes ni un instante.
- [x] Con 4 elementos de prueba no hay controles; con 5 aparecen solo por debajo de 768 px. Los datos de prueba no se guardan.
- [x] Sin JavaScript se ven los 15 proyectos y los 15 certificados, sin controles.
- [x] El HTML generado contiene los enlaces a los 15 proyectos, y la URL canónica no lleva `?page`.
- [x] El carrusel de capturas se ve y funciona igual que antes.
- [x] A 360, 390, 768 y 1280 px no hay scroll horizontal.

## Decisiones

- **Sí:** paginar en el navegador. Todo queda en el HTML para buscadores y para quien no tiene JavaScript.
- **No:** rutas estáticas por página. Exigen títulos, canonical y `hreflang` por página, y otro mecanismo para certificados.
- **No:** «Ver más». La página volvería a crecer.
- **Sí:** 9 proyectos y 8 certificados en escritorio. Son filas completas a ancho máximo: 3 × 3 y 4 × 2.
- **Sí:** 4 elementos en móvil. En una columna, 8 o 9 siguen siendo una lista larga.
- **Sí:** contador y flechas, que ya existen en el carrusel. **No:** botones numerados, que serían un componente visual nuevo.
- **Sí:** extraer los controles a un componente. **No:** copiar su marcado y sus clases.
- **Sí:** `?page=` solo en proyectos, porque desde ahí se entra a un detalle y se vuelve.
- **Sí:** reemplazar la entrada del historial. **No:** crear una por página, que obliga a repetir «Atrás» para salir.
- **Sí:** `?page=2` depende del ancho. **No:** `?from=10`, más exacto pero más difícil de entender.
- **Sí:** volver al inicio de la lista. **No:** dejar el scroll quieto, que en móvil mostraría el final de la página nueva.

## Riesgos

| Riesgo                                                                             | Mitigación                                                                             |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Al abrir `?page=2` se ve la página 1 un instante, hasta que corre el script        | Se acepta. La página 1, que es la entrada normal, no parpadea.                         |
| JavaScript activo pero el script falla: solo se ve la primera página               | Se acepta. Los enlaces siguen en el HTML y el sitemap no cambia.                       |
| La altura cambia entre páginas y el navegador restaura mal el scroll al ir «Atrás» | Comprobar a 390 y 1280 px que, al volver, la página 2 se abre con la lista a la vista. |
| La medición de títulos corre antes de mostrar la página nueva                      | El evento se envía después de actualizar los elementos visibles.                       |
| Buscar en la página con Ctrl + F no encuentra los elementos ocultos                | Se acepta; es propio de cualquier paginación.                                          |

## Qué **no** está en este spec

- Filtros, búsqueda y orden elegido por el visitante.
- Rutas estáticas por página y botones numerados.
- Paginación en la experiencia, los skills o el Home.
- Cambios en los datos.

Cada uno, si se aborda, va en su propio spec.
