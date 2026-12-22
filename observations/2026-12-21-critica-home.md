# Observaciones de la home (21/12/2026)

Revisión de prueba con `/impeccable critique` sobre `/` y `/en/`, **con el contenido todavía incompleto** (CV, proyectos, certificados y 3D pendientes).

## Puntuación: 20/32 (Aceptable, 62 %)

| Criterio                     | Puntos (0-4) |
| ---------------------------- | ------------ |
| Visibilidad del estado       | 3            |
| Lenguaje del mundo real      | 3            |
| Control y libertad           | 3            |
| Consistencia y estándares    | 2            |
| Prevención de errores        | 2            |
| Reconocer antes que recordar | 3            |
| Estética y minimalismo       | 2            |
| Recuperación de errores      | 2            |

"Flexibilidad y eficiencia" y "Ayuda y documentación" no aplican a este sitio.

**Lo que funciona:** el nombre y el rol se leen enseguida, el estilo del cuarto es propio, no hay scroll horizontal ni errores de consola.

## Depende del contenido pendiente

- [ ] **Alta:** los botones de CV están desactivados en todo el sitio.
- [ ] Los proyectos son "[Proyecto 1/2/3]" y los detalles enlazan a `example.com`.
- [ ] Siguen visibles "[Foto]", certificados de relleno y el año 2000, y los periodos van entre corchetes.
- [ ] "Explorar en 3D" es el botón principal y está desactivado, con un aviso de batería.

## Se puede mejorar ya, de a poco

### Importantes

- [ ] No hay contacto en la primera pantalla: solo está en el pie.
- [ ] En móvil no hay CV en el menú ni en el pie.
- [ ] En móvil se ocultan experiencia, certificados, idiomas y el encabezado de esa sección.
- [ ] El backend no se demuestra: faltan bases de datos y testing en el estante, y en móvil no se ve Spring Boot.
- [ ] Las barras de habilidades blandas ("Agilidad 60") son cifras sin base y parecen notas bajas.

### Medias

- [ ] La experiencia va al final, y el estante de habilidades pesa demasiado.
- [ ] El tagline y "Información general" son genéricos ("grain of sand" suena raro en inglés).
- [ ] "Full Stack" y "Desarrollador Software" contradicen el foco backend.
- [ ] El texto de los lomos no tiene contraste suficiente (3,7:1, debe ser 4,5:1).
- [ ] Los bordes de botones y controles casi no se ven (1,6:1, debe ser 3:1).
- [ ] El correo del pie no parece un enlace.
- [ ] No se nota que los libros se pueden tocar.
- [ ] Los resúmenes de habilidades definen la tecnología, no cuentan tu experiencia.
- [ ] Faltan etiquetas Open Graph (vista previa al compartir el enlace).
- [ ] Falta "saltar al contenido" para quien usa teclado.

### Detalles

- [ ] Erratas: "Junit", "Javascript" y "contáctame" en minúscula.
- [ ] "Ver más" es vago y la flecha se escribe de formas distintas.
- [ ] El menú móvil no se cierra al tocar fuera.
- [ ] A 320 px el nombre se parte mucho y se corta el libro SQL; a 768 px queda una tarjeta sola.
- [ ] Hay tamaños de letra fuera de la escala de `DESIGN.md`.
- [ ] La numeración 01/02/03 no orienta, y "desarrollo." queda huérfana en escritorio.

## Para comparar después

Cuando el contenido esté completo, ejecuta `/impeccable critique` otra vez y compara con el 20/32. El informe completo de esta vez está en `.impeccable/critique/`.
