# Reporte de relevo · Doc Element 7.2.0

**Para la persona o la IA que continúe el proyecto** · 29 de diciembre de 2026

## 0. Cómo trabajamos (pedido del autor, 20‑dic, manda sobre todo)
- Cuatro IA en relevo trabajan como una sola. No se auditan entre sí: lo nuevo se añade de inmediato y el autor avisa los fallos.
- Quirúrgico y económico: sin pruebas largas ni capturas salvo que el autor las pida; comprobar con sintaxis y conexiones entre archivos, y `node tools/seguridad.mjs` + `node tools/bot.mjs 1` cuando haga falta.
- Cada versión queda profesional y completa, nunca una demo. Diseño original (la revista del autor inspira, no se copia). Debe ser divertido, atractivo, intuitivo y profundo.
- Investigar juegos parecidos solo como inspiración: ningún material ajeno entra al juego.
- Registro breve: qué se pidió, qué se hizo y su estado (✅ Completado · 🔄 En proceso · ⏳ No completado).
- La prueba completa y la publicación (HTML, APK, links, documentos) se hacen al final, cuando el proyecto esté casi terminado.

## 0b. Plan por fases

| Fase | Qué | Estado |
|---|---|---|
| 1 | Nave que se camina: cámara, minimapa, 14 cuartos, tripulación, invasiones | ✅ Completado |
| 2 | Tabla completa, recetario y forja con la misma receta | ✅ Completado |
| 3 | Interfaz nueva, 5 temas, 38 objetos de tienda, nivel y monedas | ✅ Completado |
| 4 | Temporadas 7 a 10 (61–100), decisiones, especies y tres epílogos | ✅ Completado |
| 5 | El Espejo: todo se puede crear (`src/sombra.js`) | ✅ Completado |
| 6 | Una sola edición (Lab integrada) y cuatro canales (`--canal`) | ✅ Completado |
| 7 | Web, APK de prueba y archivo único para PC publicados | ✅ Completado |
| 7b | Programas de Windows, Mac y Linux: el empaquetado funciona; falta que el autor pulse «Publicar programas de PC» en Actions | 🔄 En proceso |
| 8 | Anuncios y compras reales: el código está; faltan los identificadores y el complemento nativo | 🔄 En proceso |
| 9 | Prueba con personas y en teléfonos, Mac y Windows reales | ⏳ No completado |
| 10 | Firma del autor, cuentas de tiendas, iOS | ⏳ No completado (solo el autor) |
| 11 | Idiomas: español e inglés completos | ✅ Completado |
| 11b | Portugués, francés, alemán, ruso, chino y japonés completos (4.4) | ✅ Completado; falta revisión de personas nativas |
| 12 | Novela gráfica, Doc adulto, 13+, modo educativo, ajustes por pestañas y 18 temas de música | ✅ Completado |
| 12b | Música 4.2: instrumentos propios, partes A y B, reacción al peligro | ✅ Completado; falta que el autor la oiga |
| 12c | Material de tiendas: portadas, capturas y tráiler en español e inglés (`tools/tienda.mjs`) | ✅ Completado; falta subirlo a las tiendas |
| 12d | Diseño «Taller» 4.3: letras, íconos, emblema, tintas y detalle de personajes | ✅ Completado; falta la opinión del autor |
| 13 | Documentos: historia completa, plan de negocios, simulación, lanzamiento y lista del autor | ✅ Completado |
| 14 | Repositorio privado con código y documentos; en el público solo el juego. Por ahora todo está aquí, en `main` y en la rama de trabajo, por decisión del autor (25-dic); se pasa cuando él cree el privado | 🔄 En proceso |
| 15 | Cambios que pida el autor después de leer la historia | ⏳ No completado |
| 16 | Primera auditoría por otra IA (`docs/auditoria/`) y sus notas graves aplicadas | ✅ Completado; estado de cada nota en `auditoria/ESTADO.md` |
| 17 | «Biología y Gravedad» (5.0): El Jardín y La Caída, publicado | ✅ Completado; falta que el autor lo juegue |
| 17b | Plan de negocios, simulación y precios nuevos (5 USD; expansión 3 USD) | ✅ Completado |
| 18 | Repetir la auditoría sobre la 7.1 con `docs/PROMPT-AUDITORIA.md` | ⏳ No completado |
| 19 | Italiano e hindi | ✅ Completado; falta revisión nativa |
| 20 | Motor de luz propio (`src/luz.js`, `docs/RENDER.md`) | ✅ Completado; falta medirlo en equipos reales |
| 21 | «El Bucle» (7.0): programación y adicciones, `src/bucle.js`, publicado | ✅ Completado; falta que lo lean un profesional de salud mental y alguien que haya vivido una adicción |
| 22 | Expansiones más completas (7.1): capítulos 11 y 12, 15 clases de reto nuevas, dos talleres libres, práctica por tema, reto de hoy y finales según las decisiones (`src/dlc_mas.js`) | ✅ Completado; falta que el autor lo juegue |
| 24 | **La Órbita** (7.2): juego de barra de tareas en PC, ventana flotante en navegador y expediciones por notificación en Android (`src/orbita.js`) | ✅ Completado; falta probar en Windows, Mac y un teléfono |
| 25 | Controles: cuatro gestos, hoja según la zona y mando en menús (`src/mando.js`, `docs/CONTROLES.md`) | ✅ Completado; falta probar con mandos reales |
| 26 | Reporte completo del juego (`docs/REPORTE-COMPLETO.md`) | ✅ Completado |
| 23 | Puente con las otras historias del autor: el cuaderno de Duarte en la Antena (7.1.1, `docs/PUENTE.md`) | 🔄 En `main`; falta publicarlo en la página y en el APK |

El plan de 10 fases de la expansión está en [`PLAN-10-FASES.md`](PLAN-10-FASES.md). Para pasarle el proyecto a otra IA: [`PROMPT-MAESTRO.md`](PROMPT-MAESTRO.md).

Lee primero este archivo, después [`GUIA_IA.md`](GUIA_IA.md), que es la guía técnica completa, y [`BIBLIA.md`](BIBLIA.md), que explica qué es el juego y por qué.

**Repositorios que mandó el autor (25‑dic, reel «juegos AAA»):** JoltPhysics, Terrain3D, Effekseer, godot_voxel, recastnavigation, material-maker, ozz-animation, meshoptimizer, FastNoise2 y The-Forge. Son para motores 3D; Doc Element es 2D y sin librerías, así que no se usó ninguno. Para Run City y Motor City interesan tres con versión web: `meshoptimizer`, `jolt-physics` y `recast-navigation`; adoptarlos cambia la regla «sin librerías» y lo decide el autor.

## 1. Estado actual

| Tema | Estado |
|---|---|
| Juego | 10 temporadas, 100 niveles, 1000 problemas, 160 compuestos, 17 cuartos, 7 tripulantes; expansiones con 264 especies, 36 problemas de física y 34 clases de reto de programación |
| Ediciones | Una sola. Canales `web`, `pc`, `tienda` y `premium` (Biblia §11) |
| Pruebas | `node tools/bot.mjs 1`: 1000/1000 y 360/360, 0 errores. `node tools/seguridad.mjs`: 0 problemas. CI en `.github/workflows/pruebas.yml` |
| Web | `https://juanfeliperico369-stack.github.io/doczero/`; descargas en `…/descargas/`; `…/lab/` redirige |
| Android | APK 7.1.0 con firma de prueba. **No se ha probado en un teléfono físico** |
| PC | Zip de Windows, Mac y Linux (`tools/pc.mjs`). Linux abre y carga; **Windows y Mac no se han probado en un equipo real**. Sin firma comercial |
| Seguridad | Ver `SECURITY.md`: CSP con huellas, partidas validadas, Android endurecido y secretos fuera del repositorio. La protección de ramas y las alertas de GitHub las activa el dueño (pendiente) |
| Legal | `docs/legal/`: derechos de autor, propiedad intelectual y patentes, y `EVIDENCIAS.md` con huellas y fechas |
| Estrategia | `docs/estrategia/`: plan de negocios, simulación, lanzamiento e investigación. Lista del autor en `docs/LO-QUE-DEBES-HACER-Y-SABER.md` |

## 2. Dónde está cada cosa

```
src/            código: un archivo por módulo (GUIA_IA.md §4)
tools/build.mjs      node tools/build.mjs [--canal web|tienda|premium|pc]
tools/apk.sh         bash tools/apk.sh [tienda|web|premium] [debug|release]
tools/pc.mjs         node tools/pc.mjs [pc|premium] [win|mac|macintel|linux]
tools/bot.mjs        node tools/bot.mjs 6
tools/seguridad.mjs  auditoría
tools/biblia.mjs     regenera docs/biblia/CONTENIDO.md
tools/historia.mjs   regenera docs/historia/HISTORIA-COMPLETA.md
tools/historia-dlc.mjs  historias y ficha de las expansiones
tools/todo.mjs       un HTML con documentos y código
tools/idiomas.mjs    cobertura y textos por traducir
tools/letra.py       letras del juego (tools/signos.py: íconos)
tools/tienda.mjs     portadas, capturas y tráiler
tools/assets.mjs     íconos y tarjeta para compartir, con el dibujo del juego
tools/descargas.py   página de descargas de gh-pages
tools/evidencias.mjs regenera docs/legal/EVIDENCIAS.md
docs/                biblia, guía, bitácora, legal, estrategia y coordinación
```

## 3. Llaves de firma (IMPORTANTE)

- Hay **dos llaves privadas**: `docelement-original.jks` y `docelement-lab.jks`, ambas con el alias `docelement`.
- **No están en el repositorio** y nunca deben estarlo. Las tiene el autor; se le entregaron en privado junto con sus contraseñas.
- Para compilar una versión de lanzamiento:
  ```
  DOC_KEYSTORE=/ruta/docelement-original.jks DOC_KEY_ALIAS=docelement DOC_KEY_PASS='…' bash tools/apk.sh tienda release
  ```
- Huellas SHA-256 de los certificados, para comprobar que una app es auténtica:

  | Edición | Huella SHA-256 del certificado |
  |---|---|
  | Original | `A3:D8:3A:FA:FE:BC:D9:60:8A:88:14:79:21:7C:B0:84:C9:60:E3:A9:95:BD:D2:25:50:DC:36:AF:AE:60:B1:AA` |
  | Lab (retirada en la 4.0) | `D3:9B:AE:B4:A9:CD:62:7D:18:EE:46:F7:92:F5:00:46:EF:AC:F7:98:BE:12:50:9E:5F:88:3C:B5:E7:EE:2F:91` |

- Si se pierde una llave, las actualizaciones de esa edición ya no se pueden instalar encima. En Google Play se recomienda activar **Play App Signing**, que permite reemplazar la llave de subida.
- Los APK de versiones anteriores a la 3.3.0 firmada (v1.2 a v3.3 con «firma de prueba») tienen otra firma. Para pasar a esta versión hay que **exportar la partida, desinstalar e instalar**, y después importar la partida.

## 4. Cómo publicar una versión nueva (lista de pasos)

1. Sube `VERSION` en `src/data.js`.
2. `node tools/bot.mjs 6` y `node tools/seguridad.mjs`.
3. `node tools/biblia.mjs`.
4. APK de lanzamiento (§3) y PC: `RCODESIGN=/ruta/rcodesign node tools/pc.mjs`. Sin `rcodesign` la app no abre en Mac con chip Apple.
5. Publica `dist/web/` en la raíz de `gh-pages`, sin borrar `/descargas/`.
6. `node tools/verify-pages.mjs`.
7. Copia el APK y el HTML a `gh-pages/descargas/` y corre `python3 tools/descargas.py <ghp>/descargas`. Los programas de PC pasan de 100 MB y no van en git: el autor los publica con Actions → «Publicar programas de PC» → Run workflow (la sesión de IA no tiene permiso para crear Releases).
8. Añade una entrada en `docs/BITACORA.md`.

## 5. Pendientes que solo puede hacer el autor

0. Publicar los programas de PC: Actions → «Publicar programas de PC» → Run workflow.
1. Firmar el APK/AAB con su llave (§3).
2. Cuentas de tiendas y sus identificadores. En `src/data.js`: `ADMOB`, `IAP: true`, `STORES` y `DONATE_URL`. Hasta entonces la tienda dice «Muy pronto» y no cobra.
3. Complementos nativos al compilar para tiendas: `@capacitor-community/admob` y `@capgo/native-purchases`. **No están instalados ni probados.** Ids de producto: `docelement.full` y `docelement.<categoría>.<valor>`.
4. Probar en un Android, un Windows y un Mac reales, y con 5 personas de más de 13 años y 2 docentes.
5. Marca en la SIC y derechos de autor en la DNDA (`docs/legal/`).
6. Protección de ramas y alertas en GitHub (`SECURITY.md`).

## 6. Coordinación con otras IA

- Existe la rama `ia/antigravity-doczero`, de otra IA (Antigravity/Gemini). Contiene un protocolo de coordinación en `docs/coordinacion/` y no tiene cambios de código.
- Este relevo no la modificó.
- El estado de esta sesión está en `docs/coordinacion/estado-claude.json` y `docs/coordinacion/buzon/claude.md`.
- El código del juego vive en la rama `main`. La rama de trabajo `ccr-e6cbf67c-i23u9a` contiene el mismo historial, y `gh-pages` es solo la salida compilada.

## 7. Reglas que no se pueden romper

1. Un solo HTML que funcione sin internet y sin librerías de red.
2. `RESULTADO: OK, 0 errores` en el bot.
3. Las partidas de versiones anteriores deben seguir cargando: `sanitize` en `engine.js` conserva todos los campos válidos.
4. Las reglas de seguridad de contenido de la Biblia §9.
5. Los créditos: **One Zero por Infinite Tree**.
6. Nada de secretos ni datos personales en el repositorio.
