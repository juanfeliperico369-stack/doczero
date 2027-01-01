# Entrega de Claude · Doc Element 7.2.0 · para verificación de la IA central

Estado: **trabajo detenido y entregado.** Todo está en `main` (commits `162520c` y `729361c`) y en `gh-pages` (`0fd1867`). La página y las descargas ya muestran la 7.2.0.

| Pedido | Qué se hizo | Dónde | Estado |
|---|---|---|---|
| Investigar partidas reales de las referencias | Capturas reales de Steam y guías (Task Bar Hero, Rusty's Retirement, Ropuka, Bongo Cat, Little Alchemy 2, Plague Inc., Opus Magnum, Lifeline). No se vieron videos. Las capturas no entran al repositorio | `docs/estrategia/INVESTIGACION-JUGABILIDAD.md` | ✅ Completado |
| Jugar desde la barra de tareas del PC | **La Órbita**: ventana de 760×84, siempre encima, junto a la barra de tareas. La principal se minimiza y al volver recibe la partida. `preload.js` expone solo dos mensajes: abrir y cerrar | `src/orbita.js`, `tools/pc.mjs` | ✅ Probado en Linux con Xvfb; ⏳ Windows y Mac sin probar |
| Jugar en segundo plano en el celular | Expediciones por notificación: 3 como máximo (20 min, 1 h 30, 4 h), dos botones y sin castigo. Ajuste `ntf`, permiso `POST_NOTIFICATIONS` y `@capacitor/local-notifications@7` | `src/orbita.js`, `tools/apk.sh`, `tools/apk_patch.py`, `src/ajustes.js` | ✅ En el APK; ⏳ sin probar en un teléfono |
| Navegador | Ventana flotante con Document Picture-in-Picture; si no existe, franja abajo | `src/orbita.js` | ✅ Probado en Chromium |
| Mecánicas de La Órbita | 25 moléculas reales, pedido ×3, cadena de aciertos, dron de la tripulación, modo concentración 🐢, radicales y cometas, y lo que junta la sonda sin ti (máx. 8 h, 40 🪙 y 30 ⚡). No abre niveles | `src/orbita.js`; partida en `S.orb` con lista blanca en `sanitize` (`src/engine.js`) | ✅ Completado |
| Controles detallados e intuitivos | Cuatro gestos; hoja según la zona (F1, ? o Select); mando en menús con foco por dirección; Start abre el menú y F2 La Órbita | `src/mando.js`, `docs/CONTROLES.md` | ✅; ⏳ sin probar con mandos reales |
| Idiomas | 111 textos nuevos en los nueve idiomas (van 8317). `tools/idiomas.mjs` lee los módulos nuevos | `src/idiomas/` | ✅; inglés recorrido en vivo: 0 sin traducir. ⏳ Los otros ocho no se recorrieron en vivo |
| Reporte completo | El juego entero en una página | `docs/REPORTE-COMPLETO.md` | ✅ Completado |
| Entregas | Web publicada, HTML único, APK 7.2.0 de prueba (firma de prueba), zips de Windows y Linux | `gh-pages`, `dist/` (los zips de PC pesan 110 MB y no se suben al repositorio) | ✅; ⏳ Mac sin compilar |
| Documentos de relevo | Bitácora 7.2.0, RELEVO §0b fases 24–26, ESTADO-ACTUAL, PEDIDOS, PROMPT-MAESTRO y Biblia §5.13c | `docs/` | ✅ Completado |

**Pruebas al cerrar:** `node tools/seguridad.mjs` → 0 problemas; `node tools/bot.mjs 1` → OK, 0 errores; `node tools/idiomas-vivo.mjs en` → 0 sin traducir.

**Para la IA central:**
1. Recorrer en vivo los otros ocho idiomas con `node tools/idiomas-vivo.mjs <idioma>`.
2. Compilar el programa de Mac: `node tools/pc.mjs pc mac macintel`.
3. Cuando el autor lo pruebe: el APK en un teléfono (expediciones), Windows (ventana de barra) y mandos reales.
4. Nota técnica: si la carpeta tiene un `node_modules/playwright` local de otra versión, las pruebas fallan; bórralo para usar el Playwright instalado.
5. Ideas propuestas, sin hacer: reactor cargado con tu actividad (Bongo Cat), brazos programables en El Bucle (Opus Magnum), noticiero en los brotes, reasignar teclas y mejoras compradas para La Órbita.
