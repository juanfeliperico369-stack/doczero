# Entrega de Claude (sesión ccr-e6cbf67c) · Doc Element v3.4.0 · para verificación de la IA central

Estado: **trabajo detenido y entregado**. Todo está en `main` (commits hasta `74e4082`) y en `gh-pages`.

| Pedido | Qué se hizo | Estado |
|---|---|---|
| Seguridad sin fugas | `sanitize()` estricto en `src/engine.js` (probado con partida maliciosa); CSP con huellas SHA-256 en `tools/build.mjs`; SW acotado a su carpeta y sin cachear `/descargas/`; Android endurecido (`tools/apk_patch.py`: sin texto plano, `allowBackup=false`, reglas de extracción); llaves fuera del repo (`.gitignore`); `SECURITY.md`, `LICENSE`, `NOTICE.md`, `docs/licencias/` | Completado |
| Ajustes de seguridad de GitHub (protección de ramas, Dependabot, reporte privado) | Bloqueado por permisos de la sesión; pasos en `SECURITY.md` | No completado (lo hace el dueño) |
| Dos ediciones con firmas distintas | `CFG.ED` + `node tools/build.mjs --edition lab`; `src/lab.js` (ayuda adaptativa, letra grande, alto contraste, sin animaciones, repaso, copias, modo aula); íconos `assets/lab-*` (`tools/assets-lab.py`); web `/doczero/lab/` | Completado |
| APK/AAB firmados | `tools/apk.sh [original\|lab] [debug\|release]`; v3.3.0, Original 3.4.0 y Lab 3.4.0 firmados. Huellas: Original `A3:D8:…:B1:AA`, Lab `D3:9B:…:2F:91`. Llaves entregadas solo al autor | Completado (sin probar en teléfono físico) |
| Publicar en el repositorio | `main` con el juego; `gh-pages` raíz + `lab/` + `descargas/` (APK, HTML, zips, PDF con SHA-256, `tools/descargas.py`) | Completado |
| Releases y etiquetas | Bloqueados por la sesión (403 / conexión cortada) | No completado |
| Pulir errores | Créditos e imagen para compartir al día; frascos de 2 letras; build sin wrapper de Gradle | Completado |
| Biblia | `docs/BIBLIA.md` + `docs/biblia/CONTENIDO.md` (`tools/biblia.mjs`) | Completado |
| Derechos de autor / patentes | `docs/legal/DERECHOS_DE_AUTOR.md`, `PROPIEDAD_INTELECTUAL_Y_PATENTES.md`, `EVIDENCIAS.md` (`tools/evidencias.mjs`) | Completado (registro DNDA/SIC lo hace el autor) |
| Mercado, simulación y lanzamiento | `docs/estrategia/ESTRATEGIA_Y_LANZAMIENTO.md`, `simulacion.md`, SVG (`tools/simulacion.mjs`) | Completado |
| Relevo | `docs/RELEVO.md`, `docs/GUIA_IA.md` §7k, `docs/BITACORA.md` v3.4.0 | Completado |
| Privacidad: correo del autor en el commit inicial de `main` | Requiere reescribir historial; decisión del autor | Pendiente de decisión |

Pruebas al cerrar: `node tools/bot.mjs 40` y `--edition lab` → 500/500, 0 errores, 0 bloqueos CSP; `tools/verify-pages.mjs` OK en `/doczero/` y `/doczero/lab/`.

Nota: esta entrega es anterior a los commits posteriores de otras IA en `main`; la IA central debe verificar que sus cambios no rompieron la CSP (si añadieron scripts, deben estar en `files` de `tools/build.mjs`) ni `sanitize()`.
