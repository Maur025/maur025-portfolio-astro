# SPEC 08 — Carrusel de capturas en el detalle de proyecto

> **Status:** Implementado
> **Depends on:** SPEC 02
> **Date:** 2026-12-24
> **Objective:** Mostrar en el detalle de un proyecto un carrusel opcional con varias capturas, sin cambiar nada en los proyectos que no lo declaren.

## Por qué existe este spec

El detalle solo muestra la portada, pero cada proyecto ya tiene varias capturas en `src/assets/images/projects/`. El SPEC 02 dejó la galería fuera de alcance.

## Alcance

**Dentro** (`/proyectos/[slug]` y `/en/projects/[slug]`, en todos los anchos):

- Campo opcional `gallery` en el frontmatter de los proyectos.
- Carrusel en el lugar de la portada, con la portada como primera imagen.
- Botones anterior/siguiente, contador (`2 / 6`) y deslizamiento con el dedo.
- Cada imagen completa, sin recorte, en una caja de proporción 2.1:1.
- Sin JavaScript, las imágenes se recorren con desplazamiento horizontal.
- Carga de `gallery` en los 7 proyectos, con textos en español e inglés.
- Documentación del campo en `_plantilla.md`, y del carrusel en `DESIGN.md` y `AGENTS.md`.

**Fuera de alcance (para futuros specs):**

- Ampliar una imagen (vista a pantalla completa).
- Carrusel en las tarjetas del Home y del listado.
- Avance automático, miniaturas y puntos.
- Pies de imagen visibles y vídeo.
- Editar o recortar las imágenes.

## Modelo de datos

Un campo nuevo en la colección `projects` de `src/content.config.ts`:

```ts
gallery: z
  .array(z.object({ src: image(), alt: z.string().min(1) }))
  .default([]),
```

En el frontmatter:

```yaml
cover: ../../../assets/images/projects/inbus-app/banner.webp
gallery:
  - src: ../../../assets/images/projects/inbus-app/login.webp
    alt: "Pantalla de inicio de sesión"
```

- El orden de la lista es el orden del carrusel.
- `cover` no se repite dentro de `gallery`.
- `alt` va en el idioma de la carpeta. Las rutas y el orden conviene que sean iguales en `es/` y `en/`.

Textos nuevos en `src/i18n/ui.ts`:

| Clave                      | es               | en             |
| -------------------------- | ---------------- | -------------- |
| `project.gallery.label`    | Capturas         | Screenshots    |
| `project.gallery.previous` | Imagen anterior  | Previous image |
| `project.gallery.next`     | Imagen siguiente | Next image     |
| `project.gallery.cover`    | Portada          | Cover          |

El texto alternativo de la portada dentro del carrusel es `Portada: <título>` (`Cover: <title>` en inglés).

### Qué se muestra

| Datos del proyecto                        | Resultado en el detalle                             |
| ----------------------------------------- | --------------------------------------------------- |
| Sin `gallery`, con `cover`                | Igual que hoy                                       |
| Sin `gallery` ni `cover`                  | Igual que hoy (bloque "Captura del proyecto")       |
| `gallery` y `cover`                       | Carrusel: portada y después `gallery`               |
| `gallery` sin `cover`                     | Carrusel solo con `gallery`                         |
| Una sola imagen en `gallery`, sin `cover` | La imagen en la caja 2.1:1, sin botones ni contador |

### Comportamiento

| Situación                                       | Resultado                                          |
| ----------------------------------------------- | -------------------------------------------------- |
| Cargar la página                                | Primera imagen; contador en `1 / N`                |
| Botón siguiente o anterior                      | Avanza o retrocede una imagen                      |
| Primera imagen                                  | Botón anterior desactivado                         |
| Última imagen                                   | Botón siguiente desactivado                        |
| Deslizar con el dedo o el trackpad              | Encaja en una imagen y el contador se actualiza    |
| Flechas del teclado con el foco en las imágenes | Desplaza entre imágenes                            |
| Cambia el ancho de la ventana                   | Se mantiene la imagen actual                       |
| Sin JavaScript                                  | Desplazamiento horizontal; sin botones ni contador |

## Plan de implementación

Cada paso deja el sitio compilando.

1. **Esquema.** Añadir `gallery` a `src/content.config.ts` y sus casos a `tests/content.config.test.ts`.
2. **Carrusel sin JavaScript.** Crear `src/components/sections/project/Gallery.astro`: lista horizontal con `scroll-snap`, caja 2.1:1, `object-contain` sobre fondo `surface`, imágenes con `astro:assets`, la primera con carga inmediata y el resto diferida. Usarlo en `ProjectDetailPage.astro` cuando `gallery` no esté vacío.
3. **Controles.** Añadir los textos a `ui.ts`, y los botones (mínimo 44 × 44 px) y el contador, visibles solo con `[@media(scripting:enabled)]`.
4. **Script.** Un `<script>` en el componente que mueve la lista, actualiza el contador y desactiva los botones en los extremos. El desplazamiento es inmediato con `prefers-reduced-motion`.
5. **Contenido.** Cargar `gallery` en los 7 proyectos, en `es/` y `en/`, con todas las capturas de su carpeta salvo la portada. Escribir cada `alt` mirando la imagen y describiendo solo lo que se ve.
6. **Plantilla y documentación.** Documentar `gallery` en `_plantilla.md`, describir el carrusel en `DESIGN.md` y añadir su script a la lista de `AGENTS.md`.

| Proyecto     | Carpeta                   | Imágenes en `gallery` |
| ------------ | ------------------------- | --------------------- |
| `proyecto-1` | `inbus-app`               | 5                     |
| `proyecto-2` | `bill-app-comtech`        | 4                     |
| `proyecto-3` | `epic-travel-web-page`    | 4                     |
| `proyecto-4` | `ise-ltda`                | 2                     |
| `proyecto-5` | `marker-react-native`     | 9                     |
| `proyecto-6` | `modern-vision`           | 5                     |
| `proyecto-7` | `mythrils-clinic-project` | 15                    |

## Criterios de aceptación

- [x] `pnpm lint`, `pnpm check`, `pnpm test` y `pnpm build` pasan.
- [x] Un proyecto sin `gallery` genera el mismo detalle que antes.
- [x] Una entrada sin `src` o sin `alt` hace fallar el build.
- [x] Los 7 proyectos muestran el carrusel en es y en, con la portada primero y el número de imágenes de la tabla más una.
- [x] Los botones avanzan y retroceden, y se desactivan en los extremos.
- [x] El contador coincide con la imagen visible, también al deslizar.
- [x] La altura de la página no cambia al pasar de imagen.
- [x] Las capturas verticales de `proyecto-5` se ven completas y centradas.
- [x] Los botones se alcanzan con Tab, se activan con Enter y Espacio, muestran foco visible y tienen nombre accesible en el idioma de la página.
- [x] A 360, 390, 768 y 1280 px no hay scroll horizontal en la página.
- [x] Sin JavaScript se pueden ver todas las imágenes y no aparecen botones ni contador.
- [x] Con `prefers-reduced-motion`, el cambio de imagen no se anima.
- [x] Las tarjetas del Home y del listado no cambian.
- [x] Ningún componente contiene colores hexadecimales.

## Decisiones

- **Sí:** carrusel solo en el detalle. **No:** en las tarjetas, porque toda la tarjeta es un enlace.
- **Sí:** ocupa el lugar de la portada. **No:** sección "Capturas" aparte.
- **Sí:** lista explícita en el `.md`, para elegir orden y textos. **No:** leer la carpeta automáticamente.
- **Sí:** la portada es la primera imagen, sin repetirla en `gallery`.
- **Sí:** flechas, contador y deslizamiento. **No:** miniaturas (ocupan mucho) ni puntos (no caben con 16 imágenes).
- **Sí:** caja 2.1:1 sin recorte, la proporción de casi todas las capturas. **No:** caja más alta en móvil.
- **Sí:** `scroll-snap` nativo más un script pequeño. **No:** librería de carrusel.
- **Sí:** sin vuelta del final al principio; los botones desactivados indican los extremos.
- **No:** avance automático.
- **No:** validar que `gallery` coincida entre idiomas. Se trata como `cover` y `stack`.
- **No:** ampliar imágenes. Va en otro spec.

## Riesgos

| Riesgo                                                                 | Mitigación                                                       |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Las capturas verticales quedan pequeñas en móvil (unos 170 px de alto) | Se acepta; la vista ampliada queda para otro spec.               |
| Alguna captura muestra datos confidenciales de una empresa             | Revisar las imágenes al cargarlas y avisar antes de publicarlas. |
| `proyecto-7` carga 16 imágenes                                         | Carga diferida en todas menos la primera.                        |

## Qué **no** está en este spec

- Vista ampliada de las imágenes.
- Carrusel en las tarjetas.
- Avance automático, miniaturas, pies de imagen y vídeo.

Cada uno, si se aborda, va en su propio spec.
