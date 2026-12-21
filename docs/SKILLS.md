# Skills de Doc Element y del método del autor · instalación por IA

| Skill | Para qué |
|---|---|
| `doc-element-desarrollo` | Código, contenido, pruebas y reglas de Doc Element |
| `metodo-del-autor` | Cómo trabajar en **todos** los proyectos del autor (copiada también en sus otros repositorios) |

Las fuentes están en `.claude/skills/<skill>/SKILL.md` y la copia en `.agents/skills/`. Si cambias una, copia la carpeta a la otra ruta.

## Instalación

| IA | Cómo cargarlas |
|---|---|
| **Claude Code** | Automático: lee `.claude/skills/` y `CLAUDE.md`. Para usarlas en cualquier proyecto: `cp -r .claude/skills/* ~/.claude/skills/` |
| **Codex (ChatGPT)** | Lee `AGENTS.md` y `.agents/skills/`. Para todos tus proyectos: `cp -r .agents/skills/* ~/.codex/skills/` |
| **Gemini CLI / Antigravity** | Leen `GEMINI.md` y `.agents/skills/`. Para todos tus proyectos: `cp -r .agents/skills/* ~/.gemini/skills/` |
| **Cursor** | Lee `AGENTS.md`. También puedes pegar el `SKILL.md` en *Settings → Rules* |
| **ChatGPT, Gemini o Claude en la web** | Sube o pega el `SKILL.md` en las instrucciones del proyecto o del Gem |

Las skills del motor y de los otros juegos (Motor City, Run City, EnCicla, El Metro) se integran desde el repositorio `motorcity`: `node motor.mjs skills --integrar --agente <tu-agente>`.
