# 01 · Primera impresión a ciegas

Jugué antes de leer los documentos del proyecto. Excepción: mi herramienta cargó sola `CLAUDE.md` (instrucciones para agentes, sin nada del juego). Antes de jugar también corrí `build`, `seguridad`, `idiomas` y `bot`, y vi sus resúmenes.

**Equipo:** Chromium sin pantalla, 360×740 táctil simulado y 1366×768. No es un teléfono real. Los tiempos incluyen mi lectura de capturas, así que **no sirven como tiempo humano**: cuento toques.

**Hasta dónde llegué a mano:** nivel 1, retos 1 a 6, en vertical; arranque, cómic, personaje, tutorial y nave en PC. **No llegué al final del nivel 3 a mano** (son 30 retos). El resto se revisó con el solucionador y por lectura del código (fase 3).

## Reloj y toques (vertical)
| Momento | Toques acumulados |
|---|---|
| Aviso «gira tu dispositivo» y portada | 2 |
| Cómic de inicio (7 viñetas) | 10 |
| **Primera acción divertida** (tocar un átomo) | 11 |
| Fin del tutorial (14 pasos) | 22 |
| Primer reto ganado | 30 |
| Primera batalla ganada | unos 70 |

Antes del primer átomo hay que pasar 2 pantallas de entrada, 7 de historia, la creación de personaje y 2 tarjetas de tutorial. Una persona que lee puede tardar 1 a 2 minutos (estimación, no medida).

## Qué entendí y qué no
- **Entendí bien:** «cada átomo tiene manos» y la carita triste/feliz. Se entiende sin saber química. El aviso «Inestable: 2 átomos con manos libres» enseña en el momento del error.
- **Dudé:** la historia dice que soy «Doc», la nave es «Ouroboros», la mente es «ÉTER»; llegan tres nombres seguidos. El globo de ÉTER sigue mostrando «Muévete arrastrando…» dentro del laboratorio.
- **Dudé:** el tutorial promete «en un minuto» y tiene 14 pasos, luego aparecen más tutoriales por sala.
- **No aprendí a balancear:** en el reto 3 el juego balancea la ecuación solo.

## Primer momento en que alguien cerraría el juego
En vertical, al salir del tutorial: el globo de ÉTER queda aplastado en una columna de una palabra por línea y encima de él otra tarjeta (ver P-01). Parece roto.

## Frase para un amigo
«Es un juego de armar moléculas dándoles la mano, metido en un cómic de una nave espacial muy bien dibujado.»

## Tres miradas (hipótesis mías, no personas reales)
- **14 años, odia la química:** le gustan el cómic, el personaje y las caritas. Riesgo: tanto texto y tarjetas antes de jugar; la primera batalla se gana de un golpe y no emociona.
- **Profesora con 35 estudiantes:** valora que funcione sin internet y que sea un solo archivo. Se preocupa porque se puede avanzar siguiendo el texto resaltado, sin pensar, y porque la historia ocupa parte de la clase.
- **Comprador de Steam que vio el tráiler:** el arte del cómic y la portada prometen aventura; lo que juega los primeros 10 minutos es un tutorial escolar.

## Hallazgos

### [P-01] En vertical, el globo de ÉTER se aplasta en una columna de una palabra por línea
- Gravedad: media (el vertical es opcional; ver segunda comprobación)
- Certeza: comprobado
- Dónde: nave, 360×740, español. Captura `capturas/P-globo-aplastado.jpg`
- Cómo repetirlo: 1. Partida nueva en vertical. 2. Terminar el tutorial con «¡A jugar!» estando en el reto 1. 3. Mirar la nave.
- Qué pasa y qué debería pasar: el texto queda en unos 60 px de ancho detrás del minimapa; además otra tarjeta lo tapa. Debería tener el ancho de la pantalla y salir una sola tarjeta.
- Por qué le importa: es de lo primero que se ve; parece un fallo.
- Propuesta: ancho mínimo del globo y poner el minimapa debajo en vertical; no mostrar dos tarjetas a la vez. · Esfuerzo: 2 a 4 h

- **Segunda comprobación (dos partidas nuevas):** el globo mide 140 × 329 px en 360 × 740, con una palabra por línea y el botón «▸2» encima de la última. En horizontal (740 × 360) mide 296 × 70 px y se lee bien. El juego pide girar el teléfono; el fallo aparece solo si se elige «Seguir en vertical». La medida de «unos 60 px» de arriba es el ancho aparente del texto en la captura.

### [P-02] Las tarjetas de tutorial se apilan sobre la pantalla de victoria
- Gravedad: alta
- Certeza: comprobado
- Dónde: batalla 1-6, vertical. `capturas/P-tutorial-sobre-victoria.jpg`
- Cómo repetirlo: 1. Entrar a la primera batalla. 2. Pasar las tarjetas 1 y 2, construir agua y pulsar LANZAR sin leer la 3.
- Qué pasa: la tarjeta «¡LANZA!» 3/3 queda encima de «★★★» y resalta un botón CREAR que está detrás.
- Propuesta: cerrar el tutorial al terminar la batalla. · Esfuerzo: 1 a 2 h

### [P-03] El último paso del tutorial deja correr un reto con reloj por detrás
- Gravedad: media
- Certeza: comprobado (una vez)
- Dónde: laboratorio, paso 14/14, vertical. `capturas/P-tutorial-con-reloj.jpg`
- Qué pasa: el botón «▶ Primer enlace» asoma sobre la tarjeta, se puede tocar y arranca el reloj de 120 s con la tarjeta puesta. Al pulsar «¡A jugar!» quedé en la nave con el reloj corriendo (103 s al volver).
- Propuesta: bloquear lo de atrás mientras la tarjeta esté abierta y pausar el reloj fuera del laboratorio. · Esfuerzo: 2 h

### [P-04] La primera batalla se gana con un solo lanzamiento
- Gravedad: alta
- Certeza: comprobado
- Dónde: nivel 1, reto 6
- Qué pasa: el enemigo tiene 40 de vida; una molécula de agua lo vence. El aviso «si repites pierde fuerza» nunca se puede probar.
- Por qué le importa: la batalla es el gancho del juego y debuta sin tensión.
- Propuesta: que pida dos sustancias distintas. · Esfuerzo: 1 h

### [P-05] El aviso «¡Así te ves, Doc!» tapa la bandeja que el tutorial pide tocar
- Gravedad: baja
- Certeza: comprobado
- Dónde: laboratorio, vertical. `capturas/P-aviso-tapa-bandeja.jpg`. Desaparece solo a los pocos segundos.
- Propuesta: avisos arriba. · Esfuerzo: 1 h

### [P-06] Títulos cortados en vertical: «LABORA…», «REACTOI»
- Gravedad: baja · Certeza: comprobado · Dónde: barra superior, 360 px. `capturas/J-reactor-balancea-solo.jpg`
- Propuesta: ícono solo o letra menor en pantallas angostas. · Esfuerzo: 1 h

## Lo que sí impresiona
La portada, el cómic de apertura y la nave dibujada tienen identidad propia y calidad alta (`capturas/A-portada-pc.jpg`, `capturas/A-comic-pc.jpg`).
