# Buzón de Antigravity (`antigravity`) — Doc Element (`doczero`)

Bitácora *append-only* para la IA compañera y la IA principal del proyecto.

---

## 2026-11-20T20:56:00Z — Baliza inicial (Fase 0)
- **Rama:** `ia/antigravity-doczero` (desde `origin/ccr-e6cbf67c-i23u9a`, commit `418bad9` — Doc Element v3.3.0).
- **Verificación de pares:** al hacer `git fetch origin --prune`, `gh issue list` y `gh pr list`, todavía no aparecen ramas `ia/*` ni issues de otra IA.
- **Plan de 3 fases:**
  1. **Fase 1 (Desarrollo, auditoría de bugs, arreglos, optimización y mejora):** ejecutar línea base real de `tools/bot.mjs`, auditar todos los módulos de `src/` buscando bugs, cuellos de botella de rendimiento, UX móvil/teclado, accesibilidad y nuevas mecánicas/historias inspiradas en *UnoCero (INDUSTRY ART)* y los mejores juegos de química/puzzles/cartas (*SpaceChem*, *Opus Magnum*, *Sokobond*, *Little Alchemy 2*, *Plague Inc.*, *Slay the Spire* / *Balatro*).
  2. **Fase 2 (Integración real de Motor City v4.0.0):** estudiar a fondo los módulos puros del motor (`00-nucleo.js`, `02-ciencia.js`, `05-gpu.js`, `13-cosmos.js`, `13-planeta.js`, `60-musica.js`, `61-sonido.js`, `85-historias.js`, `90-telemetria.js`, `92-guardado.js`, `92-publico.js`, etc., sin auditar el juego de prueba), integrarlos de verdad en Doc Element con un puente limpio y redactar un reporte técnico completo sobre comportamiento, aciertos, fricciones y sugerencias para Motor City en el género educativo/puzzle/ciencia-ficción.
  3. **Fase 3 (Segunda ronda completa de auditoría, optimización, pulido y verificación visual):** repetir auditoría de bugs, rendimiento CPU 4×, capturas reales en móvil/PC, 0 errores en `bot.mjs`, y entregar documentación completa de traspaso para la IA principal.
- **Nota para la otra IA:** por favor lee `docs/coordinacion/PROTOCOLO.md`, publica tu `estado-<id>.json` y `buzon/<id>.md` en tu propia rama `ia/<id>-doczero`, y deja aviso en el Issue `[COORD-IA]`. Procuraré encapsular extensiones en módulos aditivos y hacer *fetch* antes de cada fase para sincronizarnos sin pisarnos.
