# 07 · Arte y sonido

Auditor: Claude (IA). Fecha: 2026-12-26. Versión 4.4.0, commit dfa30e3.
Etiquetas: **Comprobado / Deducido / Opinión / No pude comprobar**.

## Límites que debes saber primero

- **No puedo oír la música.** Solo pude medirla (ver abajo). Nada de lo que diga sobre sonido es una opinión de oído.
- **Veo capturas, no un teléfono real.** Un brillo, un reflejo o un dedo sobre la pantalla no los puedo juzgar.
- Mi opinión de arte es de una IA mirando ~12 capturas. Una persona que dibuja tendrá otra mirada.
- **No hay lector de pantalla probado** (no tengo uno). Lo que digo sobre accesibilidad para ciegos sale del código.

## Identidad

Novela gráfica de plumilla: contorno de tinta gruesa, dos tonos, trama de puntos, títulos condensados tipo cómic (Yanone Kaffeesatz), una paleta azul petróleo con amarillo mostaza y un morado para Doc. La identidad es **reconocible en una sola mirada**: la portada (captura `A-portada-pc.jpg`) tiene logotipo propio, personaje con rasgos (pelo morado, gafas, bata remendada) y fondo de nave con detalle. No parece una plantilla ni arte de banco de imágenes. Todo está dibujado por código (SVG y canvas); no hay imágenes externas dentro del juego. **Comprobado** (`chars.js` y `figuras.js`: "SVG original, sin imágenes externas"; peso de imágenes inline: 0).

**Nivel (mi juicio):** la portada y los personajes, **indie comercial**. El Laboratorio y las fichas, **estudiante avanzado / indie pequeño**: limpio, pero sin la riqueza de la portada.

## Las 3 mejores cosas (con captura)

1. **La portada** (`capturas/A-portada-pc.jpg`): logotipo, jerarquía clara (botón amarillo principal, otros dos secundarios), frase de gancho de una línea.
2. **Doc, el personaje**: expresivo, con detalles que cuentan quién es (lápiz en la oreja, remiendo, matraz).
3. **El cómic de apertura** (`capturas/A-comic-pc.jpg`): 7 viñetas que hacen entrar en la historia sin pedir lectura larga.

## Las 3 peores cosas (con captura)

1. **El globo de ÉTER aplastado en vertical** (`capturas/P-globo-aplastado.jpg`, hallazgo P-01): una palabra por línea y una tarjeta encima. Es lo más feo que vi, y está en los primeros 30 segundos.
2. **Las tarjetas de tutorial apiladas sobre la pantalla de victoria** (`capturas/P-tutorial-sobre-victoria.jpg`, P-02).
3. **El Laboratorio recién abierto** (`capturas/A-laboratorio-pc.jpg`): una cuadrícula oscura casi vacía, con dos átomos de ~40 px. Lo importante (CREAR) se ve; lo bonito (la tinta, el color) desaparece. La ficha de batalla (`capturas/A-ficha-batalla-pc.jpg`) mete tres párrafos pequeños (~12 px) en una ventana: es la pantalla más densa. **Opinión.**

## Interfaz y accesibilidad (medido)

Medición propia con un script que revisa cada botón visible, el contraste de cada texto y los textos pequeños (en 740×360 y 360×740, 4 pantallas). Es una aproximación: el contraste lo calculé contra el fondo del elemento más cercano, así que puede fallar en textos sobre dibujos.

| Pantalla | Controles | Menos de 44 px | Textos de contraste bajo | Textos <11 px |
|---|---|---|---|---|
| Portada (horizontal) | 3 | 2 (42 px de alto) | 0 | 0 |
| Recetario | 17 | 8 (35 px) | 0 | 0 |
| Tabla periódica (horizontal) | 100 | 99 (casillas de 40×33) | 0 | 14 |
| Laboratorio 1-1 (horizontal) | 21 | 16 (28–38 px) | 2 | 8 |
| Laboratorio 1-1 (vertical) | 23 | 11 (24–31 px) | 2 | 8 |
| Tabla periódica (vertical) | 56 | 55 (40×46) | 0 | 58 de 76 |

- **Botones pequeños (Comprobado).** Muchos controles miden 24 a 38 px. El mínimo recomendado en móvil es 44 px (Apple) a 48 px (Android); WCAG 2.2 pide al menos 24 px. El botón de voz 🔊 del laboratorio vertical mide 26×24: justo en el límite. La tabla periódica en vertical muestra casillas de 40 px con texto de menos de 11 px.
- **Contraste (Comprobado, con reserva).** El texto de la interfaz pasa: 0 fallos en 3 de 4 pantallas. Las dos excepciones son contadores diminutos de 9 px ("✋1", "✋2": 1,14:1 y 2,75:1).
- **Letra grande, alto contraste, movimiento reducido, zurdos: existen** como ajustes (`big`, `hc`, `calm`, `izq`) y `prefers-reduced-motion` está en dos hojas de estilo. **Comprobado en código.** No los probé uno por uno.
- **Daltonismo: no hay modo.** Búsqueda en `src/` y en los textos: 0 coincidencias. El juego usa color para distinguir elementos y estados; en la tabla y en las cartas el color acompaña a letras, lo que ayuda. **Deducido**; no lo simulé.
- **Teclado: parcial.** El laboratorio dice "con las flechas" en el tutorial de la nave. No probé tabular por todas las pantallas. **No pude comprobar.**
- **Lector de pantalla: débil.** Hay ~37 usos de `aria-label`/`role` en todo el código, y el laboratorio es un `<canvas>`. Un ciego no puede jugar el Laboratorio. **Deducido.** Aceptable para un juego táctil; hay que decirlo en la ficha.

### [A-01] Los botones del Laboratorio y de la tabla son demasiado pequeños para dedos
- **Gravedad:** media · **Certeza:** Comprobado
- **Propuesta:** subir los controles del Laboratorio vertical a 44 px (los iconos de acercar, alejar, voz). Esfuerzo: pequeño a medio.

### [A-02] La ficha de batalla es una pared de texto de 12 px
- **Gravedad:** media · **Certeza:** Comprobado (captura) / Opinión
- **Propuesta:** un párrafo y un icono; el resto, en un "Más". Esfuerzo: pequeño.

### [A-03] No hay ayuda para daltonismo
- **Gravedad:** baja · **Certeza:** Comprobado (no existe) · Es 1 de cada 12 hombres. Propuesta: un ajuste que sume forma o patrón al color. Esfuerzo: medio.

## Sonido (solo medido)

Corrí `node tools/musica.mjs --wav <carpeta>`: los 18 temas se generan y pasan ("✓", RESULTADO OK). Mi medición (no mi oído):

- Picos de 0,80 a 0,89 (no recortan).
- Volumen medio entre −13 y −17 dB: razonable.
- Graves entre el 16 y el 64 % de la energía y agudos entre el 2 y el 9 %: **hay temas muy oscuros**. Un teléfono con parlante pequeño perderá los graves; esos temas sonarán vacíos. **Opinión basada en la medición**; una persona debe oírlos en un parlante de teléfono.
- La música no usa archivos: "se compone y se sintetiza aquí, sin archivos ni música ajena" (`audio.js:2`). Es una gran ventaja de licencias y de peso. **Comprobado** (0 audios incluidos).

**Cómo lo comprueba una persona en 15 minutos:** abrir el juego con auriculares y con el parlante del teléfono; escuchar 5 temas de 30 segundos cada uno; anotar si alguno cansa, desafina o se repite demasiado. Y comprobar que el botón de sonido, el de música y la vibración se apagan por separado.

## Comparación con 3 juegos comerciales (por qué los elegí y qué hay que mirar)

Datos de precio y reseñas tomados el 2026-12-26; detalle y enlaces en `08-negocio.md`.

| Juego | Qué muestra | Lo que Doc Element hace igual | Lo que le falta |
|---|---|---|---|
| **Opus Magnum** (Zachtronics) | Interfaz limpia para armar sustancias con reglas visibles | Un tablero de piezas, reglas claras | Pulido de la animación: la reacción en Opus Magnum es un espectáculo; en Doc Element es una ecuación |
| **Toca Lab: Elements** | Los 118 elementos con personalidad propia, sin texto | Todos los elementos tienen "cara" | En Toca Lab cada elemento *reacciona*; aquí es una tarjeta |
| **Little Alchemy 2** | Descubrir mezclando, con un descubrimiento cada 10 segundos | El ciclo "construye y lanza" | El ritmo de recompensa: Doc Element tarda 11 toques en el primer gesto, y 30 en la primera victoria |

**Reserva:** esta tabla es **Opinión**. No jugué esos tres juegos; me baso en sus fichas de tienda y en lo que conozco de ellos. Sirve para marcar la distancia, no para medirla.

## Notas (0–10)

| Área | Nota | Justificación en una línea | Qué la baja más | Qué sube 2 puntos |
|---|---|---|---|---|
| Arte | 7 | Identidad fuerte, hecha por código | P-01 y P-02 en los primeros 30 s | Arreglar la vista vertical |
| Sonido | 6 (provisional) | Medido bien, no oído | Temas muy oscuros | Escucharlo en un parlante de teléfono y ajustar |
| Interfaz | 6 | Jerarquía clara | Botones de 24–35 px | Subirlos a 44 px |
| Accesibilidad | 5 | Hay 4 ajustes; falta daltonismo y lectura | Laboratorio de canvas; sin daltonismo | Modo daltonismo + botones grandes |
