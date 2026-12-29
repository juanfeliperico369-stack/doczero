# Material de tiendas de Doc Element

Todo sale del propio juego con `node tools/tienda.mjs`. No hay dibujos ajenos ni escenas falsas, y no se muestran los niveles 91 a 100 ni los secretos de la historia.

## 1. Qué archivo va en cada lugar

### Google Play · Presencia en la tienda → Ficha principal

| Campo | Archivo | Medida |
|---|---|---|
| Ícono | `google-play/icono-512.png` | 512 × 512 |
| Gráfico de funciones | `google-play/portada-1024x500.jpg` | 1024 × 500, sin transparencia |
| Capturas de teléfono (máximo 8) | `capturas/es/con-frase/` 01 a 06, 11 y 12 | 1920 × 1080 |
| Capturas de tableta | `capturas/es/limpias/` 01 a 08 | 1920 × 1080 |
| Video | Enlace de YouTube con `trailer/DocElement-trailer-es-1080p.mp4` | 1920 × 1080 |

Para la ficha en inglés, usa las carpetas `en`. Medidas según [Google](https://support.google.com/googleplay/android-developer/answer/9866151).

### Steam · Página de la tienda → Recursos gráficos

| Campo | Archivo |
|---|---|
| Header capsule | `steam/header-920x430.png` |
| Small capsule | `steam/small-462x174.png` |
| Main capsule | `steam/main-1232x706.png` |
| Vertical capsule | `steam/vertical-748x896.png` |
| Page background | `steam/page-background-1438x810.png` |
| Library capsule | `steam/library-capsule-600x900.png` |
| Library header | `steam/header-920x430.png` |
| Library hero | `steam/library-hero-3840x1240.png` (sin letras, como pide Steam) |
| Library logo | `steam/library-logo-1280x720.png` (fondo transparente) |
| Capturas (mínimo 5) | `capturas/en/limpias/` y `capturas/es/limpias/` |
| Tráiler | `trailer/DocElement-trailer-en-1080p.mp4` y el de español |

En Steam van las capturas **limpias**: no conviene poner frases encima. Medidas según [Steamworks: tienda](https://partner.steamgames.com/doc/store/assets/standard), [biblioteca](https://partner.steamgames.com/doc/store/assets/libraryassets) y [tráileres](https://partner.steamgames.com/doc/store/trailer). Si el formulario pide otra medida el día que lo llenes, manda el formulario.

### Otros
- **itch.io:** `itch/cover-630x500.png`.
- **YouTube:** `trailer/miniatura-es.jpg` y `miniatura-en.jpg`, o `redes/youtube-1280x720.png`.
- **Instagram, TikTok y WhatsApp:** `redes/cuadrada-1080.png`.

## 2. Textos

### Nombre
Doc Element

### Google Play · descripción corta (máximo 80)
- **Español:** Química real, una nave perdida y una historia que no vas a olvidar.
- **Inglés:** Real chemistry, a drifting ship and a story you won't forget.

### Steam · descripción corta (máximo 300)
- **Español:** Despiertas solo en una nave a la deriva y no recuerdas tu nombre. Forja elementos como una estrella, arma moléculas átomo por átomo y lánzalas contra lo que amenaza tu hogar. Una novela gráfica con química real, 100 niveles y decisiones que cambian la historia.
- **Inglés:** You wake up alone on a drifting ship and can't remember your name. Forge elements like a star does, build molecules atom by atom, and fire them at whatever threatens your home. A graphic novel with real chemistry, 100 levels and choices that change the story.

### Descripción larga (Google Play, máximo 4000)

**En Steam, Epic, Microsoft Store y GOG quita los bloques «Biología y Gravedad» y «El Bucle»** de la ficha del juego: allí se venden aparte, y anunciarlos dentro sería engañar.

**Español**

> Despiertas solo en una nave a la deriva. No recuerdas tu nombre. La mente de la nave te enseña la única regla que importa: los átomos tienen manos, y no les gusta tenerlas vacías.
>
> Camina por la Ouroboros. Forja los elementos como lo hacen las estrellas. Arma moléculas átomo por átomo y lánzalas contra lo que amenaza la nave. Y cuando algo empiece a tocar la tabla periódica desde afuera, decide qué contestar.
>
> CREA
> • Arma moléculas de verdad: agua, cafeína, dopamina y más de cien en total
> • Fusiona núcleos hasta llegar al oro, y más allá
> • Mezcla, destila, cultiva, lee la luz de las estrellas y escribe ADN
>
> DEFIENDE
> • Cada batalla se gana entendiendo el problema: la molécula correcta pega más fuerte
> • Protege la nave cuarto por cuarto y sal a volar a buscar lo que falta
>
> DECIDE
> • Una novela gráfica de 10 temporadas en la que el dibujo y la música cambian contigo
> • Tus respuestas cambian los diálogos y el final
>
> BIOLOGÍA Y GRAVEDAD
> • Recrea la vida: 264 especies con su receta, de la primera célula al cacao, al perro y a criaturas de otros mundos
> • Calcula la caída de la nave con problemas que cambian cada vez y se ven en la pantalla
>
> EL BUCLE
> • Aprende a programar desarmando costumbres que se volvieron bucles: órdenes, condiciones, funciones, listas y claves
>
> ADEMÁS
> • 100 niveles y 1000 retos de química, genética y física
> • Funciona sin internet y no pide datos personales
> • Modo educativo para la clase
> • Diez idiomas: español, inglés, portugués, francés, alemán, italiano, ruso, hindi, chino y japonés
>
> La química es real. La nave, los elementos más allá del 118 y lo que vive afuera son ficción, y el juego te dice cuál es cuál.
>
> Para mayores de 13 años.

**Inglés**

> You wake up alone on a drifting ship. You can't remember your name. The ship's mind teaches you the only rule that matters: atoms have hands, and they hate keeping them empty.
>
> Walk the Ouroboros. Forge elements the way stars do. Build molecules atom by atom and fire them at whatever threatens the ship. And when something starts touching the periodic table from the outside, decide how to answer.
>
> CREATE
> • Build real molecules: water, caffeine, dopamine, more than a hundred in all
> • Fuse nuclei all the way to gold, and beyond
> • Mix, distill, grow, read starlight and write DNA
>
> DEFEND
> • Every battle is won by understanding the problem: the right molecule hits harder
> • Protect the ship room by room, and fly out to find what is missing
>
> DECIDE
> • A 10-season graphic novel whose art and music change with you
> • Your answers change the dialogue and the ending
>
> BIOLOGY AND GRAVITY
> • Rebuild life: 264 species, each with its recipe, from the first cell to cocoa, dogs and creatures from other worlds
> • Work out the ship's fall with problems that change every time and play out on screen
>
> THE LOOP
> • Learn to code by taking apart habits that turned into loops: orders, conditions, functions, lists and keys
>
> ALSO
> • 100 levels and 1000 chemistry, genetics and physics challenges
> • Works offline and asks for no personal data
> • Educational mode for the classroom
> • Ten languages: English, Spanish, Portuguese, French, German, Italian, Russian, Hindi, Chinese and Japanese
>
> The chemistry is real. The ship, the elements beyond 118 and what lives outside are fiction, and the game tells you which is which.
>
> For ages 13 and up.

### Expansión · ficha para tiendas de PC (3 USD)
- **Nombre:** Doc Element: Biología y Gravedad · *Doc Element: Biology & Gravity*
- **Español:** Dos cuartos que la nave te ocultó. En uno, un árbol te pide rehacer la vida entera, receta por receta. En el otro, una brújula malhumorada sabe hacia dónde caen. 264 especies, 36 problemas que nunca se repiten igual, 24 capítulos y un patio para inventar órbitas.
- **Inglés:** Two rooms the ship kept from you. In one, a tree asks you to rebuild all of life, recipe by recipe. In the other, a bad-tempered compass knows where you are falling. 264 species, 36 ever-changing problems, 24 chapters and a yard for inventing orbits.
- **Capturas:** `11-jardin`, `12-gravedad` y `14-orbitas`. Requiere el juego base.

### Segunda expansión · El Bucle (3 USD)
- **Nombre:** Doc Element: El Bucle · *Doc Element: The Loop*
- **Español:** Un módulo viejo se acopla a la nave. Adentro, una voz lleva cuarenta años preguntando lo mismo. Diez personas escribieron sus costumbres como programas; tú aprendes a programar para entenderlas. Doce capítulos, 34 clases de reto que cambian siempre, un taller para dibujar y compartir redes y un modo sin fin. No hace falta saber programar.
- **Inglés:** An old module docks with the ship. Inside, a voice has been asking the same question for forty years. Ten people wrote their habits down as programs; you learn to code to understand them. Twelve chapters, 34 kinds of ever-changing challenge, a workshop to draw and share nets, and an endless mode. No coding experience needed.
- **Advertencia para la ficha:** habla de adicciones (alcohol, nicotina, medicamentos, apuestas y compras) sin mostrar consumo. No es un tratamiento.
- **Capturas:** `13-bucle` y `15-taller`. Requiere el juego base.

### YouTube
- **Título en español:** Doc Element · Tráiler oficial
- **Título en inglés:** Doc Element · Official Trailer
- **Descripción:** la descripción corta de Steam y el enlace para jugar en la web.
- Marca el video como **no hecho para niños** y **sin anuncios**: Google Play pide que el video de la ficha no muestre anuncios.

## 3. Qué contestar en los formularios

| Pregunta | Respuesta |
|---|---|
| Categoría en Google Play | Juego → Aventura. Etiquetas: puzle, educativo, historia |
| Público objetivo en Google Play | 13 a 15, 16 a 17 y 18 o más. **No marques edades menores** |
| Seguridad de los datos | No recoge ni comparte datos. **Cambia si activas anuncios o compras** |
| Cuestionario de edad | Sí a violencia de fantasía y a referencias a drogas, alcohol, tabaco y **apuestas** (El Bucle las menciona y hace una cuenta sobre cajas sorpresa; no se apuesta nada). No a sangre, sexo, azar jugable y chat |
| Idiomas en Steam | Marca los diez en «interfaz» y «subtítulos»; en «audio completo», ninguno. Falta que personas nativas revisen las traducciones |
| Contenido hecho con IA en Steam | Sí, prehecho. No hay IA funcionando mientras se juega |

Texto para la pregunta de IA en Steam:

> The game's code, procedural artwork, procedural music and part of its text were created with the help of AI tools, under the author's direction and review. No AI runs while the game is being played.

Steam pregunta por el contenido que ve el jugador, no por las herramientas internas ([PC Gamer, enero de 2026](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/)). Como aquí la ayuda llegó al arte, la música y los textos, se declara. Steam muestra una nota pública en la página.

## 4. Antes de publicar

1. Mira el tráiler completo con sonido, en el celular y en el computador.
2. Revisa las ocho frases de las capturas. Se cambian en `SHOTS`, dentro de `tools/tienda.mjs`.
3. Si cambia el dibujo del juego, vuelve a correr la herramienta: tarda unos siete minutos.
4. Sube el video a YouTube desde la cuenta del estudio, no desde la personal.
