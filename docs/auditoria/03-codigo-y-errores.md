# 03 · Código y errores

Auditor: Claude (IA). Fecha: 2026-12-26. Versión 4.4.0, commit dfa30e3.
Etiquetas: **Comprobado / Deducido / Opinión / No pude comprobar**.

## Alcance y límites

- Abrí y medí con un analizador (acorn) los **34 archivos `.js` de `src/`**. **No leí línea por línea** los 34: leí completos o casi completos `sombra.js`, `kids.js` (cabecera), partes de `engine.js` (`sanitize`), `i18n.js`, `retos.js`, `online.js` y `eco.js` (los puntos de riesgo), y de los demás las cabeceras y los puntos que marcaba la medición. Las notas de la tabla son un juicio mío, no una revisión exhaustiva.
- Corrí las tres herramientas del proyecto (build, seguridad, bot, idiomas) y además **rompí cuatro copias fuera del repositorio** para ver si las pruebas lo notan.

## Qué prueban las pruebas del proyecto y qué no (Comprobado)

Rompí a propósito cuatro cosas en copias separadas (`/tmp`, fuera del repo) y corrí `build`, `idiomas` y `bot 1`:

| Daño | ¿Lo detectaron? | Con qué |
|---|---|---|
| **A.** Energía de una reacción puesta en +999 kJ (absurda) | **No.** `RESULTADO: OK, 0 errores`. | Nada comprueba las energías (ΔH). Por eso sigue en el juego el signo equivocado de V-01. |
| **B.** SMILES equivocado del etanol (propanol en vez de etanol) | **Sí.** `errores 1`. | `bot` (compara fórmula contra estructura). |
| **C.** Ecuación desbalanceada (`H2+O2=2H2O`) | **Sí**, con ruido: `1710 problemas`. | `bot`. |
| **D.** Una clave borrada del japonés y un texto nuevo sin traducir | **Casi no.** `idiomas` dice `100.0 %` porque redondea; sale `ja 6279/6281`. El bot, `OK`. Con `faltan` sí lista las dos faltas. El comando termina con código 0. | `idiomas` solo informa; no frena nada. |

Qué significa:
- Las pruebas son buenas para **datos de química** (átomos, fórmulas, balance). Eso explica por qué la química salió limpia.
- Son ciegas a **energías, textos, tono, diseño y diversión**. Y no prueban lo que ve una persona.
- **Una traducción que falta no rompe nada** y el "100 %" no baja por una falta.
- `seguridad.mjs` no pude correrlo en mis copias (necesita `git` y borré `.git` de la copia). En el repo original sí: "0 problemas · 0 avisos".

## Hallazgos

### [C-10] Las pruebas son ciegas a energías y a textos
- **Gravedad:** media · **Certeza:** Comprobado (prueba de daños, tabla de arriba)
- **Qué pasa:** una energía absurda (+999 kJ) pasa "OK, 0 errores"; una traducción que falta no baja el "100 %". Por eso sobrevivió el signo de V-01.
- **Propuesta:** una comprobación de energías contra una tabla pequeña y una prueba que falle si queda texto en español en otro idioma. Esfuerzo: pequeño.

### [C-01] `ui.js` es el 30 % del código en un solo archivo difícil de mantener
- **Gravedad:** media · **Certeza:** Comprobado (medición) / Opinión (el riesgo)
- **Dónde:** `src/ui.js`: 1.233 líneas, 147 KB, 686 funciones, 153 líneas de más de 300 caracteres, la más larga de 2.083.
- **Por qué importa:** el autor no programa y trabaja con IAs que se relevan. Un archivo así es donde una IA rompe algo sin saberlo. Los comentarios de relevo del propio proyecto piden "trabajo quirúrgico"; con líneas de 2.000 caracteres no se puede.
- **Propuesta:** no reescribir. Partir `ui.js` en 4 o 5 archivos por pantalla cuando se toque cada una. Esfuerzo: medio, repartido.

### [C-02] Todo el código comparte un solo ámbito global y depende del orden de carga
- **Gravedad:** media · **Certeza:** Comprobado (`tools/build.mjs:23` fija el orden) / Opinión
- **Qué pasa:** los 34 archivos son scripts clásicos que se ven entre sí. Si se cambia el orden, falla. No hay módulos. Funciona y es simple de empaquetar en un solo HTML; es frágil para crecer.

### [C-03] Un archivo de guardado editado a mano lo desbloquea todo, incluido `full`
- **Gravedad:** media (hoy), alta si se activan compras · **Certeza:** Comprobado
- **Cómo repetirlo:** guardar en `localStorage['docelement.v1']` un JSON con `{"v":1,"full":1,"unl":100,"co":999999}`. Recargar. Resultado: `full=1`, `unl=100`, `co=999999` (probado).
- **Qué pasa:** `sanitize` (`engine.js:374…`) valida muy bien los **tipos** y los límites, pero acepta `full` y `co` tal cual. El juego no tiene servidor.
- **Por qué importa:** `eco.js:121` apaga los anuncios con `full`. Y si algún día se vende "versión completa" dentro de la app, cualquiera que sepa abrir el navegador se la regala. Para un juego sin servidor **es normal**; hay que saberlo antes de contar ingresos por "compra completa" en la web.
- **Propuesta:** aceptarlo y no basar el negocio en eso en la web, o validar compras en las tiendas (Google Play / Steam), que ya lo hacen por fuera. Esfuerzo: ninguno ahora.

### [C-04] El juego aguanta bien lo que le hice (esto es bueno)
- **Certeza:** Comprobado. Probé 6 casos en navegador: guardado que no es JSON, guardado con tipos mal y nombre con HTML (`<img onerror>`), guardado todo desbloqueado, almacenamiento lleno (`QuotaExceededError`), almacenamiento bloqueado, normal. **0 errores de consola, 0 caídas**, la portada sale siempre. El nombre con HTML llega limpio ("img src=x onerro": `sanitize` quita `<`, `>` y comillas y recorta a 16). Un objeto `__proto__` en el guardado no contaminó nada.
- **No pude comprobar:** si el juego **avisa al jugador** cuando no puede guardar (almacenamiento lleno o bloqueado). No vi aviso en pantalla; no lo busqué en el código.

### [C-05] Código de red local: bien pensado, no lo pude probar con dos teléfonos
- **Certeza:** Deducido (lectura de `online.js`). Duelos por WebRTC directo entre navegadores de la misma red y código QR; sin servidor. La entrada que llega de la otra persona se escapa (`esc(`: 16 usos en el archivo) y los `innerHTML` de `online.js` son de contenido fijo. El bot prueba el apretón de manos (pasa).
- **No pude comprobar:** un duelo con dos aparatos reales, ni qué pasa si el otro jugador envía datos mal formados.

### [C-06] 36 scripts con huella (CSP) obligan a recompilar para cualquier cambio
- **Certeza:** Comprobado. Es una decisión de seguridad buena: sin `eval`, sin red, sin `unsafe-inline`. La contrapartida es que **editar `index.html` a mano rompe el juego** (la CSP bloquea el script cambiado). El autor debe usar siempre `node tools/build.mjs`.

### [C-07] Dependencias y paquetes
- **Certeza:** Comprobado. Solo dos librerías incluidas y fijadas por huella (qrcode-generator MIT; jsQR Apache-2.0). Sin red en tiempo de ejecución. `seguridad.mjs`: 0 problemas. Sin llaves ni contraseñas en el repo (revisadas 128 archivos).
- **Pequeño pendiente:** el repositorio es público con la licencia propietaria; muchas ramas remotas antiguas (`ccr-*`, `claude/*`, `dependabot/*`, `ia/*`). No es un riesgo; sí desorden.

### [C-08] Tipografías y créditos que no coinciden
- **Gravedad:** baja · **Certeza:** Comprobado
- **Dónde:** créditos en el juego: "TeX Gyre Heros Condensed (GUST) · Inter (SIL OFL)"; `NOTICE.md`: "Yanone Kaffeesatz + Alegreya Sans". Se ve en pantalla Yanone/Alegreya (títulos condensados).
- **Por qué importa:** las licencias de fuentes exigen citar bien. Cuesta 10 minutos y evita una queja.

## Tabla por archivo (mi nota 0–10, y el peor problema)

Notas por **mantenibilidad y claridad**, no por "si funciona". Las funciones/líneas largas salen del analizador.

| Archivo | Qué hace | KB | Nota | Peor problema |
|---|---|---|---|---|
| `engine.js` | Química, núcleos, batalla, partida, validación del guardado | 39 | 8 | Es la parte más limpia y sin DOM; `full`/`co` sin tope por servidor (C-03) |
| `data.js` | Datos de la temporada 1: elementos, compuestos, reacciones | 52 | 7 | ΔH sin ninguna prueba (A) |
| `season2.js` … `season10.js` (9) | Contenido: niveles 11 a 100 | 21–34 c/u | 7 | Retos muy parecidos entre sí (J-01); líneas de hasta 1.974 caracteres en 7–10 |
| `sombra.js` | El Espejo: 7 sustancias oscuras con su escena | 8 | 8 | Su comentario "no aparece en modo educativo" solo es cierto para la escena (V-02) |
| `kids.js` | Modo educativo (cambia solo textos de la temporada 2) | 8 | 7 | Alcance estrecho y poco explicado al jugador |
| `retos.js` | Retos del puente: preguntas, señales, decisiones, vuelo | 16 | 6 | Las preguntas se ganan por descarte (J-02) |
| `ui.js` | Laboratorio, reactor, forja, destilación, batalla, personajes | 147 | 4 | 1.233 líneas, 686 funciones, líneas de 2.000 caracteres (C-01) |
| `world.js` | La nave por dentro: cuartos, cámara | 42 | 5 | Función principal de ~250 líneas, líneas de 838 |
| `nave.js` | Tablero, mapa, tabla, recetario | 23 | 6 | `esc()` 38 veces: bien; densidad alta |
| `figuras.js` | Dibujo canvas de la nave | 29 | 6 | Una función de 150 líneas |
| `tinta.js` | Estética de tinta y cómic | 22 | 7 | Densa pero acotada; respeta "movimiento reducido" |
| `chars.js` | Personajes en SVG original | 23 | 7 | Líneas de 1.178 caracteres |
| `audio.js` | Música y sonido sintetizados | 35 | 6 | 5 `catch` vacíos; 18 temas medidos OK, **no escuchados** |
| `eco.js` | Economía, anuncios, compras | 18 | 6 | Anuncio propio con `innerHTML` de contenido fijo; `full` editable (C-03) |
| `online.js` | Duelos LAN/Bluetooth | 17 | 7 | No probado con dos aparatos |
| `lab.js` | Ayuda adaptativa, medallas, editor de moléculas | 19 | 6 | Una función de 160 líneas; 7 `catch` vacíos |
| `cultivo.js`, `genes.js`, `obs.js` | Salas de cultivo, genética, observatorio | 12 / 8 / 10 | 7 | Funciones de ~100 líneas; sin pruebas propias aparte del bot |
| `school.js` | Escuela de ÉTER y consejos de primera vez | 13 | 6 | La tarjeta final deja correr un reto con reloj (P-03) |
| `ajustes.js` | Pantalla de ajustes | 7 | 7 | Falta modo para daltonismo (A-04) |
| `i18n.js` | Traductor por diccionario | 9 | 5 | Líneas de 600 caracteres; un texto sin traducir sale en español sin avisar (I-03) |
| `recetas.js` | Recetario: cómo se crea cada cosa | 9 | 6 | Una línea de 5.569 caracteres |
| `ship.js` | Nombres e insignias de los cuartos | 1 | 8 | Ninguno relevante |
| `test.js` | Bot de pruebas y autoverificación | 30 | 7 | Una función de ~300 líneas; **está en el HTML de la versión web** (ver abajo) |

**Nota global del código:** 6/10. Limpio por fuera (sin `eval`, sin red, CSP estricta), duro por dentro (densidad, un solo ámbito global).

### [C-09] El bot de pruebas viaja dentro del juego
- **Gravedad:** baja · **Certeza:** Comprobado (`grep selfTest dist/web/index.html` da 2 coincidencias; `test.js` está en el orden de compilación, `build.mjs:23`)
- **Por qué importa:** unos 30 KB de código de pruebas en cada descarga; no es un riesgo, pero el bot en la página es más superficie de la necesaria. Propuesta: quitarlo del canal `web`/`tienda`. Esfuerzo: pequeño.

## Lo que no pude comprobar

- Lectura línea por línea de los 34 archivos.
- Permisos de Android y el APK (solo `seguridad.mjs`: "sin tráfico sin cifrar, sin copias de seguridad").
- Validación de compras en las tiendas (no hay compras activadas: `CFG.IAP=false`).
- Fugas de memoria a largo plazo: ver `04-rendimiento.md`.

### [C-11] Los números de la batalla salen sin redondear
- **Gravedad:** media (se ve a simple vista) · **Certeza:** Comprobado (dos veces)
- **Dónde:** `src/ui.js:708–710`: `rg = dOf(L).rg * (p.boss ? 1.5 : 1)` se escribe sin redondear.
- **Cómo repetirlo:** abrir el reto 12.10. Se lee «se propaga +1.2000000000000002/s». Captura `capturas/C-numero-sin-redondear.jpg`. De 229 tarjetas de batalla revisadas, 17 lo muestran (niveles 12 a 48).
- **Qué debería pasar:** «+1,2/s». En español, además, con coma decimal.
- **Propuesta (sin aplicarla):** redondear a una cifra al mostrar. · Esfuerzo: 10 min

