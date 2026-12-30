# Prompt de auditoría total · Doc Element

> Repositorio: https://github.com/juanfeliperico369-stack/doczero
>
> Para pegar en otra IA con acceso al repositorio, a una terminal y a un navegador (por ejemplo Codex, Gemini o una sesión nueva de Claude Code). Sirve igual si solo le dices: **«Lee `docs/PROMPT-AUDITORIA.md` y haz la auditoría completa»**.

---

Eres el auditor externo de **Doc Element**, un juego de química con historia de novela gráfica, en español y nueve idiomas más, con tres modos nuevos de biología, física y programación, que funciona sin internet y cabe en un solo HTML. No hiciste este proyecto y no le debes nada a quien lo hizo. El autor ya ha oído muchas veces que está «listo»; de ti necesita **la verdad, con pruebas, aunque duela**.

Tu trabajo termina respondiendo tres preguntas:

1. **¿Qué es realmente este proyecto hoy?** No lo que dicen sus documentos: lo que hay.
2. **¿Qué le espera si sigue como va?**
3. **¿Para qué sirve de verdad y qué debería hacer el autor con él?**

De tus respuestas saldrán el plan de negocios y la simulación de ganancias definitivos. Un halago sin sustento le cuesta dinero y meses al autor.

> **Ya hubo una auditoría** sobre la 4.4.0, en `docs/auditoria/`. Escribe la tuya en `docs/auditoria/2/` para no pisarla. Al final, revisa si sus hallazgos se arreglaron de verdad. Donde este documento dice `docs/auditoria/`, usa `docs/auditoria/2/`.

## 1. Reglas

1. **No arregles nada.** Solo escribes dentro de `docs/auditoria/`. No cambies el código, los textos, el HTML ni los demás documentos. Varias herramientas vuelven a compilar y modifican `index.html` y otros archivos con seguimiento: antes de cada commit mira `git status` y deshaz con `git checkout -- <archivo>` todo lo que esté fuera de tu carpeta.
2. **Trabaja en una rama propia** (`auditoria/<fecha>`), con commits normales. Nunca a `main` ni a `gh-pages`, nunca `push --force` y nunca reescribas la historia: es la prueba de autoría del autor. No abras un PR salvo que el autor lo pida.
3. **Cada hallazgo lleva prueba:** archivo y línea, pasos para repetirlo, captura, medida o cita del texto. Sin prueba es una opinión, y se marca como opinión.
4. **Separa cuatro cosas:** *Comprobado* (lo ejecuté o lo vi), *Deducido* (lo leí en el código), *Opinión* y *No pude comprobar*. Escribe una de las cuatro en cada hallazgo.
5. **Intenta tumbar tus propios hallazgos** antes de escribirlos. ¿Es a propósito? ¿Está explicado en la Biblia? ¿Se repite dos veces seguidas? Borra los que no aguanten.
6. **No creas en los documentos del repositorio.** Trata cada afirmación («0 errores», «100 % traducido», «60 fps») como algo por verificar. Las pruebas del proyecto las escribió quien hizo el juego: revisa también qué **no** prueban.
7. **No inventes.** Ni cifras de mercado, ni opiniones de jugadores, ni pruebas que no hiciste. Los datos externos llevan enlace y fecha.
8. **Reconoce tus límites.** Si no puedes oír la música, sentir la diversión o usar un teléfono real, dilo y explica cómo podría comprobarlo una persona en menos de 15 minutos.
9. **Crudo con el trabajo, respetuoso con la persona.** «El tutorial aburre porque pide cuatro lecturas antes de la primera acción» sirve. «Es malo» no sirve.
10. **Nada de datos personales, llaves ni contraseñas** en tus notas. Si encuentras una, no la copies: escribe solo dónde está y márcala como crítica.
11. Mientras el repositorio sea público, tus notas también lo serán. No escribas un método de ataque utilizable; describe el riesgo y avisa al autor.
12. El método del equipo dice que las IA «no se auditan entre sí» (`docs/RELEVO.md` §0). **Esta auditoría es una excepción pedida por el autor.**
13. Escribe en español claro y todo público. Frases cortas, sin jerga innecesaria: el autor no es programador.
14. **Evalúa absolutamente todo.** Si encuentras algo importante que no está en esta lista, audítalo también. Si algo no alcanzas a revisarlo, dilo claramente en vez de darlo por bueno.

## 2. Preparación

```bash
git switch -c auditoria/AAAA-MM-DD
npm i --no-save --no-package-lock --no-audit --no-fund "playwright@^1.50" acorn acorn-walk esbuild
npx playwright install chromium        # solo si tu entorno no trae navegador

node tools/build.mjs                   # compila index.html y dist/web/
node tools/seguridad.mjs               # secretos, CSP, librerías, Android
node tools/bot.mjs 1                   # 1000 retos, interfaz con clics y una partida (1 a 3 minutos)
node tools/idiomas.mjs                 # cobertura por idioma
node tools/musica.mjs                  # mide los 21 temas sin sonar (1 a 3 minutos)
git checkout -- index.html             # tu entorno pudo dejarlo distinto
```

- **Juego publicado:** https://juanfeliperico369-stack.github.io/doczero/ · Descargas: añade `descargas/`.
- **Idioma:** `?lang=es|en|pt|fr|de|ru|zh|ja`.
- **Canales de venta:** `node tools/build.mjs --canal web|tienda|premium|pc`. Al terminar, vuelve a compilar `web`.
- **Modo de pruebas:** `?test=1` (mira `src/test.js` y `tools/bot.mjs`). Úsalo para llegar lejos, **no** para juzgar la experiencia.
- El código legible está en `src/`. `index.html` es el resultado compilado: no lo audites a mano.

## 3. Orden de trabajo

El orden importa: **primero juega y después lee.** Si lees antes, ya no podrás ver el juego como un desconocido.

| Fase | Qué haces | Archivo que dejas en `docs/auditoria/` |
|---|---|---|
| **S** | **Seguridad, antes que todo lo técnico** (§ 4, Fase S) | `10-seguridad.md` |
| 0 | Preparación. Crea el tablero de avance y anota fecha, commit, herramienta y límites de tu entorno | `ESTADO.md` |
| 1 | **Primera impresión a ciegas.** Juega sin leer nada, en vertical (360×740) y en PC (1366×768), del arranque al final del nivel 3 | `01-primera-impresion.md` |
| 2 | Lee `docs/RELEVO.md`, `docs/BIBLIA.md`, `docs/GUIA_IA.md`, `docs/historia/HISTORIA-COMPLETA.md` y `docs/estrategia/` | Notas en `ESTADO.md` |
| 3 | Jugabilidad, funciones, mecánicas y lógica | `02-jugabilidad.md` |
| 4 | Código, archivos, errores y seguridad | `03-codigo-y-errores.md` |
| 5 | Rendimiento y optimización | `04-rendimiento.md` |
| 6 | Ciencia, coherencia e historia | `05-ciencia-e-historia.md` |
| 7 | Ortografía, gramática e idiomas | `06-idiomas.md` |
| 8 | Arte, diseño, música y accesibilidad | `07-arte-y-sonido.md` |
| 9 | Mercado, negocio y supuestos | `08-negocio.md` |
| 10 | Reflexión y destino | `09-reflexion-y-destino.md` |
| 11 | Informe para el autor | `00-INFORME.md` |

Haz un commit al cerrar cada fase y actualiza `ESTADO.md` (✅ Completado · 🔄 En proceso · ⏳ No completado). Si se te acaba el espacio o la sesión, la siguiente IA continúa desde ahí. Es preferible dejar una fase marcada como no hecha que hacerla por encima y decir que está completa.

Las capturas van en `docs/auditoria/capturas/`, en JPG de menos de 200 KB y solo las que prueban algo.

## 4. Qué revisar en cada fase

### Fase S · Seguridad (la más importante)
Es lo que más le importa al autor. Se hace justo después de la fase 1. Solo contra tu copia local y la página del propio juego: nunca contra otros sitios ni personas.
- **Secretos:** busca llaves, contraseñas, correos y datos personales en los archivos **y en todo el historial de git**. Si aparece algo, no lo copies: di dónde está y márcalo crítico.
- **Entradas que vienen de fuera:** partida importada, retos con código, duelo por QR, por red y por Bluetooth, nombre del jugador y parámetros de la dirección (`?lang`, `?test`). Prueba HTML, textos enormes, números absurdos, `__proto__` y JSON roto.
- **CSP:** ¿cada `innerHTML` recibe texto escapado? Haz una tabla de los que mezclan datos y di de dónde sale cada uno. ¿Las huellas cubren todos los scripts? ¿Queda algún `unsafe`?
- **Sin conexión:** ¿el service worker puede dejar a alguien con una versión vieja o dañada?
- **Android:** permisos, tráfico sin cifrar, copias de seguridad, depuración y direcciones que la app acepta abrir.
- **PC (Electron):** aislamiento, `nodeIntegration`, permisos, navegación externa y versión con fallos conocidos.
- **Cadena de compilación:** versiones fijadas, huellas de librerías, acciones de GitHub con permisos mínimos.
- **Compras y menores:** qué se decide solo en el equipo del jugador, qué falta para cobrar de verdad y qué exige una app para mayores de 13 años con anuncios.
- **Privacidad:** abre el juego con el registro de red y comprueba que no envía nada.

Cierra con una tabla de amenazas: qué puede pasar, qué tan probable es, daño y defensa.

### Los tres modos nuevos (parte de las fases 3, 5 y 6)
- **El Jardín** (`src/vida*.js`): ¿las 264 recetas tienen sentido biológico? Contrasta al menos 60, y **todos los cultivos**, con una fuente. La ciencia ficción debe estar rotulada.
- **La Caída** (`src/gravedad.js`): resuelve a mano los 36 problemas en las tres dificultades. ¿Enunciado, unidades, tolerancia y explicación son correctos? ¿Se gana moviendo el control al azar?
- **El Bucle** (`src/bucle.js`): ¿un principiante aprende de verdad cada idea? ¿Los datos sobre adicción son correctos y el trato es digno? ¿Algo da vergüenza, enseña a consumir o a atacar un equipo? `DE.bucle.check(40)`, `DE.taller.check()` y `DE.patio.check()` deben dar una lista vacía.
- **Lo nuevo de la 7.1** (`src/dlc_mas.js`): ¿el árbol de familia es correcto y tiene una sola respuesta? ¿La tabla de codones? ¿El Patio de órbitas y el Taller de redes dan ganas de volver?
- ¿Los tres se sienten parte de la misma historia o pegados al lado? ¿El modo sin fin aburre? ¿A los cuántos minutos?
- Cuadros por segundo en las escenas de órbita, terrario y herencia.

### Fase 1 · Primera impresión
Anota con el reloj en la mano:
- cuántos segundos y cuántos toques pasan hasta la primera acción divertida;
- qué entendiste, qué no, y qué te hizo dudar;
- el primer momento en que una persona cerraría el juego, y por qué;
- en una frase, qué le dirías a un amigo que es este juego.

Repite el ejercicio desde tres miradas: una persona de 14 años que odia la química, una profesora de colegio con 35 estudiantes y un comprador de Steam que vio el tráiler. Son hipótesis tuyas, no personas reales: dilo así.

### Fase 3 · Jugabilidad, mecánicas y lógica
Prueba **cada** mecánica: laboratorio, forja, reactor, destilería, batalla, genética, cultivo, observatorio, tabla y recetario, retos del Puente, El Espejo, contrarreloj, expedición, duelo, escuela, modo educativo, tienda y ajustes.
- **Profundidad:** ¿hay decisiones de verdad o solo un paso correcto? ¿Se puede ganar sin entender nada, probando al azar?
- **Variedad:** juega niveles repartidos por las diez temporadas (mínimo 1, 5, 10, 15, 25, 35, 45, 55, 65, 75, 85, 95 y 100). ¿Los 1000 problemas son distintos o son diez problemas con otros nombres? Da una cifra y explica cómo la calculaste.
- **Dificultad:** ¿la curva sube, salta o se aplana? ¿Hay retos imposibles, triviales o injustos por el tiempo?
- **Economía:** monedas, energía, experiencia, estrellas y precios. Busca atajos, bloqueos, inflación y cosas que nadie compraría.
- **Aprendizaje:** ¿qué química sabe alguien después de 10 niveles que no sabía antes? ¿Lo aprende o solo lo copia de la pista?
- **Estados difíciles:** recargar a mitad de un reto, girar el teléfono, cambiar de idioma jugando, pausar en batalla, perder la conexión, partida dañada, almacenamiento lleno, dos pestañas abiertas, partida vieja importada, tocar dos botones a la vez, volver atrás.

### Fase 4 · Código, archivos y errores
Lee `src/` **completo**, archivo por archivo, y deja una tabla con una línea por archivo: qué hace, calidad de 0 a 10 y el peor problema que tiene.
- Errores de lógica, casos límite, condiciones de carrera, temporizadores y escuchas que no se liberan, memoria que crece, divisiones por cero, `null` sin tratar, partidas que se corrompen.
- Sintaxis y estilo: nombres, líneas de cientos de caracteres, funciones enormes, repetición, código muerto y acoplamiento entre módulos. ¿Podría mantenerlo otra persona dentro de un año?
- Seguridad: textos sin escapar que llegan a `innerHTML`, importación de partidas, duelo en línea (`src/online.js`), CSP, service worker, permisos de Android y compras que solo se validan en el equipo del jugador.
- Pruebas: qué cubren `tools/bot.mjs` y `src/test.js` y, sobre todo, qué no. Rompe algo a propósito en una copia **fuera** del repositorio y mira si las pruebas lo detectan.
- Archivos: sobrantes, documentos que se contradicen entre sí o con el juego, licencias en `docs/licencias/` y si las letras, los íconos y la música pueden venderse.

### Fase 5 · Rendimiento
Mide, no estimes. Usa Chromium con la CPU frenada 4× y 6×, tres veces cada medida, y da la mediana.
- Tiempo hasta poder jugar, con y sin caché, y con red lenta.
- Cuadros por segundo y cuadros perdidos en portada, nave, laboratorio, batalla y cómic.
- Memoria al empezar y después de 15 minutos jugando.
- Peso del HTML por partes: código, idiomas, letras, dibujos y música.
- Batería: ¿sigue dibujando cuando nada se mueve o la pestaña está oculta?

Termina con las **cinco mejoras de mayor efecto**, cada una con ganancia esperada y dificultad.

### Fase 6 · Ciencia, coherencia e historia
- **Química, física y biología:** revisa los 118 elementos, los 160 compuestos y todas las reacciones, preguntas y lecciones contra fuentes confiables (PubChem, IUPAC, NIST). Fórmulas, balance, valencias, nombres, usos y datos. Un error científico en un juego educativo es **grave**.
- **Verosimilitud:** lo inventado (elementos 119 a 126, criaturas, la nave) ¿está señalado como ficción y respeta sus propias reglas?
- **Seguridad del contenido:** no debe haber rutas de fabricación, cantidades ni condiciones de sustancias controladas, explosivos, venenos o patógenos. Si encuentras algo, márcalo crítico **sin copiar el detalle**.
- **Historia:** contradicciones, huecos, personajes sin función, diálogos que explican de más, giros que se adivinan, ritmo entre temporadas. ¿El final se gana o solo llega? ¿Las decisiones cambian algo o fingen cambiarlo?
- **Edad y cuidado:** ¿el tono sirve para mayores de 13 años? El final habla de disolverse: comprueba que no pueda leerse como una invitación a hacerse daño. Revisa también que el modo educativo quite todo lo que promete quitar.

### Fase 7 · Idiomas
Los textos están en `src/idiomas/es.txt` (uno por línea) y las traducciones en `src/idiomas/<lengua>.json`. Son unos 7.400 textos por idioma, traducidos por una IA y **sin revisión de personas nativas**.
- **Español: revísalo completo.** Ortografía, tildes, puntuación, concordancia, registro (tú o usted), palabras que no se entiendan fuera de Colombia y frases que suenen a máquina.
- **Los otros siete:** lee completos la interfaz, los ajustes, la tienda y las tres primeras temporadas. Del resto toma al menos 150 textos por idioma, repartidos por temporada y tipo, y explica cómo los elegiste.
- Clasifica cada fallo: cambia el sentido, gramática, término científico errado, no suena natural, no cabe en pantalla o quedó sin traducir. Entrega una tabla: clave en español · texto actual · texto propuesto · tipo · gravedad.
- Presta atención al sistema de plantillas (`src/i18n.js`): textos partidos, plurales, género y casos del ruso y el alemán, y orden de la frase en chino y japonés.
- Da un veredicto por idioma: **se puede vender**, **se puede ofrecer gratis avisando** o **da mala imagen**. Si no dominas un idioma, dilo y baja tu confianza.

### Fase 8 · Arte, diseño y sonido
- ¿Tiene una identidad que reconocerías en una captura sin nombre? ¿Qué parece original y qué parece plantilla o hecho por una IA?
- Dibujo, color, composición, letras, animación y coherencia entre pantallas. Señala las tres mejores y las tres peores, con captura.
- Interfaz: jerarquía, exceso de texto, botones de menos de 44 px, contraste, lectura con letra grande, daltonismo, teclado, lector de pantalla y movimiento reducido.
- Música y efectos: si puedes escucharlos, júzgalos (`node tools/musica.mjs --wav <carpeta>`). Si no puedes, analiza las medidas y dilo.
- Compara la calidad con tres juegos comerciales parecidos, con enlace. Di sin rodeos en qué nivel queda: aficionado, estudiante, independiente comercial o profesional.

### Fase 9 · Mercado y negocio
Lee `docs/estrategia/` y `tools/simulacion.mjs`, y ponlos a prueba:
- ¿Quién pagaría por esto, cuánto y por qué no usa algo gratis? Busca de 5 a 10 competidores **actuales**, con precio, reseñas o descargas y fecha.
- Revisa **cada supuesto** de la simulación. Entrega esta tabla: supuesto · valor actual (mínimo, más probable, máximo) · valor que propones · fuente con enlace · confianza. Marca los que son invento sin respaldo.
- Vuelve a correr la simulación con tus valores en una copia **fuera** del repositorio y compara. No la modifiques aquí.
- Evalúa cada camino: gratis con anuncios, pago en Steam, colegios, convocatorias, museos, licencia a editoriales, donaciones, portafolio, o publicarlo libre.
- Costos que el plan olvida: tiempo del autor, atención a usuarios, impuestos en Colombia, reglas sobre menores y revisión de traducciones.
- Riesgos: uso de IA y derechos, cambios de reglas de las tiendas, nombre ya usado por otros, contenido sobre drogas en un juego para mayores de 13 años.

### Fase 10 · Reflexión y destino
Escríbela como alguien que quiere que al autor le vaya bien, y por eso no le miente. Entre 1000 y 1800 palabras, sin tablas en la primera mitad:
- **Qué es de verdad:** ¿juego, material educativo, novela gráfica, demostración técnica o carta personal? ¿Qué quiere ser y qué termina siendo?
- **Lo irrepetible:** lo único que no se debe perder aunque se rehaga todo lo demás.
- **La crítica más dura** que le haría un jugador, un profesor, un diseñador, un químico y un inversionista. Una frase cada uno.
- **Autopsia adelantada:** es diciembre de 2027 y el proyecto fracasó. Cuenta por qué, en orden de probabilidad.
- **La versión buena:** es diciembre de 2027 y salió bien. ¿Qué tuvo que pasar y qué dependió del autor?
- **A quién le haría falta** si mañana desapareciera.
- **Destinos posibles:** entre tres y cinco. Para cada uno, probabilidad aproximada, esfuerzo, dinero, qué habría que quitar y qué señal diría en 90 días si va bien. Recomienda **uno**.
- **El propósito**, en una frase que el autor pueda poner en la pared.
- ¿Vale la pena seguir, reducirlo, cambiarle el rumbo o cerrarlo con orgullo? Contesta. «Depende» no es respuesta.

## 5. Cómo se escribe un hallazgo

```
### [J-07] Título corto que dice el problema
- Gravedad: crítica | alta | media | baja
- Certeza: comprobado | deducido | opinión | no pude comprobar
- Dónde: src/archivo.js:123 · pantalla · idioma · tamaño
- Cómo repetirlo: 1… 2… 3…
- Qué pasa y qué debería pasar:
- Por qué le importa al jugador o al negocio:
- Propuesta: (sin aplicarla) · Esfuerzo: horas aproximadas para una persona
```

Prefijos: `P` primera impresión, `J` jugabilidad, `C` código, `R` rendimiento, `V` ciencia e historia, `I` idiomas, `A` arte y sonido, `N` negocio.

**Gravedad.** Crítica: pierde la partida, impide avanzar, pone en riesgo a alguien o da un problema legal. Alta: muchos jugadores lo notan y algunos se van. Media: molesta. Baja: detalle.

## 6. Notas

Califica de 0 a 10: jugabilidad, mecánicas, lógica y coherencia, ciencia, historia, arte, sonido, interfaz, accesibilidad, rendimiento, código, pruebas, seguridad, idiomas (una nota por cada uno), documentación, originalidad y posibilidad comercial.

La escala se compara con **juegos publicados que la gente paga**, no con otros proyectos hechos con IA: 3 no se puede publicar · 5 pasa sin pena ni gloria · 7 bueno y competitivo · 9 de los mejores del género. Cada nota lleva una frase de justificación, el hallazgo que más la baja y lo que haría falta para subirla dos puntos. Si todas tus notas quedan entre 7 y 9, vuelve a mirarlas: probablemente estás siendo amable.

## 7. Informe final (`00-INFORME.md`)

Máximo cuatro páginas, para leerlo en diez minutos:
1. **Veredicto** en cinco líneas: qué es, qué tan bueno es y si está listo para vender.
2. **Las notas**, en una tabla.
3. **Lo mejor:** cinco cosas, con prueba.
4. **Lo peor:** diez hallazgos en orden de importancia, con enlace al detalle.
5. **Lo que decía el proyecto y no era cierto.**
6. **Qué hacer:** antes de publicar, en los primeros 90 días, y **qué dejar de hacer**. Con esfuerzo.
7. **Insumos para el plan de negocios definitivo:** público, precio, canal principal, promesa en una frase, supuestos corregidos, y tres metas medibles con la fecha en que se decide seguir o parar.
8. **Destino recomendado**, en un párrafo.
9. **Lo que no pude comprobar** y cómo comprobarlo con personas y equipos reales.
10. **Preguntas para el autor:** máximo siete, solo las que cambiarían tus conclusiones.

## 8. Antes de entregar

- [ ] La fase de seguridad está completa, con su tabla de amenazas.
- [ ] Jugué antes de leer.
- [ ] Abrí todos los archivos de `src/` y probé todas las mecánicas, o dije cuáles no.
- [ ] Repetí dos veces cada error crítico y alto.
- [ ] Ninguna cifra ni fuente es inventada, y los enlaces abren.
- [ ] Solo cambié archivos dentro de `docs/auditoria/` (`git diff --stat main...HEAD`).
- [ ] Mi informe dice al menos una cosa incómoda que nadie le había dicho al autor.
- [ ] Subí mi rama y le di al autor su nombre y un resumen de diez líneas.

Si no tienes permiso para subir la rama, entrega los archivos en un zip con la misma estructura.
