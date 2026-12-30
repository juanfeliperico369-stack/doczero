# 04 · Rendimiento

Auditor: Claude (IA). Fecha: 2026-12-26. Versión 4.4.0, commit dfa30e3 (canal `web`, compilado por mí).
Etiquetas: **Comprobado / Deducido / Opinión / No pude comprobar**.

## Límites que condicionan todo

- Medí en **Chromium sin pantalla, 2 núcleos, sin GPU, dibujo por software**. Un teléfono real tiene GPU pero un procesador distinto. Lo que aquí es lento puede ir mejor en un teléfono con GPU; lo que aquí va bien, no promete nada en un teléfono barato.
- Reduje la CPU con el freno del propio navegador (CDP `setCPUThrottlingRate`) a **4× y 6×**, que es la forma estándar de imitar un teléfono modesto. **No es un teléfono real.**
- Serví el juego con un servidor mío que comprime con gzip (como hace GitHub Pages) para no medir un servidor que no comprime.
- 3 corridas por caso; doy la **mediana** y las tres cifras.
- "Listo para jugar" = que el botón principal de la portada es visible. No mide cuánto tarda en cargar el primer nivel.

## 1. Tiempo hasta poder jugar (Comprobado)

| Caso | Corridas (ms) | Mediana | Descargado |
|---|---|---|---|
| CPU normal, sin caché | 770 · 641 · 708 | **0,7 s** | 1.261 KB |
| CPU 4× más lenta, sin caché | 2.219 · 2.251 · 1.935 | **2,2 s** | 1.261 KB |
| CPU 6× más lenta, sin caché | 2.719 · 2.944 · 2.671 | **2,7 s** | 1.261 KB |
| CPU 4×, con caché y service worker | 1.720 · 1.688 · 1.551 | **1,7 s** | 0 KB |
| CPU 6×, con caché y service worker | 2.333 · 3.018 · 2.348 | **2,3 s** | 0 KB |
| CPU 4×, red 4G lenta (1,6 Mbps, 150 ms) | 7.938 · 8.024 · 8.175 | **8,0 s** | 1.261 KB |
| CPU 4×, red 3G (400 kbps, 300 ms) | 27.623 · 27.617 · 27.511 | **27,6 s** | 1.261 KB |

Lectura:
- **Con buena red es rápido** incluso en un teléfono modesto simulado.
- **Con caché sigue costando 1,7 s a 4×.** Casi todo es procesar 2 MB de JavaScript, no descargar. La caché ya no ayuda más.
- **En 3G, 27 segundos** hasta ver la portada. Es lo que verá un jugador con datos lentos **la primera vez**. Después, el juego funciona sin red.

## 2. Fotogramas por segundo (Comprobado, con reserva)

Medí 180 cuadros seguidos en dos pantallas de nivel 1 (laboratorio 1-1 y reto de batalla 1-6), con la CPU normal, 4× y 6×:

| CPU | Laboratorio 1-1 | Batalla 1-6 | Cuadros >50 ms |
|---|---|---|---|
| Normal | 60,2 fps | 60,2 fps | 0 |
| 4× más lenta | 58,7 fps | 55,9 fps (p95 33 ms) | 0 |
| 6× más lenta | 42,4 fps | 42,0 fps (p95 33 ms) | 1 |

**Reserva fuerte:** son las pantallas más ligeras del juego (nivel 1, pocos átomos). **No medí** portada, nave, cómic, ni un reto de nivel alto con forja grande o muchas partículas. Esa es la prueba que falta; un teléfono barato puede ir mucho peor ahí. El juego trae un ajuste "Calidad: Auto" y "Ahorrar batería (30 cuadros)" (`ajustes.js:19`), lo que sugiere que el autor ya sabe del riesgo. **Comprobado** que existen; **no probé** si funcionan.

## 3. Memoria tras uso prolongado (Comprobado)

Probé 15 minutos reales, abriendo y cerrando cada 4 segundos retos 1-1 al 1-6, el recetario y la tabla periódica, y forzando recolección de basura en cada medida:

| Minuto | Memoria JS | Nodos DOM | Escuchas de eventos |
|---|---|---|---|
| 0 | 4,0 MB | 469 | 28 |
| 5 | 4,4 MB | 604 | 28 |
| 10 | 4,4 MB | 2.452 (la tabla estaba abierta) | 28 |
| 15 | 4,4 MB | 604–605 | 28 |

**No hay fuga visible.** La memoria se queda plana; los nodos suben y bajan con lo que está abierto; los 28 oyentes no cambian. Reserva: es el nivel 1, con CPU normal. Una sesión de 15 minutos de forja pesada no está cubierta.

## 4. Peso del HTML por partes (Comprobado)

El juego compilado (`dist/web/index.html`) pesa **2.203 KB sin comprimir y 1.315 KB comprimido**.

| Parte | Tamaño sin comprimir | Notas |
|---|---|---|
| **Diccionario de los 8 idiomas** (un solo texto) | **1.130 KB (51 %)** | **874 KB comprimido: el 66 % de la descarga** |
| 35 scripts del juego y 2 librerías | 845 KB | `ui.js` 114 KB minificado, `jsQR` 130 KB |
| Estilos | 215 KB | |
| Tipografías incluidas | 115 KB | 4 |
| Imágenes dentro del HTML | 0 | todo se dibuja por código |
| Todo lo demás (HTML) | ~45 KB | |

Quitando el bloque de idiomas, el HTML bajaría a **439 KB comprimidos**. Quien juega en español descarga los otros 7 idiomas sin usarlos.

## 5. Batería y pestaña oculta

- **Comprobado en el código:** al ocultarse la pestaña, el juego guarda y apaga el audio (`ui.js:1219`); el navegador pausa solo el dibujo (`requestAnimationFrame` no corre en pestañas ocultas).
- **Deducido:** hay dos temporizadores pequeños: una foto de seguridad cada 5 minutos (`lab.js:171`) y un reloj de 400 ms solo en la nave (`nave.js:55`). Poco consumo.
- **No pude medir** consumo real de batería (no hay teléfono). Quince minutos con un teléfono real y el porcentaje de batería: una persona lo comprueba en un rato.

## Hallazgos

## 6. Pantallas de niveles altos (segunda pasada)

CPU 4× más lenta, 1366×768, unos 43 retos entre los niveles 5 y 95 (preguntas, forja, destilación, orbitales, genes, organismos y selección de cartas de batalla): **60 fps** (p95 17 ms) en todos menos uno. **Comprobado.** Sin errores de consola. No medí una batalla en marcha ni la nave. Sustituye la reserva de la sección 2 para esas pantallas.

### [R-04] El minijuego de vuelo va a 25–38 fps
- **Gravedad:** media · **Certeza:** Comprobado (en CPU frenada y sin GPU; en un teléfono real no lo sé)
- **Cómo repetirlo:** abrir el reto 95.6 con CPU 4×. Tres medidas: 38, 34 y 25 fps (p95 33 a 50 ms).
- **Por qué importa:** es el único reto de reflejos; el tirón se nota como fallo del jugador.
- **Propuesta (sin aplicarla):** perfilar el dibujo del vuelo y probarlo en un teléfono barato. · Esfuerzo: 2 a 4 h

### [R-01] El 66 % de la descarga es un diccionario que casi nadie usa entero
- **Gravedad:** media · **Certeza:** Comprobado
- **Qué pasa:** cada jugador descarga los 8 idiomas. Es la primera cosa que paga cualquiera con red lenta (8 s en 4G lenta, 27 s en 3G).
- **Propuesta (sin aplicarla):** cargar solo el idioma elegido (el resto, en bajo demanda). Estimo una descarga de unos 550 KB comprimidos en lugar de 1.315 KB: **Deducido**, no lo probé. Esfuerzo: medio (toca `i18n.js` y `build.mjs`, donde un error lo pagan 8 idiomas).

### [R-02] Con caché y 4× sigue costando 1,7 s: es tiempo de procesar, no de red
- **Gravedad:** baja · **Certeza:** Comprobado
- **Propuesta:** medir con el perfilador qué scripts tardan más al arrancar y posponer los que no se ven en la portada (por ejemplo `online.js`, `test.js`, `genes.js`). Esfuerzo: medio.

### [R-03] Falta medir batalla en marcha, nave y cómic
- **Gravedad:** baja (por falta de datos) · **Certeza:** No pude comprobar
- **Qué falta:** fps en la nave, el cómic y una batalla en marcha, en un teléfono real. Una tarde con un teléfono barato real y la herramienta `tools/bot.mjs` en modo grabación.

## Las 5 mejoras de más efecto (en orden)

1. **Cargar solo el idioma elegido.** Baja la descarga más de la mitad. (R-01)
2. **Probar en un teléfono barato real** la forja grande y las temporadas 7–10, y activar "Ahorro" automático si cae de 30 fps. (R-03)
3. **Quitar `test.js` del juego publicado** (unos 30 KB; ver C-09) y cargar tarde `online.js` y los módulos de salas.
4. **Subir los botones del Laboratorio a 44 px** (no es de velocidad, pero es lo que más "se siente" lento cuando el dedo falla). (A-01)
5. **Poner el aviso "primera carga en red lenta"** (barra de progreso real) para que 27 s en 3G no parezcan un juego roto. Esfuerzo: pequeño.
