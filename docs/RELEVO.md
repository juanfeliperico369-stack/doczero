# Reporte de relevo · Doc Element 3.5.0

**Para la persona o la IA que continúe el proyecto** · 20 de diciembre de 2026 (antes: 16‑dic, v3.4.0)

## 0. Cómo trabajamos (pedido del autor, 20‑dic, manda sobre todo)
- Cuatro IA en relevo trabajan como una sola. No se auditan entre sí: lo nuevo se añade de inmediato y el autor avisa los fallos.
- Quirúrgico y económico: sin pruebas largas ni capturas salvo que el autor las pida; comprobar con sintaxis y conexiones entre archivos, y `node tools/seguridad.mjs` + `node tools/bot.mjs 1` cuando haga falta.
- Cada versión queda profesional y completa, nunca una demo. Diseño original (la revista del autor inspira, no se copia). Debe ser divertido, atractivo, intuitivo y profundo.
- Investigar juegos parecidos solo como inspiración: ningún material ajeno entra al juego.
- Registro breve: qué se pidió, qué se hizo y su estado (✅ Completado · 🔄 En proceso · ⏳ No completado).
- La prueba completa y la publicación (HTML, APK, links, documentos) se hacen al final, cuando el proyecto esté casi terminado.

## 0b. Plan por fases (flexible: se reordena cuando llegan ideas o fallos)
| Fase | Qué | Estado |
|---|---|---|
| A | Temporada 6 «Génesis» (51–60), modo infantil, Contrarreloj Lab, auditoría y CI de seguridad | ✅ Completado (v3.5.0, rama `claude/affectionate-newton-sn6uq8`) |
| B | Estabilizar: unir a `main` ✅; reconciliar la rama paralela `claude/relaxed-rubin-u82d5q` ✅ (21‑dic: se tomó `main` como base, se descartó su temporada 6 y su «Modo Familia» duplicados; quedan `tools/selftest.cjs` y los documentos de Antigravity, Eón y portafolio); revisar el texto de la temporada 6 con el autor ⏳ | 🔄 En proceso |
| C | Skills `doc-element-desarrollo` y `metodo-del-autor`, `CLAUDE.md`/`AGENTS.md`/`GEMINI.md`, `docs/SKILLS.md`; `metodo-del-autor` copiada a los otros 10 repositorios (rama `claude/affectionate-newton-sn6uq8`) | ✅ Completado |
| D | Investigación de juegos parecidos (`docs/estrategia/INVESTIGACION-JUEGOS-SIMILARES.md`) ✅ Expedición ✅ y medallas de eficiencia ✅ en Lab; 📖 Diario con huecos ✅ (las dos ediciones); editor de niveles ⏳ | 🔄 En proceso |
| E | Temporada 7 (61–70) y versión en inglés | ⏳ No completado |
| F | Activar en GitHub: reglas de ramas, alertas de Dependabot y reporte privado (el proxy de la sesión de IA lo bloquea; lo hace el dueño, pasos en `SECURITY.md`) | ⏳ No completado |
| G | Cierre: prueba completa, APK firmados con las llaves del autor, web en `gh-pages`, descargas, biblia/legal/estrategia en PDF | ⏳ No completado |


Lee primero este archivo, después [`GUIA_IA.md`](GUIA_IA.md), que es la guía técnica completa, y [`BIBLIA.md`](BIBLIA.md), que explica qué es el juego y por qué.

## 1. Estado actual

| Tema | Estado |
|---|---|
| Juego | 6 temporadas, 60 niveles, 600 problemas, 13 salas, 8 personajes, 20 logros y modo infantil |
| Ediciones | **Original**: la del autor. **Lab**: mejoras propuestas. El código es el mismo y una bandera `CFG.ED` decide la edición |
| Pruebas | `node tools/bot.mjs` y `--edition lab`: 600/600 problemas, 0 errores. `node tools/seguridad.mjs`: 0 problemas. CI en `.github/workflows/pruebas.yml` |
| Web | Publicada la 3.5.0 (22‑dic) en `https://juanfeliperico369-stack.github.io/doczero/` y `…/lab/`; en `…/descargas/` los APK 3.5.0 llevan firma de prueba (los firmados, con las llaves del autor) |
| Android | APK y AAB firmados para la v3.3.0, la Original 3.4.0 y la Lab 3.4.0. Los APK se descargan en `…/doczero/descargas/`; los AAB los guarda el autor. **El APK no se ha probado en un teléfono físico** |
| Seguridad | Ver `SECURITY.md`: CSP con huellas, partidas validadas, Android endurecido y secretos fuera del repositorio. La protección de ramas y las alertas de GitHub las activa el dueño (pendiente) |
| Legal | `docs/legal/`: derechos de autor, propiedad intelectual y patentes, y `EVIDENCIAS.md` con huellas y fechas |
| Estrategia | `docs/estrategia/`: investigación, simulación y plan de lanzamiento |

## 2. Dónde está cada cosa

```
src/            código del juego: un archivo por módulo (ver GUIA_IA.md §4)
src/lab.js      todo lo exclusivo de la edición Lab (solo se activa con CFG.ED === 'lab')
tools/build.mjs compila: node tools/build.mjs [--edition lab]
tools/apk.sh    Android: bash tools/apk.sh [original|lab] [debug|release]
tools/bot.mjs   pruebas: node tools/bot.mjs 100 [--edition lab]
tools/biblia.mjs     regenera docs/biblia/CONTENIDO.md desde los datos
tools/simulacion.mjs regenera la simulación de mercado
tools/evidencias.mjs regenera docs/legal/EVIDENCIAS.md (commits y huellas de los archivos publicados)
assets/         íconos (los lab-* salen de tools/assets-lab.py)
docs/           biblia, guía, bitácora, legal, estrategia, licencias y coordinación
```

## 3. Llaves de firma (IMPORTANTE)

- Hay **dos llaves privadas**: `docelement-original.jks` y `docelement-lab.jks`, ambas con el alias `docelement`.
- **No están en el repositorio** y nunca deben estarlo. Las tiene el autor; se le entregaron en privado junto con sus contraseñas.
- Para compilar una versión de lanzamiento:
  ```
  DOC_KEYSTORE=/ruta/docelement-original.jks DOC_KEY_ALIAS=docelement DOC_KEY_PASS='…' bash tools/apk.sh original release
  ```
- Huellas SHA-256 de los certificados, para comprobar que una app es auténtica:

  | Edición | Huella SHA-256 del certificado |
  |---|---|
  | Original | `A3:D8:3A:FA:FE:BC:D9:60:8A:88:14:79:21:7C:B0:84:C9:60:E3:A9:95:BD:D2:25:50:DC:36:AF:AE:60:B1:AA` |
  | Lab | `D3:9B:AE:B4:A9:CD:62:7D:18:EE:46:F7:92:F5:00:46:EF:AC:F7:98:BE:12:50:9E:5F:88:3C:B5:E7:EE:2F:91` |

- Si se pierde una llave, las actualizaciones de esa edición ya no se pueden instalar encima. En Google Play se recomienda activar **Play App Signing**, que permite reemplazar la llave de subida.
- Los APK de versiones anteriores a la 3.3.0 firmada (v1.2 a v3.3 con «firma de prueba») tienen otra firma. Para pasar a esta versión hay que **exportar la partida, desinstalar e instalar**, y después importar la partida.

## 4. Cómo publicar una versión nueva (lista de pasos)

1. Sube `VERSION` en `src/data.js`.
2. `node tools/bot.mjs 100` y `node tools/bot.mjs 100 --edition lab` → `RESULTADO: OK, 0 errores`.
3. `node tools/biblia.mjs` y, si cambió algo del negocio, `node tools/simulacion.mjs`.
4. Compila los APK de lanzamiento de las dos ediciones (§3).
5. Publica la web en `gh-pages`: `dist/web/` en la raíz y `dist/web-lab/` en `lab/`. Mira la §7c de la GUIA_IA.
6. `node tools/verify-pages.mjs` (Original) y `node tools/verify-pages.mjs https://juanfeliperico369-stack.github.io/doczero/lab/` (Lab).
7. Copia los APK, los HTML, los zip web y los PDF a `gh-pages/descargas/`, corre `python3 tools/descargas.py <ghp>/descargas` y regenera `EVIDENCIAS.md` (esta sesión no podía crear GitHub Releases ni subir etiquetas).
8. Añade una entrada en `docs/BITACORA.md`.

## 5. Pendientes (en orden; ver también §0b)

0. Temporada 6 y modo infantil: ✅ hechos en la v3.5.0.

1. **Prueba con jugadores reales**: 5 niños y 2 docentes, con el informe CSV de Ajustes.
2. **Probar los APK en teléfonos Android físicos**: rotación, cámara del duelo, botón atrás y rendimiento en gama baja.
3. **Publicar en Google Play**: la cuenta la crea el autor (USD 25); el AAB ya está firmado.
4. ~~Modo infantil~~ ✅ v3.5.0. Falta declararlo en la ficha de Google Play (programa de familias).
5. **Versión en inglés.**
6. **Fase Dios**: la temporada 6 (51–60) está ✅; faltan 61–100.
7. Registrar la **marca** en la SIC y los **derechos de autor** en la DNDA: lo hace el autor con `docs/legal/`.
8. Activar en GitHub la protección de ramas `main` y `gh-pages`, las alertas de Dependabot y el reporte privado de vulnerabilidades (pasos en `SECURITY.md`). La sesión de IA no pudo hacerlo porque no tiene permiso para cambiar la configuración del repositorio.
9. Anuncios y donaciones reales: `CFG.DONATE_URL` y `CFG.ADS` siguen apagados por decisión del autor.

## 6. Coordinación con otras IA

- Existe la rama `ia/antigravity-doczero`, de otra IA (Antigravity/Gemini). Contiene un protocolo de coordinación en `docs/coordinacion/` y no tiene cambios de código.
- Este relevo no la modificó.
- El estado de esta sesión está en `docs/coordinacion/estado-claude.json` y `docs/coordinacion/buzon/claude.md`.
- El código del juego vive en la rama `main`. La rama de trabajo `ccr-e6cbf67c-i23u9a` contiene el mismo historial, y `gh-pages` es solo la salida compilada.

## 7. Reglas que no se pueden romper

1. Un solo HTML que funcione sin internet y sin librerías de red.
2. `RESULTADO: OK, 0 errores` en el bot, para las dos ediciones.
3. Las partidas de versiones anteriores deben seguir cargando: `sanitize` en `engine.js` conserva todos los campos válidos.
4. Las reglas de seguridad de contenido de la Biblia §9.
5. Los créditos: **One Zero por Infinite Tree**.
6. Nada de secretos ni datos personales en el repositorio.
