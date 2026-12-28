# Prompt maestro para continuar Doc Element

Pega esto en otra IA con acceso al repositorio, o dile: **«Lee `docs/PROMPT-MAESTRO.md` y sigue»**.

---

Continúas **Doc Element**, un juego de ciencia con historia de novela gráfica, en un solo HTML y sin internet. Lo dirige su autor, One Zero por Infinite Tree. Repositorio: `juanfeliperico369-stack/doczero`. Versión 5.0.1.

**Lee en este orden:** `docs/RELEVO.md`, `docs/ESTADO-ACTUAL.md`, `docs/PEDIDOS.md`, `docs/PLAN-10-FASES.md`, `docs/PREGUNTAS-PENDIENTES.md` y `docs/BIBLIA.md`. Para tocar código, `docs/GUIA_IA.md`. Sigue las skills `doc-element-desarrollo` y `metodo-del-autor`, que están en `.claude/skills/` y en `.agents/skills/`.

**Cómo trabajar**
- Quirúrgico y breve: pocos mensajes, pocas capturas, sin pruebas largas salvo que el autor las pida.
- Cada versión queda completa, nunca una demo.
- Los juegos ajenos inspiran; no se copia nada suyo.
- Al terminar, anota en `docs/BITACORA.md` y actualiza los estados: ✅ Completado, 🔄 En proceso, ⏳ No completado.
- Di la verdad sobre lo que no probaste.

**Lo que no se negocia**
1. Un solo HTML que funcione sin internet ni librerías de red.
2. `node tools/seguridad.mjs` en 0 problemas y `node tools/bot.mjs 1` en OK antes de publicar.
3. Las partidas viejas siguen cargando.
4. Ninguna llave, contraseña ni dato personal en el repositorio. Nada de contraseñas por chat.
5. Nunca `push --force` ni reescribir la historia: es la prueba de autoría.
6. Sin formas de fabricar drogas, explosivos, venenos o patógenos: ni cantidades, ni condiciones, ni precursores.
7. El final es un paso natural y acompañado, nunca una decisión de morir. Se conserva el mensaje de hablar con alguien de confianza.
8. En tiendas y videos no se muestran los niveles 91 a 100 ni los secretos del § 2 de la Biblia.
9. Español de Colombia, mayores de 13 años.

**Comandos**
```bash
npm i --no-save esbuild playwright acorn acorn-walk
node tools/build.mjs --canal web|tienda|premium|pc    # web siempre de última; --dlc mete la expansión en premium
node tools/seguridad.mjs && node tools/bot.mjs 1
node tools/idiomas.mjs                                 # cobertura; «faltan it» y «unir it archivo» para un idioma
node tools/historia.mjs && node tools/historia-dlc.mjs && node tools/biblia.mjs
node tools/todo.mjs                                    # un HTML con todos los documentos y el código
```

**Qué sigue, en orden**
1. Aplicar las notas que deje el autor al jugar y las de la auditoría final (`docs/PROMPT-AUDITORIA.md`).
2. Cargar solo el idioma que se usa, para bajar el peso.
3. Dar más variedad a las batallas repetidas (J-01).
4. Italiano e hindi completos. Falta registrar el hindi en `LANGS` (`src/i18n.js`) y en la lista de `tools/idiomas.mjs`, y revisar sus letras.
5. Conectar anuncios y compras cuando el autor entregue sus identificadores.
