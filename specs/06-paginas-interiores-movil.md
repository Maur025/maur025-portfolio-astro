# SPEC 06 — Versión móvil de Sobre mí, Habilidades y Proyectos

> **Status:** Implementado
> **Depends on:** SPEC 02, SPEC 03, SPEC 04, SPEC 05
> **Date:** 2026-12-23
> **Objective:** Llevar `/sobre-mi`, `/habilidades` y `/proyectos` (es y en) al lenguaje móvil del Home, sin cambiar el diseño desde 768 px.

## Por qué existe este spec

El SPEC 05 dejó fuera las páginas interiores. A 390 px no alineaban con el header y el footer (margen de 32 px frente a 20), usaban títulos de 40 px y eran muy largas.

## Alcance

**Dentro** (todo por debajo de `md`, 768 px):

- **Las tres páginas:** margen lateral de 20 px, `h1` y `h2` de 28 px, unos 40 px entre secciones.
- **Proyectos:** menos separación entre tarjetas. Las portadas se mantienen.
- **Habilidades:** libros pequeños (los del Home), menos separación entre estantes y panel inferior más ajustado.
- **Sobre mí:** ficha completa compacta (foto pequeña junto a nombre y clase; barras y datos debajo, a todo el ancho), botón de CV a todo el ancho, línea de tiempo más estrecha y certificados en hojas compactas con el título cortado a dos líneas.

**Fuera de alcance:**

- `/proyectos/[slug]`.
- Un mecanismo para leer el título completo de un certificado (hover o toque). Queda para un spec posterior.
- Cambios en textos, datos o cualquier cambio visual desde 768 px.

## Criterios de aceptación

- [x] `pnpm build`, `pnpm test`, `pnpm lint` y `pnpm check` pasan.
- [x] A 360 y 390 px no hay scroll horizontal en las tres páginas, en es y en.
- [x] A 360 y 390 px los enlaces y botones del contenido miden al menos 44 px de alto.
- [x] A 360 y 390 px los nombres caben en sus libros.
- [x] A 390 px el panel de un libro no lo tapa, se cierra con el botón y con Esc, y el foco vuelve al libro.
- [x] `?skill=<id>` abre el panel.
- [x] A 768, 1024 y 1280 px las tres páginas se ven igual que antes.
- [x] El Home se ve igual que antes a 390, 768, 920, 1024 y 1280 px.

## Decisiones

- **Sí:** se mantienen las portadas en `/proyectos`, como decidió el SPEC 05.
- **Sí:** se muestran todos los certificados. **No:** un desplegable "ver todos".
- **Sí:** título de certificado a dos líneas con `…`. El texto completo sigue en el HTML.
- **Sí:** la ficha conserva barras y datos. **No:** la versión resumida del Home.
- **Sí:** libros compactos también en la página de Habilidades. Reemplaza el criterio del SPEC 05 "Los libros de la página de Skills no cambian de tamaño".
