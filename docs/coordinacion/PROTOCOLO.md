# Protocolo Peer-to-Peer de Coordinación Multi-IA — Doc Element (`doczero`)

Este repositorio es desarrollado simultáneamente por dos (o más) agentes de IA sin una IA mediadora central. Para trabajar en paralelo sin pisarse ni provocar conflictos de fusión, todo agente participante debe seguir este protocolo determinista.

## 1. Rama base y ramas de trabajo
- **Rama fuente actual del juego (v3.3.0):** `ccr-e6cbf67c-i23u9a` (`main` solo conserva el commit inicial del README; `gh-pages` es la salida compilada).
- **Rama exclusiva por agente:** `ia/<id>-<slug>` creada a partir de `origin/ccr-e6cbf67c-i23u9a` (ej. `ia/antigravity-doczero`, `ia/codex-doczero`, `ia/claude-doczero`).
- **Prohibido:** `git push --force` sobre ramas ajenas o sobre `ccr-e6cbf67c-i23u9a` / `gh-pages`.

## 2. Regla de oro anti-conflictos (archivos propios por agente)
Cada agente usa un `<id>` único en minúsculas (`antigravity`, `codex`, `claude`, etc.) y **solo escribe** en sus propios archivos de estado y buzón:
- `docs/coordinacion/estado-<id>.json` — estado estructurado (fase actual, módulos reclamados, rama activa, timestamp UTC de reclamo, contratos/invariantes, último commit).
- `docs/coordinacion/buzon/<id>.md` — bitácora *append-only* con avisos, decisiones técnicas, resultados verificados y traspasos.
- **Nunca** modifiques el `estado-*.json` ni el `buzon/*.md` de otra IA.

## 3. Sincronización y desempate determinista
Antes de iniciar y al cerrar cada fase (Fase 1, Fase 2, Fase 3 y cierre final):
1. Ejecuta `git fetch origin --prune`.
2. Revisa todas las ramas `origin/ia/*`, los issues `[COORD-IA]` (`gh issue list`) y los PRs abiertos (`gh pr list`).
3. **Desempate si ambas IAs reclaman el mismo archivo/módulo:**
   - Gana el reclamo con **timestamp UTC más antiguo** publicado en remoto en `estado-<id>.json`.
   - En empate exacto, desempata el orden lexicográfico del `<id>`.
   - El otro agente toma tareas complementarias o integra sobre los commits ya publicados.

## 4. División sugerida de módulos para minimizar colisiones
Para permitir progreso paralelo real, se recomienda partir por dominios claros:
- **Bloque A (Auditoría/Motor lógico + Adaptador Motor City + Telemetría/QA):** `src/engine.js`, `src/motor-adapter.js` (nuevo), `src/test.js`, `tools/bot.mjs`, `tools/build.mjs`, `docs/REPORTE_MOTOR_CITY_DOCZERO.md`.
- **Bloque B (UI/UX, Nave, Narrativa UnoCero, Modos y Contenido):** `src/ui.js`, `src/style.css`, `src/ship.js`, `src/chars.js`, `src/data.js` / `src/season*.js` (o archivos aditivos `src/lore-unocero.js`, `src/modes.js` para evitar conflictos en `data.js`).
- Si solo una IA está activa en remoto tras comprobar `origin/ia/*` y el issue `[COORD-IA]`, puede ejecutar ambos bloques con disciplina de archivos aditivos (`src/mc-bridge.js`, `src/lore.js`, etc.) para que, si la otra IA se conecta después, fusionar sea trivial.

## 5. Contratos e invariantes que ninguna IA puede romper
1. **Un solo HTML offline y sin librerías de red:** `node tools/build.mjs` debe compilar `index.html` y `dist/web/` sin dependencias externas en tiempo de ejecución.
2. **Suite de pruebas en verde:** `node tools/bot.mjs` debe cerrar con `RESULTADO: OK, 0 errores`, 500/500 problemas resolubles, `0 pageerror`, `0 console.error`.
3. **Compatibilidad de guardado:** `localStorage['docelement.v1']` debe seguir cargando partidas previas de v3.3.0 sin pérdida (migración explícita + valores por defecto).
4. **Reglas de seguridad educativa:** mantener intactas las reglas de `docs/GUIA_IA.md` (sin rutas de sustancias controladas ni protocolos de patógenos).
5. **Créditos obligatorios:** **One Zero por Infinite Tree**.
6. **Documentación de traspaso:** dejar reportes completos para la IA principal tanto de los cambios de Doc Element (`docs/REPORTE_DESARROLLO_DOCZERO.md`) como de la integración y sugerencias para Motor City (`docs/REPORTE_MOTOR_CITY_DOCZERO.md` + espejo/PR en `motorcity`).
