# Diseño de controles · Doc Element 7.2

**Idea central: cuatro gestos para todo el juego.** Aprendes los cuatro una vez y te sirven en la nave, el laboratorio, las batallas, las expansiones y La Órbita.

| Gesto | Qué significa | Teclado | Toque | Mando |
|---|---|---|---|---|
| **Tomar** | Elegir, usar, atrapar, poner | Enter · Espacio · E | Tocar | A |
| **Soltar** | Borrar, vaciar, deshacer | Supr · X · Ctrl Z | Mantener pulsado · ⌫ · ↶ | X |
| **Volver** | Cerrar, huir, salir | Esc | Tocar fuera · ✕ | B |
| **Ayuda** | Qué puedo hacer aquí | F1 · ? | Ajustes › 🎮 Controles | Select |

Además: **Start** o ☰ abren el menú. **F2** abre La Órbita. **F11** pone pantalla completa.

## Por zona

| Zona | Teclado | Toque | Mando |
|---|---|---|---|
| **Nave** | WASD o flechas para caminar · E para usar · + − zoom | Palanca flotante donde pongas el dedo · tocar puertas y personas · pellizcar | Palanca izquierda · A usar |
| **Laboratorio** | La letra del elemento pone el átomo (H, C, O, N…) · Enter sintetiza · Supr borra · Ctrl Z deshace | Tocar el frasco · arrastrar de un átomo a otro para unir · tocar el enlace para subirlo · mantener pulsado para borrar | Foco con la cruceta en los botones · A |
| **Batalla** | 1 a 4 lanzan cartas · Esc huye | Tocar la carta | Cruceta y A sobre la carta · B huye |
| **Ventanas y menús** | Tab y ⇧ Tab · Enter · Esc | Tocar · tocar fuera cierra | **Cruceta o palanca mueven el foco por dirección** · A acepta · B vuelve |
| **La Órbita** | Espacio o Enter atrapan lo que está en la red · X vacía · F concentración · P pausa · Esc cierra | Tocar el átomo | — |

## Reglas de diseño

1. **Lo mismo siempre hace lo mismo.** Esc nunca hace algo distinto de volver; A nunca borra.
2. **Sin tiempo para leer, no hay castigo.** Lo que tiene reloj deja seguir a tu ritmo con menos estrellas (ya estaba así en la historia; La Órbita no castiga lo que se escapa).
3. **Todo control tiene tres caminos:** teclado, toque y mando. Lo que no tiene tecla tiene botón grande de 44 px o más.
4. **La hoja de controles cambia según dónde estás:** arriba sale la zona actual, marcada «aquí estás» (`src/mando.js`).
5. **Zurdos:** Ajustes › Juego › Controles para zurdos pasa los botones de acción a la izquierda.
6. **Original:** la palanca flotante, la red de captura de La Órbita y el foco por dirección son diseño propio, sin copiar el esquema de otro juego.

## Dónde está en el código
- `src/mando.js`: hoja de controles (F1, ?, Select), foco por dirección con mando en ventanas, menú con Start, F2.
- `src/world.js` y `src/retos.js`: caminar con teclado, toque y mando.
- `src/orbita.js`: controles de La Órbita.
- `src/ui/7-portada-arranque.js`: teclado del laboratorio y de las batallas.

## Falta
- ⏳ Probar con mandos reales (Xbox, PlayStation, genéricos) y con una persona que use lector de pantalla.
- ⏳ Reasignar teclas desde los ajustes (idea para la siguiente fase).
