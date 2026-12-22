# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · Doc Element

> **Protocolo del autor (vale para toda IA y manda sobre lo viejo): `PROTOCOLO-AUTOR.md`.** Las skills del ecosistema están en `.claude/skills/` y `.agents/skills/`; cómo instalarlas en cada IA: `docs/SKILLS-ECOSISTEMA.md`.

1. **Lee `docs/RELEVO.md`:** §0 trae el método del autor y §0b el plan por fases con estados. Después lee `docs/GUIA_IA.md`.
2. **Sigue las skills del proyecto,** aunque no seas Claude:
   - `.claude/skills/doc-element-desarrollo` (copia en `.agents/skills/`): el código y el contenido;
   - `.claude/skills/metodo-del-autor`: cómo trabajar en todos los proyectos del autor.
   - Instalación por IA: `docs/SKILLS.md`.
3. **Comandos:**
   - `node tools/build.mjs [--edition lab]`;
   - `node tools/seguridad.mjs` (0 problemas);
   - `node tools/bot.mjs 1 [--edition lab]` (OK, 0 errores). Las pruebas largas, solo si el autor las pide.
4. **Al terminar:** una entrada breve en `docs/BITACORA.md`, los estados en `docs/RELEVO.md` §0b y `docs/coordinacion/`.
