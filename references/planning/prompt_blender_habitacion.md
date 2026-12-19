# Prompt: script de Blender para generar la habitación del portafolio

> Pega todo este documento como prompt. Sustituye `[VERSIÓN]` por tu versión de Blender (Ayuda → Acerca de), porque los parámetros del exportador glTF cambian entre versiones.

---

## Objetivo

Escribe un script de Python para **Blender [VERSIÓN]** (`bpy`) que genere de forma procedural los modelos low-poly de una habitación tipo diorama y exporte cada uno como un **archivo GLB independiente**. Los modelos se cargarán en Three.js, donde el código los busca **por nombre**, así que las convenciones de nombres de abajo son un contrato obligatorio.

Debe ejecutarse así:

```bash
blender --background --python generate_room.py                   # genera todo
blender --background --python generate_room.py -- --only laptop  # regenera solo un modelo
```

---

## 1. Convenciones globales (obligatorias)

### Unidades y ejes
- Metros, escala real.
- Blender con Z arriba; exportar con la opción +Y Up del exportador glTF.
- Aplicar todas las transformaciones antes de exportar (escala 1, rotación 0).

### Pivote (origen)
- Por defecto: **centro de la base** del objeto (el punto que toca el suelo o la superficie donde se apoya).
- Las piezas que rotan llevan el origen **en su eje de rotación** (bisagra, eje vertical, articulación, lomo).

### Nombres (snake_case, inglés)

| Prefijo | Uso |
|---|---|
| `obj_<id>` | Objeto raíz de cada modelo (padre de todo lo demás) |
| `part_<nombre>` | Pieza animable, malla separada e hija de la raíz |
| `surface_<nombre>` | Plano rectangular exacto donde el código montará HTML. **UV de 0 a 1, normal hacia fuera, sin bisel** |
| `hit_<id>` | Caja simple que envuelve el objeto, para detectar clics. Material `mat_hitbox`; el código la hará invisible |
| `anchor_<id>` | Empty (tipo PLAIN_AXES) que marca dónde se coloca otro objeto. Su eje +Y local apunta hacia el frente del objeto que se coloca ahí |
| `cam_<id>` / `cam_<id>_target` | Pareja de empties: posición de la cámara y punto al que mira |
| `light_<id>` | Empty que marca el origen de una luz |

### Materiales
- **Solo color base plano (Principled BSDF), sin texturas ni imágenes.**
- Los materiales se comparten entre modelos y se nombran por su **función**, no por su color. El código reemplazará los colores en tiempo de ejecución; los hex de abajo son solo para previsualizar en Blender.

| Material | Hex de previsualización | Uso |
|---|---|---|
| `mat_wall` | `#2A2150` | Paredes |
| `mat_floor` | `#3A2E5E` | Suelo |
| `mat_floor_edge` | `#1A1430` | Canto del diorama |
| `mat_wood` | `#8A6A58` | Madera clara |
| `mat_wood_dark` | `#4E3A44` | Madera oscura |
| `mat_metal` | `#9A97B0` | Metal |
| `mat_plastic` | `#3B3554` | Plástico oscuro |
| `mat_plastic_light` | `#D8D4E8` | Plástico claro (impresora) |
| `mat_fabric` | `#5A4A8A` | Tela (silla, alfombra) |
| `mat_paper` | `#EDE9FE` | Papel y páginas |
| `mat_screen` | `#0E0B1A` | Pantalla apagada |
| `mat_glass` | `#6B7FD7` | Vidrio de la ventana |
| `mat_plant` | `#3E8E6E` | Hojas |
| `mat_ceramic` | `#C9C2E0` | Taza y maceta |
| `mat_accent_primary` | `#7C5CFF` | Acentos morados (tapas de libros, detalles) |
| `mat_accent_warm` | `#FFB547` | Pantalla de la lámpara |
| `mat_emissive_lamp` | `#FFB547`, emisión 2.0 | Bombilla |
| `mat_hitbox` | `#FF00FF` | Hitboxes |

### Estilo y presupuesto
- Low-poly estilizado: **bisel pequeño** (modificador Bevel, 1–2 segmentos, 3–8 mm según el tamaño) en las aristas de muebles y objetos. Auto smooth / shade by angle de unos 30°.
- No poner bisel en planos `surface_` ni en `hit_`.
- Presupuesto: toda la escena por debajo de 50k triángulos. Muebles 500–2.000; objetos pequeños 100–500.
- Aplicar modificadores al exportar.

### Estructura del script
- Un diccionario `DIMENSIONS` al inicio con todas las medidas, para ajustarlas sin tocar la lógica.
- Una función `build_<id>()` por modelo que construye el objeto en su propia colección partiendo del origen (0,0,0).
- Función `get_or_create_material(name)` para compartir materiales.
- Limpiar la escena al empezar.
- Exportar cada modelo con "selección" a `export/models/<id>.glb`: formato GLB, aplicar modificadores, +Y Up, **sin cámaras ni luces de Blender** (los empties sí se exportan).
- Al final, imprimir un reporte por modelo: número de triángulos y lista de nombres `part_`, `surface_`, `hit_`, `anchor_`, `cam_` y `light_` encontrados, para verificar el contrato.

---

## 2. Distribución de la habitación (room.glb)

Coordenadas de Blender (X derecha, Y fondo, Z arriba). El suelo ocupa X ∈ [0, 3.5] y Y ∈ [0, 3.5]. La cámara principal mira desde la esquina frontal derecha (+X, −Y, alto) hacia la esquina del fondo izquierda.

- **Pared del fondo** (a lo largo de X, en Y = 3.5): aquí van el escritorio y la ventana.
- **Pared izquierda** (a lo largo de Y, en X = 0): aquí va el estante.
- Paredes de 2.6 m de alto y 0.1 m de grosor, construidas **hacia fuera** del suelo (la cara interior coincide con el borde del suelo).
- Suelo con 0.15 m de grosor (`mat_floor` arriba, `mat_floor_edge` en los cantos), para el efecto diorama.
- Rodapié de 0.08 m de alto en ambas paredes (`mat_wood_dark`).
- **Hueco de la ventana** en la pared del fondo: centrado en X = 2.2, ancho 1.2 m, alto 1.1 m, alféizar a Z = 1.05. El hueco se corta en la pared (boolean, y después se aplica).

### Anclas en room.glb (posición en el suelo, el eje +Y del empty mira hacia el frente del mueble)

| Ancla | Posición aprox. (x, y) | Frente mirando hacia |
|---|---|---|
| `anchor_desk` | (2.2, 3.1) | −Y (hacia el centro) |
| `anchor_window` | (2.2, 3.5, z=1.05) en la pared | −Y |
| `anchor_side_cabinet` | (1.15, 3.25) | −Y |
| `anchor_bookshelf` | (0.2, 1.9) | +X |
| `anchor_plant` | (0.35, 3.15) esquina | +X/−Y |
| `anchor_rug` | (1.9, 2.1) | −Y |
| `anchor_chair` | (2.2, 2.55) | +Y (mirando al escritorio) |

### Cámaras en room.glb (empty de posición + empty de objetivo)

| Cámara | Mira hacia |
|---|---|
| `cam_overview` / `cam_overview_target` | Vista general 3/4. Posición aprox. (6.5, −3.0, 4.2), objetivo (1.6, 2.0, 0.9) |
| `cam_laptop` | La pantalla de la laptop, de frente y cerca |
| `cam_papers` | La hoja `surface_sheet` desde arriba, ligeramente inclinada |
| `cam_bookshelf` | El nivel 2 del estante, de frente |
| `cam_printer` | La impresora, de frente y en ángulo |

Coloca las cámaras de acercamiento mirando a las posiciones finales de esos objetos (calculadas a partir de las anclas y las medidas de abajo).

### Luces
- `light_window`: empty fuera de la ventana, apuntando hacia dentro y hacia abajo (luz de luna).

---

## 3. Fichas por modelo

Cada modelo se construye centrado en el origen y con el frente mirando hacia **−Y** (para que, al colocarlo en su ancla, quede orientado correctamente).

### desk (`obj_desk`)
- 1.4 × 0.7 × 0.75 m. Tablero de 0.04 m (`mat_wood`), 4 patas cuadradas de 0.05 m (`mat_wood_dark`).
- `hit_desk`.
- Anclas sobre el tablero (Z = 0.75), relativas al centro del escritorio:
  - `anchor_laptop` (0.0, 0.05)
  - `anchor_mousepad` (0.42, −0.05)
  - `anchor_lamp` (−0.55, 0.2)
  - `anchor_papers` (−0.38, −0.12), ligeramente girada
  - `anchor_mug` (0.58, 0.22)

### laptop (`obj_laptop`)
- Base 0.32 × 0.22 × 0.015 m (`mat_plastic`), con teclado insinuado (rejilla de teclas bajas o un plano rebajado).
- `part_lid`: tapa con el **origen en la bisagra** (borde trasero de la base), abierta unos 105°.
- `surface_screen`: plano **16:10** (unos 0.29 × 0.18 m) sobre la cara interior de la tapa, separado 1 mm, `mat_screen`, hijo de `part_lid`.
- `hit_laptop`.

### mousepad (`obj_mousepad`)
- 0.25 × 0.21 × 0.004 m, esquinas redondeadas, `mat_fabric`.
- Contiene `anchor_mouse` en su centro.

### mouse (`obj_mouse`)
- Unos 0.06 × 0.11 × 0.035 m, forma ovalada simple, `mat_plastic`.

### mug (`obj_mug`)
- Cilindro de unos 0.08 m de diámetro y 0.095 m de alto, con asa, `mat_ceramic`. Hueca por arriba, con un disco interior oscuro como café (`mat_wood_dark`).

### desk_lamp (`obj_desk_lamp`)
- Unos 0.45 m de alto. Base circular (`mat_metal`).
- `part_arm`: brazo articulado con origen en la unión con la base.
- `part_head`: pantalla cónica (`mat_accent_warm` por fuera) con origen en la unión con el brazo.
- `part_bulb`: esfera pequeña con `mat_emissive_lamp` dentro de la pantalla.
- `light_lamp`: empty en el centro de la bombilla, apuntando hacia abajo y hacia el centro del escritorio.
- `hit_desk_lamp`.

### papers (`obj_papers`)
- 3 hojas A4 (0.21 × 0.297 m), grosor mínimo, `mat_paper`, apiladas con pequeñas rotaciones (±4°) y separadas 1 mm.
- La de arriba es `surface_sheet`: plano limpio, sin rotación respecto a la raíz, UV de 0 a 1.
- `hit_papers`.

### side_cabinet (`obj_side_cabinet`)
- Mueble bajo junto al escritorio: 0.5 × 0.4 × 0.6 m, `mat_wood`, con un cajón insinuado.
- Contiene `anchor_printer` encima (Z = 0.6).

### printer (`obj_printer`)
- 0.40 × 0.30 × 0.18 m, `mat_plastic_light`, con detalles en `mat_plastic`.
- Bandeja de salida al frente.
- `part_paper_out`: una hoja (`mat_paper`) escondida dentro de la ranura de salida, con el origen en el borde de la ranura, para animarla saliendo.
- `hit_printer`.

### bookshelf (`obj_bookshelf`)
- 0.9 × 0.3 × 1.8 m, `mat_wood`, con lateral, fondo y 5 tablas horizontales que forman **4 niveles**.
- Un ancla por nivel, en el borde izquierdo de cada tabla y apoyada sobre ella: `anchor_shelf_01` (abajo) a `anchor_shelf_04` (arriba). Guarda el ancho útil del nivel como propiedad personalizada `width` en cada ancla (se exporta como `extras` en el GLB).
- `hit_bookshelf`.

### book (`obj_book`), un solo modelo que el código reutiliza
- 0.04 (lomo) × 0.16 (profundidad) × 0.22 m (alto). De pie, con el lomo mirando hacia −Y.
- `part_cover`: tapa delantera con el **origen en el lomo** (para animar la apertura). `mat_accent_primary`.
- Tapa trasera y lomo fijos, también `mat_accent_primary`.
- `part_pages`: bloque de páginas (`mat_paper`), ligeramente hundido respecto a las tapas.
- `surface_spine`: plano sobre el lomo (unos 0.03 × 0.18 m) para el logo de la tecnología.
- `surface_page`: plano sobre la primera página, visible cuando se abre la tapa.
- `hit_book`.
- Nota: los logos **no se modelan**; el código los aplica sobre `surface_spine`. Se usarán 4 instancias (Java, TypeScript, Python, Rust) en el nivel 2 y el resto del estante queda vacío por ahora.

### chair (`obj_chair`)
- Unos 0.95 m de alto.
- `part_base`: base en estrella de 5 brazos con ruedas simples y pistón central (`mat_metal` / `mat_plastic`), fija.
- `part_seat`: asiento y respaldo (`mat_fabric`) con el **origen en el eje vertical del pistón**, para poder girarla.
- `hit_chair`.

### rug (`obj_rug`)
- 2.0 × 1.4 × 0.01 m, esquinas redondeadas, `mat_fabric`. Un borde interior de otro tono (`mat_accent_primary`) es opcional.

### plant (`obj_plant`)
- Unos 0.6 m de alto. Maceta troncocónica (`mat_ceramic`) y 6–9 hojas low-poly (`mat_plant`) en distintos ángulos. Solo decorativa: sin `hit_`.

### window (`obj_window`)
- Marco de 1.2 × 1.1 m que encaje en el hueco de la pared, `mat_wood_dark`, con una cruz central (4 paneles).
- Vidrio: planos con `mat_glass`.
- Alféizar interior que sobresalga 0.08 m.
- Solo decorativa: sin `hit_`.

---

## 4. Verificación final

Después de exportar, el script debe:
1. Listar los GLB generados con su tamaño en KB.
2. Por modelo, imprimir el número de triángulos y avisar si supera el presupuesto.
3. Comprobar que existen todos los nombres obligatorios de cada ficha (`part_`, `surface_`, `hit_`, `anchor_`, `cam_`, `light_`) y mostrar una advertencia si falta alguno.
