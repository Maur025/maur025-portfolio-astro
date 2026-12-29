---
# PLANTILLA DE PROYECTO (no se publica porque su nombre empieza por "_")
#
# Cómo crear un proyecto:
#   1. Copia este archivo dos veces, con el MISMO nombre en ambas carpetas:
#        src/content/projects/es/mi-proyecto.md
#        src/content/projects/en/mi-proyecto.md
#      El nombre del archivo es la URL: /proyectos/mi-proyecto y
#      /en/projects/mi-proyecto. Usa minúsculas, sin espacios ni tildes, y un
#      nombre que describa el proyecto. Si lo cambias después, añade las
#      redirecciones 301 en public/_redirects.
#   2. Escribe los textos en el idioma de cada carpeta.
#   3. Rellena los campos obligatorios y descomenta (quita el "#") solo los
#      opcionales que quieras mostrar. Lo que no pongas, no aparece.
#
# Si falta una de las dos traducciones, el build falla.

# ─── OBLIGATORIOS ────────────────────────────────────────────────
title: "[Nombre del proyecto]"
# Máximo 160 caracteres. Se usa en la tarjeta, el detalle y como meta description.
summary: "[Qué problema resuelve y para quién]"
# Uno de: work | personal | case-study | course
category: personal

# ─── OPCIONALES ──────────────────────────────────────────────────
# Los campos de este bloque que no se traducen (featured, order, stack, cover,
# gallery, repo, demo, year) conviene que sean iguales en es/ y en/.

# Muestra el proyecto en el Home (máximo 3). Debe coincidir en es/ y en/.
# featured: true

# Título para buscadores y enlaces compartidos (máximo 50 caracteres; se le
# añade "· Mauro Moya"). Sin él se usa title. Tradúcelo en cada idioma.
# metaTitle: "[Nombre: qué es]"

# Posición en el listado (menor = antes). Sin order, va al final, por título.
# order: 1

# Ids de src/data/skills.json:
#   skill-01 Java          skill-02 TypeScript     skill-11 Python
#   skill-12 Rust          skill-14 SQL            skill-03 Spring Boot
#   skill-04 Express.js    skill-13 NestJS         skill-15 React
#   skill-16 Angular       skill-17 Next.js        skill-18 Astro
#   skill-05 Docker        skill-06 Git            skill-19 GitHub Actions
#   skill-20 Claude Code   skill-21 Postman        skill-07 Junit
#   skill-08 Vitest        skill-09 Jest           skill-10 Playwright
# stack:
#   - skill-01
#   - skill-03

# Captura: guarda la imagen en src/assets/ y pon su ruta relativa a es/ o en/.
# Se recorta a 16:9 en la tarjeta y a 21:9 en el detalle (con gallery, ver abajo,
# se muestra completa).
# También es la imagen al compartir el enlace, recortada a la proporción de
# 1200 × 630 sin ampliarla. Si no alcanza para 600 × 315, es un SVG (como
# placeholder-cover.svg) o no hay cover, se comparte la imagen general del sitio.
# cover: ../../../assets/mi-proyecto.png

# Más capturas: el detalle las muestra en un carrusel, después de la portada y en
# este orden, cada una completa en una caja 2.1:1. No repitas aquí la portada.
# "src" y "alt" son obligatorios; escribe "alt" en el idioma de la carpeta,
# describiendo lo que se ve. Antes de publicar, revisa que ninguna captura
# muestre datos confidenciales.
# gallery:
#   - src: ../../../assets/mi-proyecto-login.png
#     alt: "[Qué se ve en la captura]"

# URLs completas, con https://
# repo: https://github.com/usuario/repositorio
# demo: https://ejemplo.com

# year: 2026
# role: "[Backend / Full stack]"
# duration: "[X meses]"
# team: "[Solo / N personas]"

# Sección "Decisiones". La descripción es opcional.
# decisions:
#   - title: "[Decisión de arquitectura]"
#     description: "[Qué opciones había, cuál elegiste y qué sacrificaste]"
#   - title: "[Otra decisión]"

# Sección "Arquitectura": cajas unidas por flechas, en este orden.
# Solo "name" es obligatorio; "highlight: true" resalta la caja.
# architecture:
#   nodes:
#     - name: "[Cliente]"
#       tech: "[web]"
#     - name: "[API]"
#       tech: "[framework]"
#       highlight: true
#     - name: "[Base de datos]"
#   caption: "[Pie del diagrama]"

# Sección "Resultado y aprendizajes": aparece si hay metrics o learnings.
# metrics:
#   - value: "[40 %]"
#     label: "[qué mide]"
# learnings: "[Qué aprendiste y qué harías distinto]"

# ─── CUERPO ──────────────────────────────────────────────────────
# El texto largo (opcional) va en Markdown DEBAJO de la línea "---" final.
# Empieza cada sección con "## ", por ejemplo "## El problema".
# Con dos o más secciones en la página aparece el índice "En esta página".
---
