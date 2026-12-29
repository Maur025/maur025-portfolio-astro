---
name: Portafolio maur025 · Noche lo-fi
description: La habitación de noche, con objetos de videojuego que se pueden tocar.
colors:
  bg: "#1a1430"
  bg-alt: "#150f29"
  bg-deep: "#120e22"
  surface: "#2a2150"
  surface-bar: "#221a44"
  border: "#3d3270"
  border-control: "#7063b0"
  wood: "#4a3d85"
  primary: "#6c4ae6"
  warm: "#ffb547"
  interactive: "#3dd9c5"
  interactive-hover: "#8ef0e3"
  text: "#ede9fe"
  text-muted: "#b3a9db"
  paper: "#f4efe6"
  paper-text: "#2a2150"
  paper-accent: "#5a4a9e"
  scene-edge: "#0e0b1c"
  scene-floor: "#3a2f66"
  scene-wall-right: "#251c48"
  scene-dark: "#1f1840"
  plant: "#2e8c7e"
  plant-light: "#3aa593"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1.1
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  chip: "6px"
  control: "10px"
  button: "12px"
  panel: "14px"
  card: "16px"
  poster: "20px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "96px"
  gutter-mobile: "20px"
  gutter: "32px"
components:
  button-primary:
    backgroundColor: "{colors.interactive}"
    textColor: "{colors.bg}"
    rounded: "{rounded.button}"
    padding: "14px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.interactive-hover}"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "14px 22px"
    height: "48px"
  button-outline:
    textColor: "{colors.interactive}"
    rounded: "{rounded.button}"
    padding: "14px 22px"
    height: "48px"
  chip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.chip}"
    padding: "4px 8px"
  window:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-text}"
    rounded: "{rounded.sm}"
    padding: "32px"
  spine:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text}"
    width: "62px"
  nav-link:
    textColor: "{colors.text}"
    padding: "0 14px"
    height: "44px"
---

# Design System: Portafolio maur025 · Noche lo-fi

## Overview

**Creative North Star: "La habitación de noche"**

La web es el mismo cuarto que la escena 3D, visto como página. Las paredes son índigo, la lámpara es ámbar y cada componente importante es un objeto de la habitación: la pantalla de la laptop (proyectos), las hojas del escritorio (perfil, experiencia, certificados), el estante de libros (skills). El carácter es lúdico, de videojuego: una ficha de personaje con barras de stats, libros que se eligen y suben, un cuarto que se podrá explorar.

El juego vive en los objetos, no en la interfaz. La navegación, los botones, los textos y la jerarquía son convencionales, para que un reclutador identifique el perfil y llegue al CV o al contacto sin aprender nada.

Se rechaza: la estética terminal o hacker (verde sobre negro, efecto de máquina de escribir, todo en monoespaciada), el neón y el glassmorphism (brillos, cristal difuminado, cyberpunk) y el portafolio SaaS genérico (degradados morados, rejillas de tarjetas idénticas con icono, cifras grandes de relleno). Tampoco hay modo claro en la v1.

**Key Characteristics:**

- Nocturno y cálido: índigo de fondo, ámbar como luz.
- Cada contenedor con personalidad sale de un objeto del cuarto.
- Juego en los objetos, convención en la interfaz.
- Plano por defecto; solo el papel flota.
- El cian indica lo que se puede tocar.

## Colors

Una noche índigo en capas, con una luz cálida y un único color de interacción. Los nombres de token describen función, nunca tono.

### Primary

- **Lomo violeta** (`primary`): los libros del estante, el lomo del libro abierto, nodos destacados de arquitectura y puntos de la línea de tiempo. Sobre `bg` da cerca de 3,2:1, así que sirve para superficies y UI, no para texto pequeño; el texto claro sobre él supera 4,5:1.

### Secondary

- **Cian interactivo** (`interactive`, `interactive-hover`): enlaces, botón primario, anillo de foco, borde de tarjeta al pasar el cursor y libro seleccionado.

### Tertiary

- **Ámbar de lámpara** (`warm`): el rol en el hero, categoría en la barra de la ventana, periodos y valores de métricas.

### Neutral

- **Noche índigo** (`bg`): fondo de la página, chips y círculos de monograma.
- **Noche de estante** (`bg-alt`) y **Noche profunda** (`bg-deep`): sección alterna del estante; marco del póster y del diagrama.
- **Pared** (`surface`) y **Barra de ventana** (`surface-bar`): paneles, tarjetas y barra de título.
- **Canto** (`border`): bordes de contenedores y divisores.
- **Canto de control** (`border-control`): bordes de botones y controles (3:1).
- **Madera** (`wood`): la tabla del estante.
- **Luz de luna** (`text`) y **Penumbra** (`text-muted`): texto principal y secundario.
- **Papel de escritorio** (`paper`), **Tinta** (`paper-text`) y **Tinta violeta** (`paper-accent`): las hojas y el libro abierto.

Los colores `scene-*` y `plant*` son solo de la ilustración de la habitación.

### Named Rules

**The Cian Toca Rule.** El cian significa «esto se puede tocar». No decora. Las excepciones actuales son el monograma de skill y el punto del empleo actual.

**The Lámpara Rule.** El ámbar solo destaca: etiquetas, datos de contexto y marcas. Nunca es fondo de un bloque ni color de un control.

**The Papel Rule.** Sobre `paper` el texto usa `paper-text` y `paper-accent`; el ámbar, el cian y `text-muted` no dan contraste suficiente ahí.

## Typography

**Display Font:** Space Grotesk (con sans-serif)
**Body Font:** Inter (con sans-serif)
**Label/Mono Font:** JetBrains Mono (con monospace)

**Character:** Space Grotesk da voz propia a títulos y lomos; Inter se ocupa de leer; JetBrains Mono marca etiquetas, stack y datos de ficha, como la interfaz de un objeto del cuarto. Las tres se sirven desde el propio dominio con la Fonts API de Astro.

### Hierarchy

- **Display** (700, 3rem, 1.05, -0.02em; 2.5rem en móvil): nombre en el hero. El título de un proyecto llega a 3.5rem desde `md`.
- **Headline** (500, 2.5rem, 1.1; 1.75rem en móvil, salvo en el detalle de proyecto): títulos de sección y de página. Dentro de un proyecto baja a 2rem en 700.
- **Title** (700, 1.375rem, 1.3): empresas, certificados y puestos. En las tarjetas de proyecto se ve en 500.
- **Body** (400, 1rem, 1.6): texto de lectura; 1.125rem en la frase del hero. La medida se limita a unos 620 a 760px.
- **Label** (400, 0.875rem y 0.75rem, 1.5): etiquetas, chips, barras de ventana, migas y pie.

### Named Rules

**The Sin Antetítulo Rule.** Ningún título lleva encima una etiqueta, número de sección ni categoría; los datos van debajo.

**The Mono Etiqueta Rule.** La monoespaciada es para etiquetas y datos cortos. Nunca para párrafos.

## Layout

Contenedor centrado de 1200px con margen lateral de 20px en móvil y 32px desde `md`. Las composiciones de dos columnas usan `flex-wrap` con bases en `flex` (300 y 600px en el hero), de modo que se apilan solas sin puntos de corte. Las rejillas usan `auto-fit` o `auto-fill` con mínimos de 200 a 320px.

Los puntos de corte son los de Tailwind: `md` (48rem) cambia el home y la navegación; `lg` (64rem) convierte el panel de skills en columna fija de 340px. Las secciones respiran con 96px en escritorio y 40px en móvil; las páginas interiores abren con 48px y cierran con 96px (32px y 40px en móvil; el detalle de proyecto aún no).

En el home móvil el contenido se recorta, no se encoge: se ocultan portadas de las tarjetas, hojas de experiencia y certificados, y parte de la ficha. Las páginas interiores conservan todo el contenido, aunque los proyectos y los certificados se muestran por páginas, y lo compactan: libros pequeños, hojas con menos padding, títulos de certificado a dos líneas (también en escritorio, con todas las hojas del mismo alto) y la ficha completa con las barras bajo la foto.

## Elevation & Depth

El sistema es plano. La profundidad se construye con tonos (`bg-deep`, `bg`, `surface`) y bordes de 1px. Solo proyecta sombra lo que en el cuarto es un objeto de papel.

### Shadow Vocabulary

- **Hoja** (`box-shadow: 0 12px 28px rgba(0,0,0,0.35)`): hojas del escritorio.
- **Libro abierto** (`box-shadow: 0 22px 48px rgba(0,0,0,0.4)`): ficha de detalle de un skill.
- **Volumen del lomo** (`box-shadow: inset -6px 0 0 rgba(0,0,0,0.18)`): sombra interior que da grosor al libro.

### Named Rules

**The Solo el Papel Flota Rule.** Tarjetas, ventanas y paneles no llevan sombra, ni en reposo ni al pasar el cursor. Responden cambiando el color del borde.

## Shapes

Cada radio corresponde a un objeto. El papel es casi recto (4px), los chips 6px, los controles de navegación móvil 10px, los botones 12px, los paneles de contenido 14px, las ventanas 16px y el marco del póster 20px. El radio completo es de la píldora de navegación y de sus segmentos. Los lomos son redondeados arriba (6px) y casi rectos abajo (2px). El círculo queda para monogramas, niveles y barras de stats.

Los bordes son de 1px en contenedores y de 1.5px en botones y cajas sobre papel. La inclinación de ±1.2° es exclusiva de las hojas.

## Motion

El movimiento explica un cambio de estado; no decora. Dura entre 150 y 250ms, con salida suave y sin rebotes.

- **Color:** enlaces y bordes cambian en 150ms.
- **Cambio de página:** fundido de 200ms (View Transitions entre documentos, sin JavaScript). Desde `md`, el subrayado de la navegación se desliza al enlace nuevo. Sin soporte del navegador, el cambio es directo.
- **Abrir y cerrar:** el menú móvil y las hojas de certificado crecen en altura; el panel de skills entra y sale desde abajo; la ficha nueva aparece con un fundido.
- **Aparición por scroll (solo Home):** proyectos, skills y sobre mí entran una sola vez con un fundido de 250ms; desde `md`, además suben 16px. Lo que ya está en pantalla al abrir no se anima.
- **Píldora de navegación:** baja 12px desde arriba con fundido en 200ms, sin rebote; la salida es inversa. Si la página se abre ya desplazada, aparece sin animación.
- Nada se anima al cargar la página.
- Con `prefers-reduced-motion` no hay transiciones ni fundidos: la regla global de `global.css` las anula, y las animaciones hechas con JavaScript deben comprobarlo por su cuenta.

## Components

Objetos del cuarto con comportamiento de interfaz convencional.

### Buttons

Sólidos, amables y fáciles de tocar.

- **Shape:** esquinas de 12px, altura mínima de 48px, padding 14px 22px, Inter 600 a 1rem. Iconos SVG de trazo de 2px; las marcas (GitHub, LinkedIn) usan su icono relleno de Simple Icons, en el color del texto.
- **Primary:** fondo `interactive`, texto `bg`; al pasar el cursor, `interactive-hover`.
- **Secondary:** borde `border-control` de 1.5px, texto `text`; el borde pasa a `interactive`.
- **Outline:** borde y texto `interactive`; el texto pasa a `interactive-hover`.
- **Focus:** anillo de 2px `interactive` con separación de 3px, común a todo lo clicable.
- **Disabled:** opacidad 50% y cursor `not-allowed`, sin hover.
- **Descargando (solo el CV):** un spinner `interactive` sustituye al contenido sin cambiar el tamaño del botón, con cursor `progress` y sin admitir otro clic. Con `prefers-reduced-motion`, puntos suspensivos fijos. Dura lo que tarda el archivo en llegar, 500ms como mínimo; sin JavaScript es un enlace normal.

### Chips

- **Style:** fondo `bg`, borde `border`, radio 6px, mono 0.75rem, padding 4px 8px.
- **State:** informativos; no son clicables.

### Cards / Containers

- **Window (proyectos):** fondo `surface`, borde `border`, radio 16px, barra `surface-bar` con `slug.app` y categoría en ámbar. Portada 16:9. Toda la tarjeta es clicable y el borde pasa a `interactive`.
- **Sheet (hojas):** papel claro, radio 4px, padding 32px (22px en la ficha móvil), sombra e inclinación opcional.
- **Paneles de contenido:** fondo `surface`, borde `border`, radio 14px o 16px, padding de 20 a 24px.

### Navigation

Barra sin fondo propio con borde inferior. Usuario en mono 600, enlaces en `text` con 44px de alto; el actual va en `interactive` con subrayado de 2px. Selector ES/EN segmentado (radio 8px, activo sobre `surface`). En móvil: idioma y menú como controles de 44px con radio 10px, y enlaces apilados. Sin JavaScript el menú queda visible.

Con el scroll, la navegación sigue a mano de una forma por ancho:

- **Móvil (menos de `md`):** la misma barra queda fija arriba con fondo `bg`. Solo con JavaScript activo, porque sin él el menú está siempre desplegado.
- **Escritorio (desde `md`):** mientras la barra está fuera de la pantalla, una píldora centrada a 12px del borde superior ofrece Inicio, Proyectos, Sobre mí y Habilidades, solo en texto. Fondo `surface-bar` opaco, borde `border-control`, 4px de relleno, sin sombra ni desenfoque; enlaces en `text` de 44px de alto, y el actual como segmento `surface` con texto `interactive`. Sin idioma, CV ni logotipo.

Ambas usan la capa 30, por encima del panel de skills (10) y de la hoja abierta (20), y por debajo de «Saltar al contenido» (40). No aparecen al imprimir.

### Spine (libro del estante)

Lomo violeta (alterna `primary` y `paper-accent`) de 62px de ancho (46px compacto) y altura variable, con logo en círculo y nombre vertical. Al pasar el cursor sube 4px; seleccionado sube 10px y lleva contorno cian. El logo es de Simple Icons, monocromo en el color del texto del círculo; si la skill no tiene icono, se muestra su monograma.

### Ficha de personaje (signature)

Una hoja con foto de borde `paper-text`, nombre, campos tipo ficha y barras de stats de 8px en `paper-accent`. Tiene versión resumida (home) y completa (sobre mí). Es la pieza más «de juego» de la web.

### Hoja de certificado que se abre

En "Sobre mí", una hoja con el título cortado lleva una flecha `paper-accent` en la esquina inferior derecha; toda la hoja es clicable. Al abrirse crece hacia abajo por encima de las vecinas, sin mover la rejilla, y la flecha gira hacia arriba (sin animación con `prefers-reduced-motion`). Solo hay una abierta; se cierra al tocarla otra vez, al tocar fuera, con Esc, al cambiar el ancho o al cambiar de página. El anillo de foco rodea la hoja completa. Las hojas cuyo título cabe no tienen flecha ni responden. Sin JavaScript los títulos se muestran completos.

### Carrusel de capturas

En el detalle de un proyecto con `gallery` ocupa el lugar de la portada, que pasa a ser su primera imagen. Caja 2.1:1 con fondo `surface`, borde `border` y radio 16px; cada captura se ve completa, sin recorte. Debajo, el contador (`2 / 6`) en mono `text-muted` a la izquierda y dos botones de flecha de 44px (borde `border-control`, radio 12px) a la derecha; en los extremos el botón se desactiva sin perder el foco, porque no hay vuelta del final al principio. También se desliza con el dedo, el trackpad o las flechas del teclado. El desplazamiento es suave, e inmediato con `prefers-reduced-motion`. No avanza solo ni lleva miniaturas o puntos. Con una sola imagen no hay controles; sin JavaScript queda el desplazamiento horizontal.

### Paginación

La lista de proyectos muestra 4 elementos por página (9 desde `md`) y la de certificados, 4 (8 desde `md`): filas completas al ancho máximo. Debajo van los mismos controles del carrusel de capturas, con el contador (`1 / 2`) a la izquierda y las dos flechas a la derecha; no hay botones numerados ni «Ver más». Si la lista cabe en una página a ese ancho, no hay controles. Al cambiar de página, el scroll sube al inicio de la lista solo si quedó arriba de la pantalla o bajo el navbar, con suavidad o de inmediato con `prefers-reduced-motion`. Las rejillas paginadas usan `auto-fill`, para que una última página incompleta no estire sus elementos. Sin JavaScript se ven las listas completas.

### Libro abierto (signature)

Panel de papel con lomo violeta de 18px. En escritorio queda fijo junto a los estantes; en móvil entra como panel inferior de hasta 55dvh con botón de cierre.

## Do's and Don'ts

### Do:

- **Do** tomar los colores de los tokens de `src/styles/global.css`.
- **Do** dar a cada componente nuevo con personalidad un objeto del cuarto como referencia.
- **Do** reservar `interactive` para lo clicable y `warm` para destacar.
- **Do** mantener 4,5:1 en texto, 3:1 en títulos grandes y UI, y controles de 44px o más.
- **Do** respetar `prefers-reduced-motion` en cualquier movimiento nuevo.
- **Do** mostrar lo que falta como pendiente, sin inventar datos.

### Don't:

- **Don't** usar estética terminal o hacker: verde sobre negro, efecto de máquina de escribir o párrafos en monoespaciada.
- **Don't** usar neón, brillos, cristal difuminado ni estética cyberpunk.
- **Don't** caer en el portafolio SaaS genérico: degradados morados, tarjetas idénticas con icono o cifras de relleno.
- **Don't** añadir sombras a tarjetas, ventanas o paneles.
- **Don't** llevar el lenguaje de juego a la navegación, los botones o los textos.
- **Don't** añadir un modo claro en la v1.
