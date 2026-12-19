# Portafolio: decisiones de diseño (escena 3D)

> Resumen para retomar la planificación. Estado: **diseño 3D cerrado**; siguiente paso: **planificar la página web** a partir de estas decisiones.
> Documento complementario: `prompt_blender_habitacion.md` (especificación completa de los modelos para el script de Blender).

---

## 1. Visión general

- Sitio en **Astro** (por el SEO). El **home es una habitación 3D interactiva** (Three.js), el corazón del portafolio.
- Además del 3D: **páginas de detalle en HTML** (proyectos, sobre mí, skills...) para el SEO y para quien quiera ir al grano.
- **Versión simple** del contenido, accesible siempre desde escritorio y por defecto en móvil.
- **Un solo origen de datos** (Content Collections de Astro) alimenta tres salidas: los paneles del 3D, las páginas de detalle y el **CV en PDF**.
- La escena 3D **no contiene datos**: solo sabe que "este objeto abre la sección X".
- Principio de armonía: **el lenguaje visual sale de la habitación** y la web lo hereda (misma paleta, tipografía y componentes).

---

## 2. La habitación

### Formato
- **Diorama** de **3,5 × 3,5 m** con **2 paredes** (fondo e izquierda) y suelo con canto visible.
- **Cámara fija en vista 3/4** desde la esquina frontal derecha. Navegación **point-and-click**: al hacer clic en un objeto, la cámara se acerca con una transición a una posición predefinida (`cam_<id>`).
- Distribución: escritorio y ventana en la pared del fondo; mueble con la impresora a la izquierda del escritorio; planta en la esquina; estante en la pared izquierda; alfombra al centro con la silla frente al escritorio.

### Mapa de objetos

| Objeto | Contenido / función | Interacción |
|---|---|---|
| **Laptop** | Proyectos (admite muchos) | La cámara se acerca; la pantalla muestra una UI tipo sistema operativo |
| **Hojas del escritorio** | Perfil tipo ficha de videojuego + experiencia laboral + certificados / mención profesional | La hoja se acerca y se lee |
| **Estante de libros** | Skills y tecnologías | **Logo en el lomo** (visible de lejos); al hacer clic, el libro sale y se abre con el detalle |
| **Impresora** | Descargar el CV en PDF | Animación de una hoja saliendo + descarga |
| **Lámpara de escritorio** | Encender y apagar la luz | Cambia la iluminación de toda la escena |
| Ventana | Luz de luna (ambiente nocturno) | Decorativa |
| Planta, alfombra, mouse, mousepad, taza | Ambientación (la taza es un guiño a Java) | Decorativos |
| Silla giratoria | — | Interacción **para más adelante** |

- Libros iniciales: **Java, TypeScript, Python y Rust**, en el nivel 2 del estante. El resto del estante queda libre para crecer.
- Las tapas de los libros comparten el morado de la paleta; **el logo identifica la tecnología** (no se usan los colores de cada marca).
- **Descartado:** cuadros con pósters o certificados en la pared (esa información pasa a las hojas). Sonido: fuera de la v1.

### Contenido dentro del 3D (inmersión)
- El contenido se muestra **dentro de la escena**, sobre superficies del mundo (pantalla, hoja, página del libro), usando **HTML real proyectado en 3D (CSS3DRenderer)**.
- Ventajas: texto nítido y seleccionable, accesible, y **comparte tokens y componentes con la web**.
- Limitación conocida: el HTML no se oculta bien detrás de objetos WebGL. Se mitiga porque la cámara se acerca hasta que la superficie ocupa la vista.

---

## 3. Paleta: opción A "Noche lo-fi"

| Token semántico | Hex | Uso |
|---|---|---|
| `bg` | `#1A1430` | Fondo web, sombras de la escena |
| `surface` | `#2A2150` | Paneles, paredes |
| `primary` | `#7C5CFF` | Morado principal |
| `warm` | `#FFB547` | Luz de la lámpara, acentos cálidos |
| `interactive` | `#3DD9C5` | **Todo lo clicable**: hover, botones, enlaces, contornos 3D |
| `text` | `#EDE9FE` | Texto claro |

- Narrativa: lámpara apagada = morado frío; al encenderla aparece la calidez ámbar. El **cian significa "se puede tocar"** tanto en el 3D como en la web.
- Proporción 60-30-10: morados oscuros / morado medio y neutros / acentos ámbar y cian.
- **Intercambiable:** un único archivo `theme/tokens.ts` con nombres por **función** (nunca por color). De ahí salen:
  - Web: variables CSS (`--color-interactive`...).
  - 3D: registro de materiales → `material.color.set(token)` (Three.js convierte de sRGB a lineal).
- Se amplía con **tokens de escena** (`scene.wood`, `scene.floor`, etc.) en el mismo archivo.
- Nota: la iluminación y el tone mapping alteran los colores en 3D → **ajustar mirando la escena**, no solo copiando los hex.

---

## 4. Modelos 3D: generados con un script de Python para Blender

- Generados de forma procedural con un script `bpy`, **intercambiables** después por modelos hechos a mano (se conservan si el resultado es bueno).
- **Un GLB por objeto** + `room.glb` (suelo, paredes, anclas y cámaras). Script con una función por modelo, regenerable de a uno (`--only <id>`).
- Low-poly con bisel pequeño; **materiales planos sin texturas, nombrados por función** (`mat_wood`, `mat_accent_primary`...), para que el código aplique los tokens. Toda la escena por debajo de 50k triángulos.

### Contrato de nombres (el código busca por nombre, nunca por geometría)

| Prefijo | Significado |
|---|---|
| `obj_` | Raíz del modelo |
| `part_` | Pieza animable (tapa de la laptop, asiento, tapa del libro, hoja de la impresora...) |
| `surface_` | Plano exacto (UV de 0 a 1) donde se monta el HTML: `surface_screen` (16:10), `surface_sheet`, `surface_spine`, `surface_page` |
| `hit_` | Caja invisible para detectar clics (más barata y fácil de acertar) |
| `anchor_` | Empty donde se coloca un objeto (jerárquico: la habitación → el escritorio → la laptop) |
| `cam_` / `cam_<id>_target` | Posición de la cámara y punto al que mira |
| `light_` | Origen de una luz (`light_lamp`, `light_window`) |

- Pivotes: en la base del objeto; las piezas que rotan, en su eje (bisagra, lomo, eje de la silla).
- Unión en código mediante `scene.config.ts`: `{ id, model, anchor, camera, section, interactive }`.
- Modelos de IA (Meshy, Tripo, Hunyuan 3D...) **solo para decoración**: traen texturas con el color pintado y fusionan las piezas.

---

## 5. Carga, móvil y accesibilidad

### Secuencia de carga
1. **Imagen póster** prerenderizada (habitación con la lámpara apagada) visible al instante, con un indicador de progreso.
2. Fundido de la imagen al canvas 3D, idéntico.
3. La lámpara **parpadea y se enciende** → comienza la interacción.
- La misma imagen sirve como **hero de la versión simple** e **imagen Open Graph**.

### Móvil y rendimiento
- Móvil: **versión simple por defecto**, con un botón "Explorar en 3D".
- Revisión de capacidades antes de cargar (WebGL2, núcleos de CPU, memoria si el navegador la expone) → aviso si el dispositivo es limitado, sin bloquear.
- Niveles de calidad (*pixel ratio* limitado y sin sombras en móvil). Respetar `prefers-reduced-motion`. Recordar la elección del usuario.
- Escritorio: **enlace visible a la versión simple**.
- **Botón de descarga del CV fuera del 3D**, siempre a un clic (además de la impresora).

---

## 6. Pendiente

### Del 3D (se decide al implementar)
- Técnica de iluminación de la lámpara: **dos lightmaps horneados con fundido** (se ve mejor) o **luces en tiempo real** (más simples, más costosas en móvil).
- Stack de la isla 3D: **Three.js puro** o **React Three Fiber** dentro de Astro.
- Detalle de las animaciones de cada objeto.

### Preguntas abiertas para planificar la web
1. **Público e idioma:** ¿reclutadores locales, remotos, freelance? ¿Español, inglés o ambos? (Si son ambos, la estructura i18n se define desde el inicio).
2. **Identidad:** ¿nombre real y foto, o alias y avatar?
3. **Secciones y páginas de detalle:** cuáles son imprescindibles (sobre mí, proyectos, skills, experiencia, blog, contacto).
4. **Proyectos:** ¿cuántos hay hoy? ¿Caso de estudio completo (problema, decisiones, arquitectura) o tarjeta con enlaces?
5. **Fuente de datos:** Content Collections en Markdown/JSON vs `resume.json` (JSON Resume) vs CMS headless.
6. **Estilo de la web:** tipografía, referencias, cómo se traslada la estética de la habitación a las páginas HTML.
7. **Extras:** formulario de contacto (necesita backend o un servicio), analíticas, blog.
8. **Hosting y dominio:** Vercel / Netlify / Cloudflare Pages; dominio (posible beneficio del GitHub Student Pack).
9. **Tiempos:** ¿fecha objetivo o MVP mínimo publicable?
