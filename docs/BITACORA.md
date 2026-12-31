# Bitácora de Doc Element

## v7.2.0 — La Órbita y controles (2026-12-30)
Pedido del autor: investigar partidas reales de las referencias, diseñar controles más detallados e intuitivos, mecánicas nuevas para jugar desde la barra de tareas del PC o desde las notificaciones del celular, y un reporte completo.
1. **Investigación:** capturas reales de Steam de Task Bar Hero, Rusty's Retirement, Opus Magnum y otros (`estrategia/INVESTIGACION-JUGABILIDAD.md`). Las capturas no entran al repositorio.
2. **La Órbita (`src/orbita.js`):** atrapar átomos que forman moléculas reales, pedido ×3, cadena de aciertos, dron de la tripulación, modo concentración, radicales y cometas. En PC es una ventana sobre la barra de tareas (`tools/pc.mjs`: `preload.js` con solo dos mensajes). En el navegador, una ventana flotante o una franja. En Android, expediciones por notificación (`@capacitor/local-notifications`, ajuste `ntf`). Partida: `S.orb` en `sanitize`.
3. **Controles (`src/mando.js`, `CONTROLES.md`):** cuatro gestos, hoja según la zona (F1, ? o Select), mando en menús con foco por dirección, Start abre el menú y F2 abre La Órbita.
4. **Idiomas:** 111 textos nuevos en los nueve; van 8317. `tools/idiomas.mjs` ya lee los dos módulos nuevos.
5. **Pruebas:** seguridad 0 problemas, `bot.mjs 1` OK y en inglés no queda nada sin traducir. **Falta:** probar en Windows, Mac, un teléfono y con mandos reales.
6. `REPORTE-COMPLETO.md`: el juego entero en una página.

## v7.1.1 — Otras frecuencias (2026-12-29)
Pedido del autor: un puente entre sus historias, sin que ninguna dependa de otra.
1. **La Antena** guarda ahora el cuaderno de Duarte: seis anotaciones de señales que no eran para la nave. Aparecen al terminar los niveles 62, 66, 72, 78, 84 y 90. Código: `LEJOS` en `src/ui/6-nave-gente.js`.
2. No nombran otro juego, no dan nada y no tocan el final. Reglas y mapa del puente: `PUENTE.md`.
3. **Idiomas:** 8 textos nuevos en los nueve; van 8206.
4. **Falta:** publicar esta versión en la página y rehacer el APK (la página sigue en la 7.1.0).

## v7.1.0 — Expansiones más completas (2026-12-29)
Pedido del autor: «Mejora los DLC, hazlos más completos». Faltaba variedad en El Jardín, un taller libre en La Caída y El Bucle, practicar un tema suelto y que la nave recordara las decisiones.
1. **`src/dlc_mas.js`:** capítulos 11 y 12 en los tres modos (60 retos más, van 360) y 15 clases de reto: 3 minijuegos en El Jardín, 6 problemas en La Caída y 6 en El Bucle.
2. **El Jardín:** los minijuegos nuevos entran en los doce capítulos, así ya no se repiten los mismos tres.
3. **Talleres libres:** Patio de órbitas (gravedad real de todos con todos) y Taller de redes (se dibuja, se programa y se comparte con un código).
4. **En los tres:** practicar un tema, reto de hoy, «Lo que elegiste», finales que cambian según las decisiones y una escena común al terminar los tres.
5. Seis objetos y cinco logros nuevos. Los logros viejos siguen pidiendo diez capítulos: nadie pierde nada.
6. **Idiomas:** 359 textos nuevos en los nueve; van 8198. `tools/idiomas-vivo.mjs` recorre también lo nuevo.
7. **Falta:** que el autor lo juegue; que un profesional de salud mental lea también los capítulos 11 y 12 de El Bucle.

## v7.0.0 — El Bucle (2026-12-29)
Pedido del autor: otra expansión sobre adicciones, resolviendo problemas al estilo *hacking* y aprendiendo a programar.
1. **Tercer modo, `src/bucle.js`:** lenguaje de bloques propio, 28 clases de reto, 10 capítulos, 100 retos, 10 dilemas, modo sin fin y vista en Python.
2. **Historia:** un telar acoplado por fuera, Hilo y diez personas que escribieron sus costumbres. Con cuarto, tema de música, dos mascotas, tema, casco y estela.
3. **Trato del tema:** sin vergüenza, sin cantidades ni ataques reales, y con ayuda en pantalla. Datos y fuentes en `historia/SINOPSIS-EL-BUCLE.md`.
4. **Idiomas:** 363 textos nuevos en los nueve; van 7844.
5. **Fallo viejo corregido:** en La Caída, doce explicaciones salían en español en los otros idiomas. `tools/idiomas-vivo.mjs` ahora recorre los tres modos y las habría visto.
6. Se vende aparte: `--dlc2`. **Falta:** que lo lean un profesional de salud mental y alguien que haya vivido una adicción.

## v6.0.2 — Teclado y lector de pantalla (2026-12-29)
1. `src/lector.js`: cada ventana se anuncia con su título, recibe el foco, no lo deja salir y lo devuelve al cerrar. Lo de atrás queda quieto.
2. Nombre para el lienzo del laboratorio y el botón de vaciar del reactor.
3. No se bloquea nunca la ficha de resultados (`#ov`): al probarlo, tapaba el botón de seguir por un instante. El bot lo atrapó antes de publicar.
4. **Falta:** describir con palabras el laboratorio y la nave, y probarlo con alguien que use lector de pantalla.

## v6.0.1 — Sin restos de español (2026-12-29)
1. En los otros idiomas quedaban en español el reto de las partes de la célula, dos letreros de la defensa y algunas palabras sueltas («premio», «Fórmula», «escucha…»). Son 54 textos nuevos, traducidos a los nueve idiomas: van 7481.
2. `tools/idiomas-vivo.mjs` ahora juega también ese reto y detecta frases traducidas a medias. Da cero en los nueve.
3. **Ojo:** después de `unir`, corre `node tools/idiomas.mjs` sin argumentos antes de compilar. Es lo que actualiza las claves.

## v6.0.0 — Luz de cine (2026-12-29)
Pedido del autor: aplicar los recursos de renderizado sin perder el arte, aplicar la auditoría y dejar la versión definitiva.
1. **Motor de luz propio** (`src/luz.js`): los 22 recursos pedidos, uno por uno, en `docs/RENDER.md`. El dibujo de tinta queda debajo; si el equipo no puede, se apaga solo.
2. **Italiano e hindi completos.** Van diez idiomas, con 7427 textos cada uno.
3. **Auditoría:** `ui.js` partido en siete, ficha de batalla corta, zonas de 44 px, energías comparadas con tablas y una prueba que juega en cada idioma y falla si ve español. Encontró 30 textos; corregidos. Estado de cada nota en `docs/auditoria/ESTADO.md`.
4. **Ciencia:** *Deinococcus* no forma esporas y en el demonio de Maxwell cuesta borrar, no recordar.
5. **Material de tienda** y tráiler rehechos con la luz nueva.
6. **Publicado.** Bot 1000/1000 y 200/200, seguridad en 0. **Pendiente:** verlo en un teléfono y una tarjeta gráfica reales, personas, revisión nativa, cuentas de tiendas y repositorio privado.

## v5.1.0 — Más liviana y con más formas de pelear (2026-12-28)
Pedido del autor: seguir con el plan.
1. **Fallo grave corregido.** En la 5.0.0 y la 5.0.1, las ventanas de acierto, de fallo y del herbario de El Jardín y La Caída quedaban detrás de la pantalla. El bot no lo vio porque llama funciones; ahora comprueba que la ventana se vea.
2. **Descarga web (R-01):** cada quien baja solo su idioma. De 1,5 MB a 0,5 MB comprimidos en español y 0,74 MB en inglés. El HTML único, el APK y los programas traen todos.
3. **Batallas (J-01):** cuatro formas nuevas desde el nivel 11, sin jefes ni las que mutan: golpe cargado, aguanta, punto débil y coraza. Textos en ocho idiomas.
4. **Cultivos:** cruces comprobados con estudios (`estrategia/INVESTIGACION-DLC.md`). Se corrigió la lechuga: no fue la primera verdura comida en el espacio.
5. **Tráiler** nuevo de 58 s, en español e inglés, con los dos modos.
6. **Publicado.** Bot 1000/1000 y 200/200, seguridad en 0, página OK. **Pendiente:** italiano e hindi, notas del autor, auditoría final.

## v5.0.1 — Biología y Gravedad (2026-12-28)
Pedido del autor: dos modos nuevos, biología y matemáticas con física, precios nuevos y todos los documentos al día.
1. **El Jardín:** 264 especies con receta, herencia, terrario, taller de criaturas y la Ceiba.
2. **La Caída:** 30 problemas con escena, de sumar agua a la relatividad, y la Brújula.
3. **Los dos:** 20 capítulos, 200 retos, 20 dilemas, modo sin fin, diez premios, dos temas de música y dos cuartos.
4. **Ocho idiomas:** 1146 textos nuevos en cada uno. **Auditoría:** energías, modo educativo, botones y textos corregidos antes de esto.
5. **Negocio:** todo por 5 USD, máximo 100 anuncios, GOG en la lista y simulación con supuestos prudentes: lo más probable es no recuperar todos los gastos opcionales.
6. **La 5.0.1** corrige la mesa del Jardín en PC: se cortaba la última columna. **Publicado** en la web, con APK de prueba y paquetes de PC compilados. Bot 1000/1000 y 200/200; seguridad en 0.
7. **Pendiente:** teléfonos y personas reales, revisión nativa, cuentas de tiendas, italiano e hindi, auditoría final.

## Prompt de auditoría (2026-12-26)
Pedido del autor: un prompt para que otra IA audite todo el proyecto, deje sus notas en el repositorio y diga con crudeza qué le espera.
1. **`docs/PROMPT-AUDITORIA.md`:** once fases (juego, código, rendimiento, ciencia, historia, idiomas, arte, negocio y reflexión), formato de hallazgos, notas e informe final. El auditor no arregla nada: solo escribe en `docs/auditoria/`.
2. Sus comandos se probaron en una copia limpia del repositorio.
3. **Sigue:** con ese informe se hacen el plan de negocios y la simulación definitivos. El juego no cambió: sigue la 4.4.0.

## v4.4.0 — Ocho idiomas completos (2026-12-25)
Pedido del autor: terminar los seis idiomas que faltaban y entregar todo.
1. **Portugués, francés, alemán, ruso, chino y japonés pasan de 39 % a 100 %:** 3705 textos nuevos por idioma (retos, preguntas, lecciones, reacciones, bitácora de Doc y las diez temporadas). Ya nada sale en inglés de relleno.
2. **Nombres unificados** en todas las pantallas: los siete elementos imposibles, ÉTER, Doc y la Ouroboros.
3. **Error corregido:** los nombres con «de» se retraducían como si fueran un conteo («Chlorure sur sodium»). Ahora «{} de {}» solo acepta números y lo ya traducido no se vuelve a tocar.
4. **Ajustes de pantalla:** botones del laboratorio más cortos en ruso y alemán; los símbolos de la tabla ya no se parten en chino y japonés.
5. **Rendimiento:** un idioma completo ya no abre también el diccionario inglés. El HTML pasa de 1582 a 2144 KB por los textos nuevos.
6. **Pendiente:** ninguna traducción fue revisada por una persona nativa.

## v4.3.0 — Taller: diseño con sello propio (2026-12-25)
Pedido del autor: que no parezca hecho por una IA; tipografías nuevas, dibujos más originales sin cambiarlo todo, terminar lo que falte y optimizar.
1. **Letras propias:** títulos tallados, letra de lectura nueva y 103 íconos dibujados para el juego. Ya no se usan los emoji del equipo, así que se ve igual en todos.
2. **Tintas de imprenta** en lugar de neón; se quitaron los halos, las transparencias de vidrio y los rótulos en mayúsculas espaciadas.
3. **Emblema:** la serpiente hexagonal (el benceno y la nave Ouroboros) está en la portada, el ícono, ÉTER, el cómic y las tiendas.
4. **Doc con detalle:** manos de verdad, orejas, lápiz, mechón blanco, gafete tachado, bolsillo, parche y bata quemada.
5. **Laboratorio:** cada elemento con su propia tinta, cerca del código de color de los modelos moleculares; átomo lleno si está completo, hueco si le faltan enlaces.
6. **Corregido de paso:** el título de la portada se salía en vertical; el botón Fusionar quedaba apretado; las fichas eran ilegibles en el tema Cuaderno.
7. **Material de tiendas** rehecho con el diseño nuevo.

## v4.2.1 — Material de tiendas (2026-12-25)
Pedido del autor: preparar lo que piden Google Play y Steam.
1. **`node tools/tienda.mjs`** saca todo del juego: ícono, portadas, cápsulas de Steam, 10 capturas (limpias y con frase) y un tráiler de 50 segundos a 1080p, en español e inglés. Queda en `dist/tienda/`, que no se sube a git.
2. **Textos y formularios:** `docs/estrategia/MATERIAL-DE-TIENDAS.md`.
3. **Errores que aparecieron al hacer las capturas, corregidos:** los números de las barras de batalla salían cortados; la propagación mostraba 1.7999999999999998; en otros idiomas quedaban en español los avisos de medallas, el elemento nuevo y la propagación; el zoom hecho con los dedos se perdía al cambiar la resolución.

## v4.2.0 — Música nueva (2026-12-25)
Pedido del autor: mejorar la música.
1. **Instrumentos de verdad, calculados por el juego:** piano, piano eléctrico, guitarra, marimba, campana, cuerdas, coro, chelo, violín, flauta, bajo y batería. Sin archivos ni música ajena.
2. **Los 18 temas tienen parte A y parte B,** contracanto, redobles y una segunda vuelta con variaciones. Cada temporada tiene su propio conjunto.
3. **Responde al juego:** en batalla entran más instrumentos cuando sube el peligro; detrás de una ventana suena como en el cuarto de al lado.
4. **Mezcla:** estéreo, sala, volumen parejo entre temas y menos graves, para que se oiga en un celular. Con ahorro de batería se apaga la sala.
5. **Medido, no escuchado por una persona:** `node tools/musica.mjs` da los 18 temas en OK. Falta la opinión del autor.

## v4.1.0 — Novela gráfica en ocho idiomas (2026-12-24)
Pedido del autor: Doc adulto en el logo, juego para mayores de 13 años con modo educativo, mejores ajustes y música, estética de cómic, idiomas, optimización y todos los documentos.
1. **Dibujo de novela gráfica** que cambia con cada temporada. Logo nuevo con Doc adulto.
2. **Ocho idiomas.** Español e inglés completos. Portugués, francés, alemán, ruso, chino y japonés: 39 % (historia, menús, sustancias y niveles 1–3); el resto sale en inglés. Traducción sin revisar por personas nativas.
3. **Ajustes por pestañas** y modo educativo en lugar del infantil. **18 temas** de música y sala para oírlos.
4. **Más liviano:** código minificado, resolución que se adapta, ahorro de batería y menos dibujo detrás de las ventanas. Con CPU 4 veces más lenta y sin tarjeta gráfica, la nave aún va a unos 20 cuadros por segundo: falta medir en un celular real.
5. **Documentos nuevos:** historia completa, plan de negocios, simulación con datos de 2026, lanzamiento y lista del autor.

## v4.0.0 — El juego completo: la nave se camina (2026-12-24)
Pedido del autor: rehacer el juego, terminar todas las temporadas y dejarlo listo para lanzar.
1. **Mundo:** vista desde arriba, cámara ajustable, 14 cuartos que se abren al avanzar, minimapa, tripulantes e invasiones.
2. **Tabla completa y recetario:** al tocar un elemento sale su receta y el camino para hacerlo.
3. **Temporadas 7 a 10** (niveles 61–100): 1000 problemas en total, cuatro especies, siete elementos imposibles, decisiones y tres epílogos.
4. **Retos nuevos:** preguntas, señales, decisiones, vuelo y defensa a bordo.
5. **El Espejo:** todo se puede crear, también lo oscuro, con una escena de reflexión. Sin instrucciones reales.
6. **Interfaz e íconos nuevos,** 5 temas, 38 objetos con causa en la historia, nivel y monedas.
7. **Una edición y cuatro canales.** La Lab quedó integrada y su partida se importa.
8. **PC:** programas de Windows, Mac y Linux con `tools/pc.mjs`.
9. **Pruebas:** bot 1000/1000 y 0 errores en teléfono, PC y vertical; auditoría 0 problemas; 60 cuadros por segundo en la nave (navegador de escritorio). Linux abre. **Sin probar en equipo real:** Android, Windows y Mac. Anuncios y compras: solo el código, falta conectarlos.

## v3.5.0 — Temporada 6 «Génesis», modo infantil, Contrarreloj Lab y seguridad automática (2026-12-20)
1. **Temporada 6 «Génesis»** (niveles 51–60, `src/season6.js`): Big Bang, polvo de estrellas, supernova, elementos nuevos (oganesón), Titán, sopa primordial, mundo de ARN, especies nuevas, mundos habitables y el jefe «La Semilla». Reutiliza todas las salas. +5 compuestos (HCN, formamida, cianoacetileno, glicolaldehído, gliceraldehído), +6 reacciones reales (Oró, formosa, BMA…), etiqueta `cosmo` ✷, tripulante «Cosmólogo Quispe», logro ⑥ y rango «Sembrador de Universos» (640★).
2. **Modo infantil** (`src/kids.js`, Ajustes → 🧸): la temporada 2 sin drogas, alcohol, tabaco ni adicción; mismos retos y estrellas. Se restaura al apagarlo. Lo prueba el bot.
3. **Edición Lab:** modo ⏱ Contrarreloj (5 moléculas al azar contra tu récord) 🧭 Expedición (5 problemas resueltos al azar, 3 vidas y racha; gancho `DE.lab.onResult` en `win`/`lose`) y 🏅 medallas de eficiencia (sin pistas, sin deshacer, veloz).
8. **Frascos → 📖 Diario** (las dos ediciones): reemplaza la pestaña «Organismos», que mostraba un aviso viejo de la temporada 4. Cada temporada con sus sustancias; los huecos muestran la fórmula al abrir su nivel y hay una sección de secretos.
9. **Lab · 🎓 Editor de retos:** el profe elige hasta 10 moléculas y comparte el código `RETO-DOC|1|título|ids` (validado; el título se limpia); el alumno lo pega y juega con el motor del reto diario.
10. **Publicado:** web 3.5.0 en gh-pages (Original y Lab) y APK 3.5.0 con firma de prueba en `descargas/` (la firma del autor queda pendiente: sus llaves no están en el repositorio).
7. Fase C: skills `doc-element-desarrollo` y `metodo-del-autor`, `CLAUDE.md`/`AGENTS.md`/`GEMINI.md` y `docs/SKILLS.md`. Fase D: `docs/estrategia/INVESTIGACION-JUEGOS-SIMILARES.md`.
4. **Seguridad:** `node tools/seguridad.mjs` (secretos, CSP, librerías fijadas por huella, Android) y CI `.github/workflows/pruebas.yml` (auditoría + bot en las dos ediciones), Dependabot para acciones y CODEOWNERS.
5. Pruebas: bot Original y Lab → `RESULTADO: OK, 0 errores` (600/600 problemas). Auditoría → 0 problemas.
6. Pendiente: ver `docs/RELEVO.md` §5.

## v3.4.0 — Seguridad, dos ediciones, documentación completa y publicación (2026-12-16)
1. **Seguridad:**
   - Las partidas (guardadas o importadas) se validan campo por campo; un archivo manipulado ya no puede inyectar HTML.
   - Política de seguridad de contenido con la huella SHA-256 de cada script.
   - El service worker queda acotado a su carpeta.
   - Android endurecido: sin tráfico sin cifrar, sin copias de la partida por ADB o la nube, sin depuración.
   - Llaves de firma fuera del repositorio; `SECURITY.md`, `LICENSE` propietaria y `NOTICE.md` con las licencias de terceros.
   - Protección de ramas, alertas de Dependabot y reporte privado: pendientes de activar por el dueño en la configuración de GitHub (pasos en `SECURITY.md`); la sesión no tiene permiso para cambiarla.
2. **Dos ediciones del mismo juego:**
   - **Original** (la del autor, `com.infinitetree.docelement`).
   - **Lab** (`com.infinitetree.docelement.lab`, otra firma). Añade ayuda adaptativa, letra grande, alto contraste, modo sin animaciones, repaso rápido, copias automáticas y modo aula. La primera vez trae la partida de la Original.
   - Web: `/doczero/` y `/doczero/lab/`.
3. **APK y AAB firmados** con llaves propias para la v3.3.0, la Original 3.4.0 y la Lab 3.4.0. Los APK, los HTML, los zip web y los PDF se descargan en `…/doczero/descargas/`.
4. **Correcciones:**
   - Los créditos y la imagen para compartir decían temporadas viejas.
   - Los símbolos de dos letras de los frascos chocaban con el número de manos.
   - Compilación de Android sin descargar el wrapper de Gradle.
5. **Documentación:**
   - Biblia del proyecto con un anexo generado desde los datos.
   - Derechos de autor (registro, pruebas y plantillas de reclamación).
   - Propiedad intelectual y patentes (análisis y estrategia).
   - Evidencias con huellas.
   - Investigación de mercado, simulación de 24 meses y plan de lanzamiento.
   - Reporte de relevo.
6. **Publicación:** la rama `main` ahora contiene el juego completo.
7. **Pruebas:** 500/500 problemas y 80 partidas al azar por edición, 0 errores y 0 bloqueos de la CSP.

## v3.3.0 — La tripulación: logros, tripulantes y voz (2026-11-12)
1. Tripulación: al terminar cada temporada despierta un tripulante con su propio aspecto. Se queda en su sala de la nave y, si lo tocas, da un consejo por el intercomunicador.
   - Temporada 1: Ingeniera Vega (Forja).
   - Temporada 2: Farmacéutico Ibarra (Bodega).
   - Temporada 3: Bióloga Nakamura (Genética).
   - Temporada 4: Doctor Adeyemi (Cultivo).
   - Temporada 5: Astrónoma Ríos (Observatorio).
   - En Criogenia se ven las cápsulas abiertas y la cuenta de despiertos.
2. Logros: 19 medallas con barra de progreso (moléculas, fusiones, híbridos, colección, 3 estrellas, escuela, estilo, explorador, racha, orbitales, Eternio, temporadas, rango).
   - Se abren desde el menú o tocando el rango en la cabecera.
   - Al ganar uno, avisa.
3. Premios de logros en el espejo: Casco de forja (Forjador), Órbitas (Cuántico) y Traje dorado (Tesis aprobada).
4. Voz: en Ajustes, «Leer en voz alta» usa el sintetizador del dispositivo para leer a ÉTER, a Doc, a la tripulación y los pasos de la Escuela. Cada personaje tiene su tono. El botón 🔊 del intercomunicador repite la frase actual aunque la voz esté apagada.
5. Al importar una partida, también se carga el aspecto del personaje.

## v3.2.0 — Temporada 5: TESIS y Observatorio (2026-11-11)
1. 10 niveles nuevos (41–50) y 100 problemas: orbitales, tabla periódica, luz, estrellas, energía, electricidad, materiales, catálisis, cuántica y el Demonio de Maxwell. El juego llega a 50 niveles y 500 problemas.
2. Sala nueva: el **Observatorio**, una cúpula en el techo de la nave (`src/obs.js`).
   - Orbitales: pones electrones en cajas siguiendo las reglas de Aufbau, Hund y Pauli. Cada error explica la regla que se rompió.
   - Al terminar se ve la configuración (1s² 2s² 2p⁴…) y se une a lo de siempre: los electrones sin pareja son las «manos» del laboratorio.
   - Espectros: identificas uno o varios elementos por sus líneas de emisión reales (aproximadas, en nm): farolas de sodio, neón, auroras, fuegos artificiales y el Sol.
3. La forja hace nucleosíntesis real:
   - Triple alfa: 3 He-4 → C-12.
   - Captura alfa hasta el neón y quema de carbono y oxígeno hasta el silicio.
   - Si-28 + Si-28 → Ni-56, que decae a Fe-56.
   - Oro de kilonova.
4. 8 compuestos nuevos: naftaleno, cloruro de plata, sulfato de zinc, óxido de litio, LiCoO₂ (baterías), SiCl₄ (chips), TiO₂ y MgB₂ (superconductor).
5. 8 reacciones nuevas: pila de Daniell, litio-aire, purificación del silicio (proceso Siemens), metanol desde CO₂, fotografía con plata, combustión del titanio y síntesis de MgB₂.
6. Etiquetas nuevas: ✺ Luminoso y ψ Cuántico.
7. Jefes finales: la Supernova y el Demonio de Maxwell, que se adapta el doble de rápido y muta. La historia cuenta el experimento mental y su solución real (Landauer).
8. Ordenar y clasificar ahora sirven en otras salas (`room`, `ic`). Las salas de un tipo de problema muestran «Repetir» según su sala.
9. Corregido: una sala con contorno curvo y candado rompía el dibujo de la nave en partidas nuevas.
10. Validación: 0 errores en 500 problemas; 17 batallas ajustadas con el simulador.

## v3.1.0 — Personaliza a tu personaje (2026-11-11)
1. Espejo de la cápsula: personalizas al personaje con vista previa en vivo, de cuerpo entero y en retrato. Se puede cambiar:
   - Nombre.
   - Piel (6 tonos).
   - Peinado (tupé, corto, rizos, largo, moño, cresta, rapado).
   - Color de pelo (9).
   - Ojos (visor, gafas, antiparras, sin nada).
   - Traje (6 colores).
   - Accesorio (bufanda, audífonos, insignia, medalla).
   - Color del matraz.
2. Algunas piezas se desbloquean con estrellas: audífonos ★30, cresta ★60, pelo dorado ★140, medalla ★240.
3. El aspecto se ve en todo el juego: nave, historia, comunicaciones, victorias, escuela y portada. Sigue cambiando con el rango (bata, cicatriz, ojos que brillan, aura).
4. Dónde se abre:
   - En una partida nueva, justo después de despertar.
   - Tocando al personaje en la nave.
   - En Criogenia.
   - En el menú.
   - Con los botones "🎲 Al azar" y "↺ Original" dentro del espejo.
5. El nombre aparece en el panel de comunicaciones y en los duelos.
6. Bot: personaliza por clics reales (peinado, color, ojos, nombre) y comprueba que lo bloqueado no se pueda elegir.

## v3.0.0 — La nave: menú dibujado y laboratorio rediseñado (2026-11-11)
1. La nave Ouroboros dibujada en corte es el menú principal. Cada sala es un botón: Forja, Reactor, Laboratorio, Genética, Puente, Bodega, Destilería, ÉTER, Criogenia, Cultivo, Transmisiones y la Antena del techo.
2. La sala de la siguiente misión brilla con una baliza y Doc espera ahí. La consola de abajo lleva a la misión en un toque y, si hay una a medias, deja volver a ella.
3. Personajes dibujados: Doc de cuerpo entero (traje de criogenia; con rango 2 o más, bata con manchas), ÉTER como el ojo del núcleo y los durmientes en sus cápsulas. En la historia, Doc aparece de cuerpo entero.
4. Sin barra de pestañas. La cabecera tiene "◂ Nave", el nombre de la sala y puertas entre Laboratorio, Reactor y Forja. No se quitó ninguna función: Reto diario y Duelos están en la Antena, la escuela y la historia en Criogenia, y el menú en ÉTER.
5. Laboratorio: mesa de trabajo, panel de instrumentos con iconos y nombre, sintetizador CREAR y estante de frascos.
6. Forja: acelerador de partículas con tres ranuras, tanque de neutrones y el elemento previsto en el centro; las partículas giran y chocan al fusionar.
7. Reactor: caldera y matraces.
8. Corregido: el texto de ÉTER que se montaba sobre la misión y sobre el botón ▸, y la portada, que seguía diciendo "Temporadas 1–3".
9. Salas bloqueadas hasta su temporada (Destilería, Genética y Cultivo), lista de salas en vertical y movimiento reducido si el sistema lo pide.

## v2.3.0 — Temporada 4: ORGANISMOS y sala de Cultivo (2026-11-10)
1. 10 niveles nuevos (31–40) y 100 problemas: célula, energía, bacterias, virus, hongos, plantas, defensas, resistencia, ecosistemas y el Primogénito. El juego llega a 40 niveles y 400 problemas.
2. Sala nueva de Cultivo (`src/cultivo.js`) con cuatro minijuegos:
   - Señalar las partes de una bacteria, una célula animal, una vegetal, un virus y una levadura sobre un dibujo.
   - Ordenar pasos (tamaños, ciclo de un virus, cómo funciona una vacuna, cadena alimenticia, ciclo del nitrógeno).
   - Clasificar (con o sin núcleo, bacteria o virus, productor/consumidor/descomponedor, qué medicina va con qué microbio).
   - Contener un brote en un tablero: proteges casillas por turno y el brote pasa a las vecinas (cuarentena, vacunación en anillo, inmunidad de rebaño).
3. 18 compuestos nuevos para construir (pirúvico, cítrico, butírico, β-lactama, N-acetilglucosamina, isoniazida, aciclovir, timol, auxina, fructosa…) y 6 reacciones (glucólisis, fermentaciones láctica y butírica, ureasa, metanogénesis, quimiosíntesis). Etiquetas nuevas ✚ Inmunidad y ❀ Ecológico.
4. Amenazas que mutan (`mut:N`): su debilidad alterna cada N segundos y el escáner dice a qué son débiles ahora.
5. Historia de entrada y final de la temporada 4. Los microbios aparecen solo como idea: sin cultivos reales, sin protocolos y sin recetas.
6. Validación: 0 errores en los 400 problemas. 8 tableros de brote con solución comprobada y 12 batallas afinadas con el simulador.
7. Bot: 400/400 problemas, cultivo y brote por clics reales, 2×60 partidas al azar sin errores.

## v2.2.0 — Temporada 3: GENES y sala de Genética (2026-11-10)
1. 10 niveles nuevos (21–30) y 100 problemas: ADN, ARN, código genético, proteínas, mutaciones, edición genética, fuerza, resistencia, telómeros y la Quimera.
2. Sala nueva de Genética (`src/genes.js`) con cuatro puzzles:
   - Completar la doble hélice (A–T, G–C).
   - Transcribir a ARN (A→U).
   - Traducir codones con el código genético real.
   - Reparar o editar mutaciones: anemia falciforme GAG→GTG, miostatina, progeria (simplificadas).
3. 12 compuestos nuevos para construir: bases A, T, G, C, U; ribosa; desoxirribosa; aminoácidos; dipéptido; creatina. Hay una reacción real de enlace peptídico. Etiqueta nueva ⚭ Genético.
4. Los jefes que copian (`fat:2`) se vuelven resistentes el doble de rápido: hay que variar las moléculas.
5. Historia de entrada y final de la temporada 3, con ética de laboratorio: conceptos, no protocolos. Consejo de primera vez en la sala de Genética.
6. Validación: 0 errores en los 300 problemas. Las batallas se afinaron con el simulador.
7. Bot: 300/300 problemas, genética por clics reales, Escuela, duelo LAN, 2×60 partidas al azar sin errores.

## v2.1.0 — Escuela de ÉTER: química para bebés (2026-11-10)
1. Tutorial interactivo de 14 pasos que no se puede fallar. Se arma agua y oxígeno; un foco dorado ilumina qué tocar, una mano animada enseña a arrastrar y cada paso avanza solo cuando el jugador lo hace.
2. Arranca solo después de la historia inicial en partidas nuevas. También está en la portada ("🍼 Química para bebés") y en el menú.
3. Caritas en cada átomo: triste 😟 con manos libres, feliz 😀 cuando está completo. La regla de la química se ve sin leer.
4. El botón ⚗ SINTETIZAR pasa a ser ⚗ CREAR, y el análisis habla en lenguaje simple ("😀 ¡todos felices!" / "😟 2 manos libres").
5. Consejos de primera vez en cada sala (Reactor, Forja, Destilación, Batalla) con foco y explicación. Los relojes se pausan mientras ÉTER explica.
6. Aviso "Nueva versión lista · toca para actualizar" en la app instalada.
7. Bot: hace la Escuela completa con toques y arrastres reales en celular y PC, y cierra 7 consejos de sala. 200/200 problemas, 0 errores.

## v2.0.0 — Temporada 2: FÁRMACOS (2026-11-05)
1. 10 niveles nuevos (11–20) y 100 problemas: 35 síntesis, 7 reacciones, 7 forjas, 3 polímeros, 8 destilaciones y 40 batallas.
2. Contenido nuevo: 31 compuestos reales (medicinas, drogas legales, neurotransmisores, antídotos, vitaminas, radiofármacos), 3 polímeros médicos y 8 reacciones reales, entre ellas la síntesis escolar de la aspirina y el metabolismo del alcohol.
3. Medicina nuclear en la forja: flúor-18 (PET), tecnecio-99, cobalto-60, fósforo-32, yodo, zinc y potasio.
4. Seguridad: las drogas ilegales no se construyen, aparecen como amenazas con información real. La Nebulina es ficción y se vence con híbridos que el jugador inventa (×2). Hay aviso "educativo, no consejo médico".
5. Historia: Doc despierta a los siete durmientes, con escenas de entrada y final de temporada y diálogos en cada nivel. Hay 10 guiones de video nuevos (teoría, dato curioso, ficción).
6. Rangos extendidos hasta 600★. Mapa, portada y créditos con las dos temporadas.
7. Validación: 0 errores en los 200 problemas. La vida de las amenazas se ajustó automáticamente con el simulador.
8. Bot: 200/200 problemas resueltos (133 lanzamientos en batalla), reto diario, duelo LAN real, 2×100 partidas sin errores y 0 errores de consola.
9. Pendiente: Temporada 3 (curas y mejoras), Bluetooth nativo, firma para Play Store y pruebas con jugadores.

## v1.3.0 — Batalla "síntesis bajo presión" y jugo visual (2026-11-05)
1. La batalla ahora ocurre dentro del laboratorio: la amenaza va en una franja arriba; construyes moléculas en vivo y pulsas ⚗ LANZAR. La química es el arma, y todo el juego tiene un solo corazón.
2. Daño ×5 a lo que se sintetiza en vivo, más si es complejo (átomos pesados). Repetir la misma sustancia crea resistencia, así que el jugador debe variar y crear (como la resistencia bacteriana real).
3. Las cartas de los frascos pasan a ser munición preparada: 2 tiros cada una, teclas 1–4. La preparación ayuda, pero no gana sola.
4. En niveles guiados aparece el plano de la molécula más útil contra la amenaza, para enseñar a un niño a defenderse con química.
5. Rebalance de las 26 batallas con un nuevo validador voraz que simula construir y el tiempo de armado: vida ×0,6, 60 s o 90 s, drenaje ×0,75.
6. Jugo visual: átomos que aparecen con rebote, chispas al enlazar, implosión y partículas al sintetizar, etiquetas flotantes ("¡NUEVO! H₂O"), proyectiles hacia la amenaza, estrellas animadas, transiciones de ventanas y pestañas, y el retrato del personaje que salta al hablar.
7. El bot juega las batallas guiadas siguiendo el plano con clics reales y las difíciles construyendo lo más rentable: 47 lanzamientos, 100/100 problemas resueltos, 2×100 partidas sin errores.
8. Pendiente: probar con jugadores reales el ritmo de construcción en batalla (sobre todo en teléfonos), Temporada 2 y Bluetooth nativo.

## v1.2.0 — Publicación, duelos LAN/Bluetooth, reto diario, música y APK (2026-11-04)
1. Publicado como app web instalable en https://juanfeliperico369-stack.github.io/doczero/ (rama `gh-pages` con `.nojekyll`). Incluye manifest, service worker con caché propia, íconos 192/512/maskable, apple-touch-icon de 180 px, favicon y Open Graph con `compartir.png` 1200×630.
2. Verificado en el enlace publicado con Chrome: carga, service worker activado, abre sin conexión (recarga y pestaña nueva), 0 errores de instalabilidad y 0 errores de consola.
3. Duelo LAN real: WebRTC entre teléfonos de la misma Wi-Fi, sin servidor, emparejados con QR (código de 127 caracteres). Probado con dos páginas: conecta, comparten semilla y se intercambian los resultados.
4. Duelo por Bluetooth: el reto se envía con Compartir (Bluetooth, Quick Share o AirDrop) y el rival devuelve su tiempo. El navegador no permite Bluetooth directo; para tiempo real haría falta un plugin nativo.
5. Reto diario: 5 moléculas iguales para todos cada día, con racha 🔥 y resultado compartible.
6. Música procedimental por modo y efectos de sonido con más cuerpo.
7. Para probar con jugadores: informe CSV por problema y cartas imprimibles (base del juego físico).
8. APK de prueba compilado con Capacitor 7 (horizontal, cámara para el QR, Compartir nativo).
9. Bot: 100/100 problemas resueltos, reto diario y duelo LAN completados, 2×100 partidas sin errores. Corrigió el choque de nombres CH, un reto huérfano al iniciar una batalla y el estado del service worker.
10. Falta:
    - Temporada 2 (fármacos).
    - Bluetooth en tiempo real nativo.
    - Firmar la versión para la Play Store.
    - Pruebas con jugadores reales.

## v1.1.0 — Pulido: horizontal, guía para principiantes, personajes, reactor y destilación (2026-11-04)
1. Horizontal primero: navegación a la izquierda, escenario al centro y panel de personajes y misión a la derecha. En teléfonos en vertical aparece "gira tu dispositivo" (con pantalla completa y bloqueo de orientación).
2. Conexiones intuitivas: plano punteado de la molécula y la pieza o el enlace que toca brillan. Además, unir = arrastrar un átomo sobre otro, las "manos libres" se dibujan como conectores y hay una lista de átomos (C 1/2…).
3. Dificultad progresiva (tabla DIFF): plano completo, luego sin H, luego lista, luego solo nombre. ⚡H empieza a costar energía, ÉTER deja de balancear las ecuaciones, los críticos exigen timing y las amenazas se propagan. Los niveles 1–2 no castigan por tiempo.
4. Personajes originales en SVG: Doc (evoluciona con el rango) y ÉTER (IA de la nave) en comunicaciones, historia, resultados y diálogos de cada nivel y evento.
5. Referencias aplicadas:
   - Reactor de ecuaciones reales (Little Alchemy y The Right Mix): 37 reacciones, como termita, Haber-Bosch, fotosíntesis o fermentación.
   - Destilación como el puzzle de clasificar agua.
   - Golpe crítico por timing en la batalla (Skywire).
   - Propagación y mutación de amenazas (Plague Inc).
   - Humor de ciencia ficción (Rick y Morty, solo como tono).
6. Contenido rehecho: 100 problemas, ahora 22 síntesis, 17 reacciones, 23 forjas, 6 polímeros, 6 destilaciones y 26 batallas. Hay 3 compuestos nuevos (Li₂CO₃, SO₃, R-22) y frascos de "Bio y fármacos" y "Organismos (T4)".
7. Anuncios apagados (`CFG.ADS=false`): el fallo ya no muestra anuncio, solo la pista de ÉTER y reintentar.
8. Probado con el bot:
   - En móvil horizontal 740×360, PC 1366×768 y móvil vertical: 100/100 problemas resueltos, 12 de ellos siguiendo solo la guía en pantalla.
   - 2×100 partidas al azar (32 000 acciones) sin errores.
   - Clics reales: plano, enlace doble tocando, reactor, arrastrar para unir, destilación y forja.
9. Corregido gracias al bot:
   - Ruta equivocada del reactor con los mismos reactivos.
   - Toque fuera de rango en destilación.
   - Centrado asíncrono del plano.
   - Clase CSS repetida que escondía el panel de diálogo.
   - Subíndices partidos y anillo de benceno cruzado en el plano.
10. Falta:
    - Probar con jugadores reales (niños y expertos) para ajustar tiempos.
    - Música y efectos con más cuerpo.
    - Empaquetar con Capacitor.
    - Temporada 2.
    - Anuncios y donaciones reales.

## v1.0.0 — Temporada 1 "NÚCLEO" (2026-11-04)
1. Creado: juego completo en un solo `index.html` offline (≈245 KB, sin librerías ni internet), generado desde `src/` con `node tools/build.mjs`.
2. Estética de la revista EMSAY e INDUSTRY ART llevada a neón negro, morado y azul: portada de revista, cajas espaciadas, números en contorno, marco de película, vallas verticales y sello "Lab advisory".
3. Laboratorio en canvas con valencias reales, enlaces simples, dobles y triples, ⚡H, deshacer, zoom con pellizco, análisis en vivo (fórmula, masa molar, grupos funcionales) e híbridos procedurales.
4. Forja nuclear (calculadora Z/A): decaimiento β, valle de estabilidad, energías reales y semiempíricas, isla de estabilidad y Eternio (Z 126). Polímeros con bloques de monómeros (PE, PVC, PS, teflón, SBR, ABS…).
5. Contenido: 10 niveles × 10 problemas (43 síntesis, 24 forjas, 33 batallas), 76 compuestos reales, 10 polímeros, 118 elementos, 10 guiones de video, historia de inicio y de final, y guía.
6. Batalla arcade de cartas: debilidades reales, combos, fases de jefe y drenaje de la nave. Un fallo lleva a un anuncio de 3 s y una pista educativa. Donación opcional al final de cada nivel y en los créditos (One Zero por Infinite Tree).
7. Bot de pruebas (`tools/bot.mjs` y ☰ → Bot de pruebas): valida datos y que cada problema tenga solución, juega los 100 problemas, corre 100 partidas aleatorias y hace clics reales en móvil 360×740 y PC 1366×768.
8. Probado: 0 errores de datos, 100/100 problemas resueltos y Eternio logrado, 2 × 100 partidas (32 000 acciones) sin errores, 0 errores de consola.
9. Corregido gracias al bot: 3 recetas nucleares con Z mal sumado, 5 batallas imposibles (drenaje rebalanceado), función no exportada, título desbordado en 360 px y benceno etiquetado como "alqueno" (ahora "aromático").
10. Falta: anuncios y donaciones reales (URL), videos, empaquetado Capacitor/PWA, reacciones A + B → C, temporadas 2–10 y pruebas con jugadores reales para ajustar la dificultad.
