# SPEC 07 — Título completo de los certificados

> **Status:** Implementado
> **Depends on:** SPEC 03, SPEC 06
> **Date:** 2026-12-23
> **Objective:** Permitir leer el título completo de un certificado cortado, con clic o toque, sin mover las demás hojas.

## Por qué existe este spec

El SPEC 06 cortó los títulos a dos líneas para igualar las hojas y dejó pendiente cómo leerlos completos. Si la hoja creciera dentro de la rejilla, empujaría a las demás.

## Alcance

**Dentro** (sección de certificados de `/sobre-mi` y `/en/about`, en todos los anchos):

- La hoja con el título cortado se abre con clic, toque o teclado y crece hacia abajo por encima de las vecinas.
- Una flecha pequeña marca las hojas que se pueden abrir y gira al abrirlas.
- Solo hay una hoja abierta a la vez.
- Sin JavaScript, los títulos se muestran completos.

**Fuera de alcance (para futuros specs):**

- La hoja de certificados del Home, que no corta títulos.
- Imagen o PDF del certificado, y campos nuevos en los datos.
- Cambios en el contenido de `src/data/certifications.json`.

## Modelo de datos

No hay estructuras de datos nuevas ni textos nuevos en `src/i18n/ui.ts`. El botón toma como nombre accesible el título del certificado.

### Comportamiento

| Situación                                     | Resultado                                                      |
| --------------------------------------------- | -------------------------------------------------------------- |
| Cargar la página                              | Todas cerradas                                                 |
| El título cabe en dos líneas                  | Sin flecha y sin respuesta al clic                             |
| Clic o toque en una hoja cortada              | Se abre; `aria-expanded="true"`                                |
| Clic o toque en la hoja abierta               | Se cierra                                                      |
| Clic o toque fuera                            | Se cierra                                                      |
| Clic o toque en otra hoja cortada             | Se cierra la anterior y se abre la nueva                       |
| Esc con una hoja abierta                      | Se cierra; el foco queda en su botón                           |
| Cambia el ancho de la ventana                 | Se cierra la abierta y se recalcula qué títulos están cortados |
| Clic en "Ver credencial", si la hoja lo tiene | Abre el enlace, sin abrir ni cerrar la hoja                    |

## Plan de implementación

Todo ocurre en `src/components/sections/about/Certifications.astro`, salvo el último paso. Cada paso deja el sitio compilando.

1. **Sin JavaScript.** Aplicar `line-clamp-2` solo con `[@media(scripting:enabled)]`, como ya hace `Nav.astro`.
2. **Botón.** Añadir a cada hoja un botón de 44 px con flecha, en la esquina inferior derecha y oculto por defecto. Su área se extiende a toda la hoja con `after:absolute after:inset-0`, como en `ProjectCard.astro`. El enlace a la credencial queda por encima de esa área.
3. **Detección.** Añadir un `<script>` que muestre el botón solo en los títulos cortados. Se recalcula al terminar de cargar las fuentes y al cambiar el ancho.
4. **Apertura.** Al abrir, el script fija la altura actual del `<li>`, y la hoja pasa a posición absoluta sobre las vecinas, sin el límite de dos líneas. Al cerrar se revierte todo.
5. **Cierre.** Añadir los casos de la tabla: otra hoja, clic fuera, Esc y cambio de ancho.
6. **Acabado.** Giro de la flecha con transición, sin animación con `prefers-reduced-motion`. Anillo de foco alrededor de la hoja completa.
7. **Documentación.** Describir la hoja que se abre en `DESIGN.md` y añadir su script a la lista de `AGENTS.md`.

## Criterios de aceptación

- [x] `pnpm lint`, `pnpm check`, `pnpm test` y `pnpm build` pasan.
- [x] A 360, 390, 768 y 1280 px, en es y en, abrir una hoja muestra su título completo.
- [x] Al abrir y cerrar, la posición y el tamaño de las demás hojas y la altura de la rejilla no cambian.
- [x] La hoja abierta se ve por encima de sus vecinas, también en la última fila.
- [x] Solo las hojas con título cortado muestran flecha y responden al clic.
- [x] Nunca hay más de una hoja abierta.
- [x] La hoja se cierra al tocarla otra vez, al tocar fuera y con Esc.
- [x] El botón se alcanza con Tab, se activa con Enter y Espacio, y muestra foco visible.
- [x] `aria-expanded` refleja el estado y el nombre accesible del botón es el título.
- [x] El botón mide al menos 44 × 44 px.
- [x] Con una `url` de prueba, "Ver credencial" navega sin abrir la hoja. La `url` de prueba no se guarda.
- [x] Al pasar de 1280 a 390 px con una hoja abierta, se cierra y las flechas se recalculan.
- [x] Sin JavaScript, los títulos se ven completos y no hay flechas.
- [x] Con `prefers-reduced-motion`, la flecha cambia sin animación.
- [x] A 360 y 390 px no hay scroll horizontal, tampoco con una hoja abierta.

## Decisiones

- **Sí:** la hoja crece encima de las vecinas. Mantiene el contexto y no mueve nada.
- **No:** crecer dentro de la rejilla. Empuja a las demás, que es el problema de partida.
- **No:** ventana centrada. Es demasiado para leer unas líneas más.
- **No:** panel inferior en móvil. Obliga a mantener dos comportamientos.
- **Sí:** solo responden las hojas cortadas. **No:** todas, porque muchas no revelarían nada.
- **Sí:** flecha como señal. **No:** solo hover, que no existe en móvil. **No:** "Ver más", que ocupa otra línea.
- **Sí:** la flecha usa `paper-accent`. El cian no da contraste suficiente sobre papel (The Papel Rule).
- **Sí:** una hoja abierta a la vez, para que no se tapen entre sí.
- **Sí:** títulos completos sin JavaScript, aunque las hojas queden más altas. `AGENTS.md` pide contenido usable sin JavaScript.

## Riesgos

| Riesgo                                                               | Mitigación                                                    |
| -------------------------------------------------------------------- | ------------------------------------------------------------- |
| La hoja abierta tapa en parte la de abajo                            | Se cierra con un toque fuera y solo hay una abierta.          |
| La inclinación de las hojas altera qué hoja queda encima             | Subir el `z-index` del `<li>` abierto, no solo el de la hoja. |
| La medición se hace antes de cargar las fuentes y falla la detección | Volver a medir cuando las fuentes estén listas.               |
| El área del botón impide seleccionar el texto de las hojas cortadas  | Se acepta; las demás hojas no cambian.                        |

## Qué **no** está en este spec

- Cambios en la hoja de certificados del Home.
- Imagen o PDF de los certificados.
- Cambios en los datos.

Cada uno, si se aborda, va en su propio spec.
