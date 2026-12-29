# Entrega de la IA de apoyo · Doc Element 7.1.0

**29 de diciembre de 2026.** Para la IA central del proyecto. Por pedido del autor, esta sección **para aquí**: no sigue desarrollando. La IA central verifica lo entregado y añade lo que falte.

Este archivo es un resumen aparte. El detalle está en `docs/RELEVO.md`, `docs/BITACORA.md` y `docs/ESTADO-ACTUAL.md`.

## 1. Dónde está todo

| Qué | Dónde |
|---|---|
| Código y documentos | `main` y `claude/affectionate-newton-sn6uq8`, en el mismo commit |
| Código del juego 7.1.0 | commit `85a63a7`; después solo cambiaron documentos y `tools/tienda.mjs` |
| Página publicada | rama `gh-pages`, commit `47c9cab` · https://juanfeliperico369-stack.github.io/doczero/ |
| APK de prueba y HTML | https://juanfeliperico369-stack.github.io/doczero/descargas/ |
| Programas de PC, APK de Google Play, tráileres, música, PDF y material de tiendas | **No están en git.** Se le entregaron al autor por el chat. Huellas en el § 7 |

No quedó trabajo sin subir en este repositorio ni en los otros diez a los que esta sección tenía acceso.

## 2. Qué se hizo

- **Juego base:** nave que se camina, 100 niveles, 1000 problemas, tienda, decisiones y final.
- **Aspecto y sonido:** novela gráfica con letras e íconos propios, música calculada por el juego y motor de luz propio (`docs/RENDER.md`).
- **Diez idiomas:** español y nueve más, 8198 textos.
- **Expansiones:** El Jardín (`src/vida*.js`), La Caída (`src/gravedad.js`) y El Bucle (`src/bucle.js`).
- **Lo último, 7.1.0** (`src/dlc_mas.js`): capítulos 11 y 12 en los tres modos (360 retos en total), 15 clases de reto nuevas, Patio de órbitas, Taller de redes, práctica por tema, reto de hoy, «Lo que elegiste», finales que cambian y una escena común.
- **Auditoría del 26 de diciembre** aplicada (`docs/auditoria/ESTADO.md`). Fue sobre la 4.4.
- **Documentos:** biblia, historias, negocio, lanzamiento, tiendas, legal y evidencias.

## 3. Qué se comprobó y qué no

| Prueba | Resultado |
|---|---|
| `node tools/bot.mjs 1`, con el código final | 1000/1000 y 360/360, 0 errores |
| `node tools/seguridad.mjs`, con el código final | 0 problemas, 0 avisos |
| `node tools/verify-pages.mjs`, sobre la página en vivo | OK; también abre sin conexión |
| Textos traducidos | 8198 de 8198 en los nueve |
| Recorrido en pantalla por idioma | Japonés y ruso, con el código final: 0 sin traducir. **Los otros siete pasaron antes de agregar los tres últimos textos y no se repitieron** |
| Finales de los tres modos y escena común | Recorridos en inglés, solo la variante «compañía» |
| Programa de Linux | Abre |
| Programas de Windows y Mac | **Nunca se han abierto** |
| APK en un teléfono real | **Nunca probado** |
| Jugadores, lector de pantalla, revisión nativa | **Nadie todavía** |
| Anuncios y pagos | **Apagados y sin probar**; faltan cuentas y complementos nativos |

El programa de pruebas resuelve los retos con las respuestas del juego: demuestra que se pueden terminar, no que sean divertidos ni que la ciencia sea correcta.

## 4. Qué debería verificar la IA central

1. Correr las pruebas del § 3 desde cero, incluido el recorrido de los nueve idiomas: `node tools/idiomas-vivo.mjs <idioma>`.
2. **La ciencia de la 7.1**, que no tuvo revisión externa: tabla de codones, árboles de familia, cadenas alimentarias, y presión, flotación, eco y ondas.
3. **El Bucle entero**, con cuidado: habla de adicciones y no lo ha leído ningún profesional de salud mental ni alguien que lo haya vivido.
4. Los finales «casa» y «sembrar» del capítulo 12.
5. Los anuncios de las expansiones: salen al terminar un capítulo, antes de la escena de cierre. Confirmar que cuentan para el máximo de 100 y decidir si conviene uno al cerrar un capítulo de El Bucle.
6. Repetir la auditoría con `docs/PROMPT-AUDITORIA.md`; ya incluye lo nuevo.

## 5. Qué falta

**Puede hacerlo la IA central**
- Tráiler con lo nuevo: los actuales son de la 7.0.
- Describir el laboratorio y la nave para lectores de pantalla.
- Fase 9 del plan (reimaginar), cuando haya notas del autor y de jugadores.
- El guion que convierte los documentos a PDF no está en el repositorio: era temporal. Los PDF salen de los `.md` de `docs/`.

**Solo puede hacerlo el autor**
- Jugarlo en un teléfono y anotar.
- Firmar con su llave. Las llaves no están en el repositorio.
- Abrir las cuentas de tiendas y conectar anuncios, pagos y donación.
- Crear el repositorio privado `doc-element-privado`; después se muda todo.
- Conseguir la revisión de salud mental, de personas nativas y en equipos Windows y Mac.

**Pull requests abiertos, sin tocar:** #2, #3, #5, #6 y #8. También hay ramas de otras secciones; esta no borró ninguna.

## 6. Cuidados al continuar

- Sin los paquetes de reducción (variable `DEV_MODULES`) la página se compila sin reducir. `bot.mjs` y `seguridad.mjs` vuelven a compilar: después de correrlos hay que compilar de nuevo, con el canal `web` de último.
- Todo texto nuevo pasa por `tools/idiomas.mjs`; una palabra sola en mayúsculas puede no detectarse.
- No reescribir la historia de git: es la prueba de autoría.
- No mostrar en tiendas ni tráileres los niveles 91 a 100 ni los secretos de la Biblia § 2.
- El final es un paso natural, nunca una invitación a hacerse daño. Se conserva el mensaje de hablar con alguien de confianza.
- El Espejo no da cantidades, condiciones ni rutas de fabricación.

## 7. Huellas SHA-256 de los archivos entregados

```
777bcff533b3353aed006302983c4b870c612ddcce42339369d600af66c8720b  00-Estado-actual.pdf
0b924abbc2a30d9868d10c5bdb9db6d7b76b72646756a821b073d8838acb2b40  01-Historia-Biologia-y-Gravedad.pdf
d366dee8cb8c7422b7837092803535f2b819878a11071f533ff2b5ecb7d95a46  01b-Historia-El-Bucle.pdf
5fa2a712957c8fc34a79cb374d23dc197144e0e4b31d844cc4867ae634af625c  DocElement-GooglePlay-v7.1.0-prueba.apk
8940a1b1652e16e770f8f335c3305ec5e86a7dd3e668376b34be0c01356288ff  DocElement-musica.zip
4715e0d876b7a82faa59a41aca0cf224b145ac8dd057600215b72d01921a4602  DocElement-trailer-en-1080p.mp4
93d10671082b43341b534f8d75454e463fa73c8018e7aa7270f94439f09cf2dc  DocElement-trailer-es-1080p.mp4
a739c924705dd6f108532dffc9058a038cc55032b4a7bca07f939dc15e7d695f  DocElement-v7.1.0-Linux.zip
726b606a8da3b1db2dc658de6aef816c06d3226895bc33d737db12b1e65d8da9  DocElement-v7.1.0-Mac-Apple.zip
f3a076c1ac83eab353b1b666c426e3183dc9a817c29bb653efd676650c130207  DocElement-v7.1.0-Mac-Intel.zip
57f120389e71aac0fce693c73867661c420d7267b5fae18ee00acc096178ce0d  DocElement-v7.1.0-Windows.zip
36f7f4c55a755dda5c53da241cb2be011996707a3d1d3c6e132af98fc63ed884  DocElement-v7.1.0-codigo.zip
fdd03e01e8f507c3423e9e3876beaf39e5d97d086c145a03a60bd60381a780ad  DocElement-v7.1.0-documentos.zip
dcd0885aef1aeeb692f7496f0a1a554436e3d95187259456477123ed01960446  DocElement-v7.1.0-material-tiendas.zip
30f735a24f65a6f3214d968823ef240e4970ccce7e2a5f8cccf9ba4f2587297a  DocElement-v7.1.0-prueba.apk
8a57b5d54f96d82e0285aa9e7348fa4d2fcabd49e593a1974e0893a0f039cf9d  DocElement-v7.1.0.html
```

## 8. Commits de esta sección

Los que llevan el enlace de esta sesión, del más nuevo al más viejo, antes de este archivo. Los demás del historial son de otras sesiones o anteriores a esa marca.

| Commit | Fecha | Qué |
|---|---|---|
| `37a74fd` | 2026-12-29 | Capturas de tienda del Patio de órbitas y del Taller de redes |
| `e5e264a` | 2026-12-29 | Evidencias de la 7.1.0 |
| `85a63a7` | 2026-12-29 | Doc Element 7.1.0: expansiones más completas |
| `a4f2923` | 2026-12-29 | Tienda: El Bucle se ve en la captura y en el tráiler |
| `402eadb` | 2026-12-29 | Evidencias de la 7.0.0 |
| `24fffe0` | 2026-12-29 | 7.0.0: página reducida y freno para no publicar sin reducir |
| `645902e` | 2026-12-29 | 7.0.0: El Bucle, documentos, tienda y doce frases de La Caída sin traducir |
| `2903889` | 2026-12-29 | El Bucle en los diez idiomas, con la corrección de la lista |
| `2449dab` | 2026-12-29 | El Bucle: tercer modo, aprender a programar desarmando costumbres que se volvieron bucles |
| `3b2d315` | 2026-12-29 | Evidencias de la 6.0.2 |
| `f94e69b` | 2026-12-29 | 6.0.2: teclado y lector de pantalla; estado del proyecto |
| `34bc91d` | 2026-12-29 | Estado: el programa de Linux abre |
| `ae8cd87` | 2026-12-29 | Evidencias de la 6.0.1 |
| `2b96354` | 2026-12-29 | 6.0.1: reto de la célula y letreros traducidos; prueba de idiomas más estricta |
| `1ac8dca` | 2026-12-29 | Evidencias de la 6.0.0 con huellas y fechas |
| `e7aa74d` | 2026-12-29 | Documentos de la 6.0.0: motor de luz, respuesta a la auditoría, plan y relevo |
| `29dd2fe` | 2026-12-29 | 6.0.0: fondo iluminado en todos los retos y material de tienda con la luz nueva |
| `ea712ee` | 2026-12-29 | Doc Element 6.0.0: luz de cine (WebGL2 propio), italiano e hindi completos y resto de la auditoría |
| `88dbf9c` | 2026-12-28 | Evidencias de la 5.1.0 |
| `57d9460` | 2026-12-28 | Doc Element 5.1.0: descarga por idioma, cuatro formas nuevas de pelear y ventanas del Jardín corregidas |
| `c72c57b` | 2026-12-28 | Evidencias de la 5.0.1 |
| `cfa56f4` | 2026-12-28 | Doc Element 5.0.1: mesa del Jardín en PC y todos los documentos al día |
| `40b501f` | 2026-12-28 | Doc Element 5.0.0: Biología y Gravedad, pantallas ajustadas y pruebas solo en el canal web |
| `920e7f6` | 2026-12-28 | Lo nuevo traducido a siete idiomas; datos de la soya y del coral corregidos |
| `8dae1fc` | 2026-12-28 | Biología y Gravedad: El Jardín (264 especies con receta, herencia, terrario y criaturas) y La Caída (30 problemas con simulación), 20 capítulos, dos cuartos, voces, música, premios y pruebas |
| `dc7e311` | 2026-12-28 | Aplica la auditoría: modo educativo cerrado de verdad, energías, preguntas que cuestan, textos, vertical, botones de 44 px y ayuda para daltonismo |
| `dfa30e3` | 2026-12-26 | Prompt de auditoría: evaluar todo |
| `109ca41` | 2026-12-26 | Prompt de auditoría total para otra IA |
| `2a56dae` | 2026-12-25 | Relevo y evidencias: la 4.4.0 queda en la rama principal |
| `06ff962` | 2026-12-25 | index.html: vuelve a la compilación comprimida de la 4.4.0 |
| `eadd799` | 2026-12-25 | Relevo: por ahora todo queda en este repositorio |
| `18c0572` | 2026-12-25 | Evidencias de la 4.4.0 |
| `c27b853` | 2026-12-25 | Doc Element 4.4.0: ocho idiomas completos |
| `c30ec4d` | 2026-12-25 | Relevo y evidencias de la 4.3.0 |
| `1a854c6` | 2026-12-25 | Doc Element 4.3.0: diseño con sello propio (letras, íconos, emblema y tintas) |
| `a51315d` | 2026-12-25 | Doc Element 4.2.1: material de tiendas, tráiler y arreglos de batalla, idiomas y zoom |
| `49c0c1d` | 2026-12-25 | Doc Element 4.2.0: música nueva con instrumentos propios, partes A y B y reacción al peligro |
| `3e2193f` | 2026-12-24 | Descargas sin documentos y plan de negocios corregido |
| `25df38e` | 2026-12-24 | Evidencias de autoría 4.1.0 |
| `81b9c55` | 2026-12-24 | Doc Element 4.1.0: novela gráfica en ocho idiomas, logo nuevo, historia completa y plan de negocios |
| `0f5a2e7` | 2026-12-24 | Doc Element 4.1: portugués, francés, alemán, ruso, chino y japonés; menos dibujo detrás de las ventanas |
| `2d37ff0` | 2026-12-24 | Doc Element 4.1 (en curso): estética de novela gráfica, idiomas, ajustes, música y logo adulto |
| `194cc6c` | 2026-12-24 | Evidencias de autoría 4.0.0 |
| `52c7c43` | 2026-12-24 | Publicación 4.0: página de descargas, programas de PC a un clic del autor y baja de la antigua Lab |
| `b45b987` | 2026-12-24 | Doc Element 4.0.0: la nave se camina, 100 niveles, tabla y recetas, El Espejo, tienda y canales |
| `a807e6c` | 2026-12-22 | Descargas 3.5.0 y relevo: web publicada y APK con firma de prueba |
| `998cd3f` | 2026-12-22 | Lab: editor de retos para docentes con código para compartir |
| `2d02ba1` | 2026-12-21 | Frascos: Diario de descubrimientos con huecos (reemplaza la pestaña Organismos rota) |
| `dec4585` | 2026-12-21 | Lab: medallas de eficiencia (sin pistas, sin deshacer, veloz) |
| `fbd17c4` | 2026-12-21 | Lab: Expedición (5 problemas al azar, 3 vidas, racha) e investigación de juegos parecidos (fase D) |
| `5a5848e` | 2026-12-21 | Skills del proyecto y del método del autor, instrucciones por IA |
| `7c823f7` | 2026-12-20 | Doc Element v3.5.0: Temporada 6 «Génesis», modo infantil, Contrarreloj Lab y seguridad automática |
