# DOC ELEMENT — Guía de contexto para continuar el proyecto (humano o IA)

> Lee esto primero. Resume TODO lo decidido para que cualquier IA continúe sin perder contexto.
> Créditos obligatorios: **One Zero por Infinite Tree**.

> **Desde la 4.0 manda este bloque** sobre lo que choque más abajo:
> - Una sola edición. Canales: `node tools/build.mjs --canal web|tienda|premium|pc` (`CFG.CANAL`, `DE.eco`).
> - La nave se camina: `world.js` (motor y cámara), `figuras.js` (dibujo), `nave.js` (HUD, mapa, tabla, recetas), `arcade.css` (piel). `ship.js` solo guarda los datos de los cuartos.
> - `eco.js` (nivel, monedas, tienda, anuncios, compras), `retos.js` (preguntas, señales, decisiones, vuelo), `recetas.js` (forja única), `sombra.js` (El Espejo; lee su límite antes de tocarlo), `season7–10.js` (usan las ayudas `PX` de `season7.js`).
> - Historia con decisiones: diapositiva `['dec', clave, título, texto, [[eje, opción, respuesta]…]]`; un texto puede ser `{com, sem, cas}` según el eje.
> - `?test=1` detiene el reloj del juego y usa el canal `tienda`; con `&canal=web` se cambia.
> - Partida: `docelement.v1`; campos nuevos `xp, co, own, eq, dec, full, v4`, validados en `sanitize`.

## 1. Visión
- Juego web educativo, arcade, 2D y texto, **offline**, de química real: crear elementos (forja nuclear), moléculas, polímeros y luego fármacos, organismos y universos.
- No es otro BitLife: el núcleo son **bloques conectables** (átomos/monómeros) que forman ideas reales; cada combinación cuenta otra historia.
- Trama: despiertas de la criogenia en la nave alquimista **Ouroboros**; la IA **ÉTER** te enseña ciencia; te vuelves un científico loco ("Doc") que forja el **Eternio (Z = 126)** y, a futuro, se convierte en un ente de la creación.
- Referencias: The Right Mix, tabla periódica, Rick y Morty, Skywire, Plague Inc, Little Alchemy.
- Géneros: educativo, puzzle, arcade, aventura, ciencia ficción, mazmorras (mapa de nodos), exploración, laboratorio, cartas (mazo de batalla), estrategia, construcción, sandbox.

## 2. Negocio (decidido por el autor)
- **Vigente desde la 5.0:** celular gratis con un anuncio por nivel (máximo 100), objetos sueltos y todo abierto por 5 USD; tiendas de PC a 5 USD sin anuncios y expansión aparte; página oficial gratis con anuncios y donación. Detalle en la Biblia § 11.
- En código: `CFG.CANAL`, `CFG.DLC`, `CFG.ADS`, `CFG.IAP` y `CFG.ADMOB` (`src/data.js`) y `src/eco.js`. Sin cuentas conectadas, el anuncio es una cortinilla propia y las compras dicen «Muy pronto».
- Cada nivel tiene 1 guion de video (pestaña TRANSMISIÓN: teoría, dato curioso y ficción, narrado por Doc). La meta es 100 videos, 1 por nivel.

## 3. Estética y personajes
- Revista EMSAY / INDUSTRY ART (PDF y juego del autor) → banda superior, títulos gigantes condensados, cajas de borde grueso con mayúsculas espaciadas, números en contorno, marco de película, sello "Lab advisory", pies "PAG". Paleta pedida: negro total, bordes morados (`--pur #a42cff`), letra azul (`--ink #39c8ff`); acentos magenta (error), ámbar (pista/estrellas), verde (éxito).
- **HORIZONTAL primero** (decisión del autor): HUD arriba · escenario al centro · panel lateral derecho (comunicaciones con personajes + misión + análisis). Desde la v3.0 no hay barra de pestañas: **la nave dibujada es el menú** (ver 7g). En teléfonos en vertical aparece "Gira tu dispositivo" (⛶ pantalla completa + bloqueo de orientación, o "seguir en vertical" con diseño apilado).
- **DOC** (chars.js, SVG original): tupé asimétrico morado, visor de un ojo, traje de criogenia con el emblema Ouroboros; evoluciona con el rango (0 despierto → 4 ente: bata con manchas, ojos que brillan, aura). Ánimos: neutral, feliz, sorpresa, loco, triste, enojado. NO copiar personajes existentes.
- **ÉTER**: IA de la nave, un ojo dentro de una serpiente que se muerde la cola; seca y sarcástica (tono de humor tipo ciencia ficción animada, guion original).
- Fuentes embebidas (4.3): «Titulos» = Doc Linóleo (de Yanone Kaffeesatz, OFL), «Cuerpo» = Doc Texto (de Alegreya Sans, OFL) y «Signos» = 103 íconos propios puestos en los mismos códigos de los emoji. Se regeneran con `python3 tools/letra.py <carpeta @fontsource> src/fonts`; un ícono nuevo se dibuja en `tools/signos.py`. El japonés y el chino usan la letra del equipo en los títulos.

## 4. Arquitectura (un solo HTML offline)
```
src/data.js    contenido: elementos, valencias, etiquetas, 79 compuestos, 10 polímeros, 37 REACCIONES, DIFF (dificultad por nivel), STORY/DIALOG, 10 niveles × 10 problemas, guía
src/engine.js  sin DOM: SMILES propio, grafos, hash WL, grupos funcionales (incl. aromático), híbridos, layout2D/blueprint (planos), REACT (ecuaciones), SORT (destilación + solucionador), NUC (forja), BAT (batalla con crítico y propagación), estado
src/chars.js   retratos SVG de Doc y ÉTER; Doc de cuerpo entero (body/full)
src/ship.js    la nave Ouroboros en corte: salas-botón, interiores, Doc, ÉTER y durmientes
src/lab.js     extras de la edición Lab (solo con CFG.ED === 'lab'): ayuda adaptativa, accesibilidad, repaso, copias, modo aula
src/lector.js  lector de pantalla y teclado: título, foco y fondo quieto en cada ventana
src/luz.js     motor de luz WebGL2 sobre el dibujo (docs/RENDER.md)
src/ui/*.js    un solo script en siete partes que se pegan en orden. DOM: portada, historia con retratos, laboratorio guiado, reactor, forja, destilación, frascos, mapa, batalla, panel lateral, menú
src/test.js    bot: selfTest(), solver() (sigue la guía en niveles guiados), monkey(n)
tools/build.mjs → index.html (≈300 KB)   tools/bot.mjs → Playwright: móvil horizontal 740×360, PC 1366×768 y móvil vertical
```
- `node tools/build.mjs` · `node tools/bot.mjs 100 [--shots carpeta]` debe terminar en `RESULTADO: OK, 0 errores`.
- Anuncios APAGADOS (`CFG.ADS=false`); el adaptador `ADS` en ui.js queda para parchar al final. Guardado `localStorage['docelement.v1']`, exportar/importar en Ajustes.

## 5. Reglas exactas
- **Laboratorio**: tocar átomo de la bandeja lo crea (si hay plano, va a la pieza punteada y se une sola a sus vecinas); unir = arrastrar un átomo sobre otro o tocar uno y luego otro; tocar un enlace sube el orden 1→2→3→borrar; ⚡H llena manos libres (costo por nivel). Estable si cada átomo usa una de sus valencias. Orgánicos por hash WL; inorgánicos por fórmula. Estable desconocido → híbrido.
- **Ayudas por nivel (DIFF.g)**: 3 = plano completo + paso que brilla (N1–2) · 2 = plano sin H (N3–4) · 1 = lista de átomos (N5–8) · 0 = solo nombre, fórmula por ⚡20 (N9–10). N1–2 sin derrota por tiempo (solo menos estrellas).
- **Reactor**: reactivos de los frascos (compuestos o elementos puros `@Fe`). Si la combinación es conocida aparecen los productos; los coeficientes deben igualar los átomos (Lavoisier). N1–4 ÉTER balancea (`DIFF.bal`); después a mano o pista ⚡15. Varias rutas con los mismos reactivos (p. ej. CO₂+H₂O → ácido carbónico o fotosíntesis) se eligen con "Ruta". Energía = −ΔH/40 (tope −90…+80).
- **Destilación** (clasificar líquidos): n sustancias × 4 capas + 2 tubos vacíos; verter la capa superior sobre el mismo líquido o en vacío; cada puzzle se genera con semilla y se comprueba resoluble con un solucionador DFS.
- **Forja**: igual que v1 (Z y A se suman, valle de estabilidad, β±, A=5/8 imposibles, Z≥104 evapora 2n, isla Z114–126/N176–190, Feynman Z>137). Los núcleos que pide la misión brillan en niveles guiados.
- **Batalla = síntesis bajo presión (v1.3)**: la amenaza aparece en una franja sobre el laboratorio.
  - Lo que el jugador sintetiza durante la batalla se LANZA: daño = eficacia × 5 × complejidad × combo × crítico × resistencia.
    - Complejidad: `BAT.cpow` = 1 + átomos pesados/8, con tope ×2,5.
    - Resistencia (`BAT.fatigue`): −15 % por cada vez que se repite la misma sustancia, hasta ×0,35.
  - Las cartas de los frascos son munición preparada: 2 tiros cada una, ×1,5 de daño, teclas 1–4.
  - En niveles guiados (g ≥ 2) aparece el plano de la molécula más rentable (`recommend`).
  - Vida ×0,6 respecto a v1.2; T = 60 s (normal) / 90 s (jefe); drenaje ×0,75.
  - El validador simula de forma voraz: munición primero, luego construir lo más rentable con el tiempo `BAT.build(pesados, H)`.
- **Estrellas**: misiones ★★★ <40 % del tiempo, ★★ <70 %; batalla por integridad (≥70 / ≥40).

## 6. Contenido actual: Temporada 1 "NÚCLEO" (niveles 1–10, 100 problemas: 22 síntesis · 17 reacciones · 23 forjas · 6 polímeros · 6 destilaciones · 26 batallas)
1. Despertar (H, O; deuterio, ⁴He)
2. Aire (Li, C, N; Apolo 13)
3. Carbono (orgánica, benceno)
4. Sal y ácido (Na, Mg, Cl)
5. Forja estelar (Si, S, Ar, Ca, P)
6. Hierro (Fe, Cu, Al)
7. Monómeros (F)
8. Polímeros
9. Vida (aminoácidos, glucosa, aspirina)
10. Eternio (Ru, Pb, Au, U, Fl, Z = 126)

Adelantos de la temporada 2 ya incluidos como descubrimientos ocultos: cafeína y paracetamol.

## 7. Hoja de ruta (temporadas semanales)
- 11–20 FÁRMACOS: medicinas y drogas conocidas más alguna nueva. Hay que ser realista, cambiar nombres si hace falta y hacer la ficción casi real.
  - Regla de seguridad: solo estructuras moleculares públicas y efectos explicados (receptor, dosis, riesgos).
  - **Nunca** rutas de síntesis, cantidades, purificación ni instrucciones de laboratorio reales para sustancias controladas.
  - Para las drogas ilegales conviene usar análogos ficticios con nombre propio y explicar el mecanismo a nivel general.
- 21–30 COMPUESTOS Y CURAS: potenciadores ficticios ("superhéroe", fuerza, velocidad), modificación genética conceptual.
- 31–40 ORGANISMOS: virus y bacterias como bloques abstractos (estilo Plague Inc.). Sin protocolos reales de patógenos ni mejora de función.
- 41–50 TESIS: dominar la realidad.
- 51–100 FASE DIOS: especies, elementos y universos nuevos; en el nivel 100 se crea un universo.
- Pendiente técnico:
  - Pestaña de organismos (temporada 4).
  - PWA/Capacitor para Android e iOS.
  - Anuncios reales (al final).
  - Videos.
  - Traducciones.
  - Más isómeros y estereoquímica.
  - Modo contrarreloj o "carrera".
  - Editor de niveles.
- Ya hecho en v1.1: reactor de ecuaciones con balanceo, destilación, guía progresiva y personajes.

## 7b. v1.2: publicación, multijugador y extras
- **Enlace público (GitHub Pages, rama `gh-pages`)**: https://juanfeliperico369-stack.github.io/doczero/ . Publicar:
  - `node tools/build.mjs`.
  - Copiar `dist/web/` a la rama `gh-pages`, que lleva `.nojekyll`.
  - Hacer push.
  - Verificar con `node tools/verify-pages.mjs`: carga, service worker activado, abre sin conexión, 0 errores de instalabilidad (CDP) y etiquetas.
- **PWA**:
  - `manifest.webmanifest`: standalone, horizontal, íconos 192, 512 y 512 maskable.
  - `sw.js`: la caché `doc-element-v<versión>` se renueva al cambiar `CFG.VERSION`.
  - `apple-touch-icon.png` de 180 px opaco, `favicon.png` y `compartir.png` 1200×630 para WhatsApp (og:image absoluta).
  - Los gráficos se regeneran con `node tools/assets.mjs`.
- **APK (Android, prueba)**: `ANDROID_HOME=~/android-sdk bash tools/apk.sh` genera `dist/DocElement-v<versión>.apk` (Capacitor 7, debug).
  - Va en horizontal (sensorLandscape) y pide cámara para el QR.
  - Usa el plugin Share para Bluetooth y Quick Share.
  - Para la Play Store hace falta firmar un AAB de release.
- **Duelo LAN** (`src/online.js`): WebRTC DataChannel sin servidor ni STUN.
  - El SDP se comprime a un código de unos 130 caracteres (`DEO|…` oferta / `DEA|…` respuesta) con ufrag, pwd, huella y candidatos UDP.
  - El código viaja por QR (qrcode-generator, MIT) y se escanea con BarcodeDetector o jsQR (Apache-2.0); también se puede pegar.
  - Mensajes: hi · start{seed} · prog{idx,el} · done{el}.
- **Duelo "Bluetooth"**: el navegador no permite Bluetooth directo entre teléfonos.
  - El reto `DUELO-DOC-ELEMENT|1|semilla|décimas|nombre` se envía con Compartir (Bluetooth, Quick Share, AirDrop).
  - El rival lo pega y juega la misma semilla. Es asíncrono.
  - Tiempo real por Bluetooth requeriría un plugin nativo en el APK (pendiente).
- **Reto diario**: semilla AAAAMMDD, 5 moléculas por niveles de dificultad (`chalList`), racha 🔥 en `S.daily`, se puede compartir el resultado.
- **Música** procedimental por modo (laboratorio, batalla, destilación, menú) y efectos con ruido para explosiones y forja.
- **Informe de prueba CSV** (intentos, victorias, fallos, pistas y tiempos por problema, en `S.pt`) y **cartas imprimibles** A4 de 63×88 mm, base para el juego físico.

## 7c. Temporada 2: FÁRMACOS (v2.0, niveles 11–20, `src/season2.js`)
- Se carga después de `data.js` y amplía COMPOUNDS (+31), POLYMERS (PVP, PMMA, PHEMA), REACTIONS (+8), DIFF, LEVELS, TAGS (`neuro` ψ, `antid` ⚕), ELTAGS (K, Zn, Tc, Co) y STORY (`s2i` entrada, `s2e` final).
- Niveles:
  - 11 Dolor (salicílico, aspirina por reacción real, paracetamol, ibuprofeno)
  - 12 Estimulantes (cafeína, teobromina, taurina, nicotina)
  - 13 Alcohol y antídotos (metabolismo del etanol, NAC, metanol)
  - 14 Anestesia (éter, benzocaína, mentol, lidocaína)
  - 15 Neurotransmisores (GABA, dopamina, serotonina, melatonina, adrenalina, histamina)
  - 16 Antisépticos (I, Zn, I₂, ZnO, povidona, PMMA)
  - 17 Vitaminas y sales (K, KCl, KI, vitamina C, metformina)
  - 18 Medicina nuclear (F-18, FDG, Tc-99, Co-60, P-32)
  - 19 Antibióticos (sulfanilamida, núcleo de penicilina, PHEMA)
  - 20 La Nebulina
- **Regla de seguridad aplicada**:
  - Solo se construyen medicinas y drogas legales con información real de riesgos.
  - Las drogas ilegales no se construyen: aparecen como amenazas con información general.
  - La Nebulina es ficción. Su jefe da ×2 de daño a los HÍBRIDOS (campo `hyb` en el problema): las "drogas/curas nuevas por combinaciones" las inventa el jugador.
  - La entrada de la temporada incluye el aviso "educativo, no consejo médico".
- Dificultad de la temporada 2: g 2 → 0, ⚡H de 3 a 8, propagación de 0,5 a 2. La vida de las amenazas se ajustó con el simulador (script de afinado: −8 % por paso, mínimo 55 %).
- Rangos: Despierto, Aprendiz, Alquimista, Doc Element (240★), Farmacólogo (330★), Maestro de la Mente (420★), Ente de la Creación (540★).

## 7d. Escuela de ÉTER y consejos (v2.1, `src/school.js`)
- `DE.school.run(clave, pasos)`: cada paso tiene `{t, p, target (selector o función → rect), btn?, done?(), drag?(), enter?(), who/mood, cheer}`.
  - Avanza solo cuando `done()` es verdadero, o con el botón.
  - Guarda `S.seen[clave]` al terminar.
  - Mientras está activo, `tick()` no avanza los relojes.
- La Escuela (clave `school`) arranca tras la historia inicial. Los consejos `tip_react`, `tip_forge`, `tip_sort` y `tip_battle` se disparan la primera vez en cada sala (`autoTips`).
- Caritas en los átomos (canvas): feliz si no tiene manos libres y está unido (o es gas noble).
- Para el bot: `DE.school.skipTips()`.

## 7e. Temporada 3: GENES (v2.2, `src/season3.js` + `src/genes.js`)
- `GENE` (en season3.js):
  - `CODE` es el código genético estándar en orden TCAG.
  - `aa(codón)` devuelve el aminoácido, `comp(seq, rna)` la hebra complementaria y `seq(n, semilla)` una secuencia al azar.
- Problema `k:'g'` con `mode`:
  - `pair` y `rna`: `seq` o `n`.
  - `fix`: `ref`, `pat`, y opcionalmente `tgt` para editar hacia un objetivo.
  - `trad`: `mrna`.
  - Estrellas: sin errores y menos del 40 % del tiempo → 3. Un error resta 3 s.
- Batallas con `fat:2`: la resistencia (fatiga) sube 2 por cada uso.
- Temporada 4 (ORGANISMOS, 31–40): hecha, ver 7f.

## 7f. Temporada 4: ORGANISMOS (v2.3, `src/season4.js` + `src/cultivo.js`)
- `ORG` (en season4.js, sin DOM):
  - `PART`: parte → `[nombre, qué hace, pregunta]`. `CELL`: tipo → `[nombre, partes]`.
  - Reglas del brote: `grid(map)`, `front(g)`, `spread(g)`, `safe(g)` y `run(p, sol)`, que simula una lista de casillas y devuelve cuántas quedan a salvo.
- Problema `k:'o'` con `mode`:
  - `cel`: `cel` (bact, animal, planta, virus, hongo) y `q` (partes que se preguntan, en orden). Los dibujos y la posición de cada marcador «?» están en `DRAW` (cultivo.js).
  - `ord`: `rule` e `items` ya en el orden correcto; el juego los baraja.
  - `cls`: `rule`, `cats` e `items` como `[texto, índice de categoría]`.
  - `epi`: `map` (filas con `.` sano, `X` brote, `#` muro, `V` ya protegido), `per` (protecciones por turno), `save` (mínimo a salvo) y `sol` (casillas `fila×ancho+columna` separadas por coma). No usar `k` para `per`: `k` es el tipo de problema.
  - `tools/epi-solver.cjs` (búsqueda con memoria) sirve para hallar `sol` y un `save` razonable; conviene dejar `save` 2 por debajo del mejor resultado.
  - Tras 2 intentos fallidos en un brote, parpadea la siguiente casilla de `sol`.
  - Estrellas: sin errores y menos del 45 % del tiempo → 3. Un error resta 3 s.
- Batallas con `mut:N` (necesitan `ph2`): la fase alterna cada N segundos en `BAT.step` y ya no cambia a media vida.
- Etiquetas `inm` y `eco`; season4.js añade esas etiquetas a compuestos de temporadas anteriores (vitamina C, urea, amoníaco…).
- Seguridad: los organismos son bloques abstractos. Nada de cultivo, obtención o mejora de patógenos.
- Temporada 5 (TESIS, 41–50) queda anunciada en el final de la temporada 4.

## 7g. La nave como menú (v3.0, `src/ship.js`)
- Pidió el autor: dibujar la nave y los personajes, con la interfaz como botones encajados en las partes de la nave, sin quitar funciones.
- `DE.ship.svg(vm)` dibuja el corte lateral (viewBox 1280×600). Cada sala es `<g class="room" data-act="room" data-arg="id" role="button" tabindex="0">`. Las salas:
  - Cubierta A: forge (Forja), react (Reactor), lab (Laboratorio), gen (Genética), puente (Puente: mapa de misiones).
  - Cubierta B: bodega (Frascos), destil (Destilería), eter (menú), cryo (Criogenia: escuela e historia), cult (Cultivo), tx (Transmisiones).
  - Techo: antena (reto diario y duelos).
- `vm`: `next` (sala de la siguiente misión: baliza ! y Doc parado ahí), `threat` (la siguiente es batalla: alarma en el Puente), `locks` (Destilería, Genética y Cultivo se abren en el primer nivel que las usa), `newFr`, `nFr`, `lvl`, `mood`, `rank`.
- ui.js:
  - `renderHub()` dibuja la nave, la consola "▶ Siguiente misión" (o "◂ Misión en curso") y la lista de salas para vertical.
  - `openRoom(id)`: sala normal → entra. Sala con la baliza, o sala de un tipo de problema → ficha con "▶ Misión", "Entrar sin misión" y "Repetir".
  - `ENTER`, `ROOM_OF` (tipo de problema → sala), `roomBar()` (cabecera: ◂ Nave + nombre de sala + puertas a las otras salas del laboratorio).
  - `#comms` se mueve a `#hubCom` en la nave y vuelve a `#side` en las salas.
  - Bodega y Transmisiones ocultan el panel lateral (`body.noside`).
- Laboratorio: panel de instrumentos con iconos y nombre (Deshacer, Quitar, Vaciar, +H; Acercar, Alejar, Centrar), sintetizador CREAR (`#bSyn .t` cambia a Lanzar en batalla con `synT()`), estante de frascos (`#tray .at`).
- Forja: acelerador (`#accel`) con tres ranuras en las esquinas, tanque de neutrones (`.port.flux`), elemento previsto en el centro (`.ptile`) y animación `fire` al fusionar.
- Reactor: caldera (`.vat`) y matraces (`.eq .sub`).
- Historia: Doc aparece de cuerpo entero (`DE.CH.full`).
- Bot: entra a las salas por clics reales en la nave (`#ship [data-act=room]`). El monkey también abre salas al azar.

## 7h. Personaje personalizable (v3.1, `src/chars.js` + espejo en ui.js)
- `DE.CH.OPT`: piel, peinado, color de pelo, ojos, traje, accesorio y matraz.
  - Las opciones de color usan `c` (índice); las de forma, `k` (clave).
  - `req`: estrellas necesarias para desbloquear.
- `DE.CH.setLook(l)` limpia y fija el aspecto actual. `doc()`, `body()` y `full()` lo usan por defecto, o reciben un `look` como tercer argumento (las miniaturas del espejo).
- Estado: `S.look` (objeto, validado con `DE.CH.clean` al cargar o importar) y `S.name` (14 caracteres como máximo en el espejo).
- ui.js: `custom(cb)` abre el espejo; con `cb` no se puede cerrar sin "Listo", como en la partida nueva. También están `lookRender()`, `lookSet(k, v)` y `lookDone()`. Acciones: `look`, `lookRand`, `lookReset`, `lookDone`, `custom`.
- Peinados nuevos: `hairOf()` devuelve `{ b, f }`, el pelo de detrás y el de delante de la cara.
- Accesorios de pecho: `chest(x, y)`, con posiciones distintas en el retrato y en el cuerpo.
- Mantener los diseños originales: no copiar personajes existentes.

## 7i. Temporada 5: TESIS (v3.2, `src/season5.js` + `src/obs.js`)
- Problema `k:'e'` (Observatorio). Su sala en la nave es `obs`, una cúpula en el techo que se abre en el nivel 41.
  - `mode:'orb'`: `z` (1–36, sin Cr ni Cu por sus excepciones). Se valida por reglas: la subcapa más baja sin llenar; primero un electrón por caja, luego en parejas.
  - `mode:'esp'`: `mix` (los elementos de la muestra, uno o varios) y `opts`. Las líneas están en `DE.obs.SPEC` (nm, aproximadas).
- Problemas `k:'o'` con `room:'obs'` e `ic:'✺'` reutilizan ordenar y clasificar de la sala de Cultivo, pero se ven en el Observatorio.
- `roomOfP(p)` en ui.js: `p.room` o el tipo. Las salas tipadas son `TYPED`.
- Nuevos `TAGS`: `luz` (✺) y `cuant` (ψ). Los toman elementos (He, Ne, Na, Mg, Si, Ag, Ti) y compuestos.
- Si una sala con contorno curvo puede quedar bloqueada, debe tener `bb` (caja) para dibujar el candado.
- La temporada 6 (FASE DIOS, 51–100) queda anunciada en el final de la temporada 5.

## 7j. Tripulación, logros y voz (v3.3, ui.js)
- `CREW`: `{ n, s (temporada), at [x, piso] en la nave, look, tips }`. Aparece si `seasonDone(s)`. Toca → `showLine(['crew', ánimo, consejo, look, nombre])`.
- `ACH`: `[id, icono, nombre, descripción, condición, progreso?, premio?]`.
  - `checkAch()` corre en `hud()`; guarda en `S.ach[id]` la fecha.
  - Los premios del espejo se declaran en `DE.CH.OPT[k].ach = { valor: idLogro }`.
- `VOZ.say(texto, quién, forzar)` usa speechSynthesis (es). No suena en pruebas ni en modo silencioso. `S.set.voz` lo activa. La Escuela llama a `K().voz`.
- Para clics de prueba sobre personajes animados de la nave, usar `force: true` (se mueven).

## 7k. Seguridad, dos ediciones y publicación (v3.4)
- **Canales:** reemplazan a las ediciones desde la 4.0 (`--canal`). Lo que sigue es historia de la 3.4:
  - cambia nombre, íconos `assets/lab-*` y manifiesto;
  - usa su propia caché de service worker (`doc-element-lab-v…`);
  - publica en `/doczero/lab/`.
  - La partida Lab se guarda en `docelement.lab.v1`; la primera vez copia la de la Original.
- **Ayuda adaptativa (Lab):** `startProblem` pide `DE.lab.boost(L, i)`. Con 2 o más fallos (`S.pt[k].f`), la variable `BOOST` cambia lo que devuelve `dOf(L)` solo para ese problema (más guía, `fail: 0`, menos regeneración). `win` y `lose` la anulan.
- **Ajustes Lab:** `S.set.big`, `hc`, `calm` y `aula`; las clases del `body` son `a-big`, `a-hc` y `a-calm`.
  - `DE.lab.aula(true)` abre todos los niveles, elementos y núcleos.
  - `DE.problemOpen` se envuelve cuando el modo aula está activo.
- **Seguridad:**
  - `sanitize()` (engine.js) reconstruye la partida campo por campo con listas blancas: nada de HTML, tipos y rangos correctos, ids que existen. Se prueba con un archivo malicioso.
  - `build.mjs` pone una CSP con el SHA-256 de cada `<script>`. Si agregas un archivo a `files`, la huella se calcula sola.
  - El bot cuenta como error cualquier bloqueo de la CSP.
- **Android:** `tools/apk.sh [original|lab] [debug|release]`.
  - `apk_patch.py` aplica: sin tráfico sin cifrar, `allowBackup=false`, reglas de extracción y configuración de red estricta.
  - La firma de lanzamiento se lee de `DOC_KEYSTORE`, `DOC_KEY_ALIAS` y `DOC_KEY_PASS`.
  - Las llaves **nunca** van al repositorio: `.gitignore` las bloquea y el autor guarda las copias.
  - Usa el Gradle instalado si existe; si no, el wrapper.
- **Publicación en gh-pages:** `dist/web/` va en la raíz (incluye `lab/`, que redirige). Hay que conservar `.nojekyll` y `404.html`.
- **Descargas:** los APK, los HTML, los zip web y los PDF van a `gh-pages/descargas/`; `python3 tools/descargas.py` crea la página con sus huellas. Los AAB son para Google Play y los guarda el autor. Esta sesión no podía crear GitHub Releases ni subir etiquetas: si una sesión futura puede, conviene añadirlos.
- **Documentos:** biblia (`docs/BIBLIA.md` + `tools/biblia.mjs`), relevo (`docs/RELEVO.md`), legal (`docs/legal/` + `tools/evidencias.mjs`) y estrategia (`docs/estrategia/` + `tools/simulacion.mjs`).

## 7ñ. v4.2.1: material de tiendas
- `node tools/tienda.mjs [arte] [capturas] [trailer] [--lang es,en]`. `SHOTS` son las capturas, `ART` las portadas y `TR` las escenas del tráiler. Para probar solo unas escenas: `SOLO=batalla,vuelo`.
- El tráiler congela el reloj de la página y avanza cuadro a cuadro; el sonido sale de `DE.audio.mix`. Pide ffmpeg.

## 7n. v4.2: música
- `src/audio.js`: `PR` (acordes y melodías A y B), `TH` y `SEAS` (temas), `MAKE` y `DRUM` (sonidos que se calculan una vez), `voice` (mezcla y arreglo). El `plan` de cada tema dice parte y capas: `Apabdmc`.
- `DE.audio.heat(0–1)` sube el arreglo en batalla; `DE.audio.dim(true)` lo apaga detrás de ventanas.
- Después de tocar algo: `node tools/musica.mjs` (nivel y picos). `--wav carpeta` guarda los temas para oírlos.

## 7m. v4.1: novela gráfica, idiomas, ajustes y rendimiento
- **Dibujo:** `src/tinta.js` (tramas, viñetas, estallidos, `DE.tinta.season`) y `src/tinta.css`. Se apaga con el ajuste `tin`.
- **Idiomas:** `src/i18n.js` traduce lo que aparece en pantalla con `src/idiomas/<lengua>.json` (texto en español → traducción). Si falta, cae al inglés. `tools/idiomas.mjs` mide la cobertura; `?lang=xx` fuerza un idioma. `<script>` y `<style>` nunca se traducen: romperían las huellas de la CSP.
- **Compilar:** con `DEV_MODULES=<carpeta con acorn, acorn-walk y esbuild>` el HTML sale minificado; `tools/idiomas.mjs` también lo necesita.
- **Rendimiento:** `DE.set.meter` mide 2 s y baja la resolución si hace falta; detrás de ventanas la nave corre a 30 cuadros y detrás del cómic se detiene.
- **Modo educativo:** es el antiguo «modo infantil» (`src/kids.js`, `S.set.kids`).

## 7l. v3.5: Temporada 6, modo infantil, Contrarreloj y seguridad
- `src/season6.js` va dentro de una función (las temporadas 3–5 declaran `g`, `o`, `e`, `ob` como constantes globales: no repetirlas fuera de una función). Añade `STORY.s6i/s6e`, `TAGS.cosmo`, niveles 51–60.
- Integración en ui.js: `SEASON()`, `s6i` al entrar al nivel 51, episodios, `ending` 6, logro `t6`, `CREW` (Quispe, Puente). Rango 640★ en `rankOf`.
- `src/kids.js`: `DE.kids.apply(on)` cambia textos (niveles 12, 13, 15, 20, `STORY.s2i/ending`, descripciones) y guarda copia para restaurar. `S.set.kids`. Si cambias textos de la temporada 2, revisa el filtro del selfTest.
- Lab: `DE.lab.sprint()` usa `startChallenge('sprint', semilla, {onEnd})`; récord en `localStorage['docelement.lab.sprint']`.
- Seguridad: `node tools/seguridad.mjs`; las huellas de las librerías están en `docs/legal/huellas-vendor.json` (si actualizas una librería, revísala y actualiza la huella).
- Brotes nuevos: `node tools/epi-solver.cjs` (ya lee hasta la temporada 6).

## 7o. v5.0: Biología y Gravedad
- `src/vida_datos.js` (`DE.VD`): especies en `RAW`, una por línea: `id|nombre|grupo|dibujo|receta|nota`. Operadores: `>` evolucionar en un ambiente, `!` cultivar una parte, `*` cruzar, `&` aliar. `errors` trae las recetas rotas o repetidas (debe estar vacío).
- `src/vida_arte.js` (`DE.VA`): el dibujo de cada especie. `src/vida.js`: mesa, herencia, terrario y criaturas.
- `src/gravedad.js` (`DE.grav`): `P` son los generadores (`(azar, dificultad)` → problema), `SC` las escenas y `check()` comprueba rangos y soluciones.
- `src/dlc.js` (`DE.dlc`): lo común a los dos modos: capítulos, estrellas, historia, dilemas y premios. Los cuartos están en `world.js`.
- Los nombres de especies pasan por `T.t` al cargar: dos cosas con el mismo nombre en español comparten traducción (por eso «Coral de arrecife»).
- `src/test.js` solo viaja en el canal `web`.
- Después de cambiar datos: `node tools/historia-dlc.mjs`.

## 8. Cómo agregar contenido
- **Compuesto:** fila en `COMPOUNDS`: `[id, fórmula, nombre, SMILES (alternativas separadas por espacio), 'etiq3,etiq1', descripción, 'M' si es monómero]`. El bot verifica que el SMILES dé la fórmula y que la clave no se repita.
- **Problema:** objeto en `LEVELS[n].P`. El bot verifica que tenga solución con lo que el jugador puede tener en ese momento: elementos regalados, forjados antes y compuestos posibles.
- Después de cambiar algo: `node tools/bot.mjs 100` debe terminar en `RESULTADO: OK, 0 errores`.
