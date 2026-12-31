# Biblia de Doc Element

**Documento maestro del proyecto** · versión 7.1.0 · diciembre de 2026
Autoría y dirección: **One Zero · Infinite Tree**. Desarrollo asistido por IA bajo dirección del autor.
Anexo con todos los datos del juego, generado desde el código: [`docs/biblia/CONTENIDO.md`](biblia/CONTENIDO.md).

> Esta biblia es la referencia de **qué es** Doc Element, **por qué** es así y **cómo** se mantiene coherente. Si una decisión nueva contradice esta biblia, hay que actualizar la biblia a propósito, no por accidente.

---

## 1. Visión

**Doc Element** es un videojuego educativo arcade de química real. El jugador despierta de la criogenia en una nave alquimista, la **Ouroboros**, y aprende química construyendo de verdad: forja elementos uniendo núcleos, arma moléculas átomo por átomo, balancea reacciones, separa mezclas, lee genes, estudia microbios y mira la luz de las estrellas. Lo que construye se convierte en su arma contra los problemas de la nave.

**Frase de una línea:** *«Crea elementos. Resuelve el universo.»*

**Promesa al jugador:** empezar como un niño que no sabe qué es un átomo y terminar entendiendo por qué el oxígeno tiene dos manos, cómo nace el oro en una kilonova y por qué una sola letra del ADN puede causar una enfermedad.

### 1.1 Pilares (no negociables)

| Pilar | Qué significa | Cómo se nota |
|---|---|---|
| **Química real** | Valencias, fórmulas, reacciones balanceadas, energías nucleares, código genético y espectros reales (aproximados donde haga falta) | Nada de «magia»: si un compuesto no existe, se llama *híbrido* y se marca como ficción |
| **Aprender haciendo** | Primero se juega, después se explica | Escuela de ÉTER, planos guía, cada error explica la regla rota |
| **De niño a experto** | Dificultad progresiva por temporada | Guiado → Aprendiz → Medio → Difícil → Experto (tabla `DIFF`) |
| **Offline, y gratis si quieres** | Un solo HTML que funciona sin internet y en teléfonos modestos. Terminando el juego se consigue todo sin pagar | Página oficial y tiendas (§11) |
| **Seguro para menores** | Sin datos personales; anuncios sin personalizar; sin rutas de síntesis; modo educativo | Ver §9 |
| **Una nave que se camina** | Mundo 2D vectorial visto desde arriba, dibujado por código. Trazo grueso, colores vivos y espacio detrás | Se entra a cada cuarto caminando; nada de menús largos |

### 1.2 Público

- **Principal:** de 13 años en adelante (decisión del autor, 24‑dic: por la historia). Con el modo educativo sirve en clase.
- **Secundario:** docentes de ciencias que quieren una herramienta lista para clase, y adultos curiosos.
- **Accesible para menores de 10:** la Escuela de ÉTER y los niveles guiados permiten jugar sin leer mucho. La voz lee los textos en voz alta.

### 1.3 Géneros y referencias

Puzle de construcción, combinación al estilo de Little Alchemy, cartas y batallas en tiempo real, mapa de misiones y ordenación de líquidos al estilo de los *water sort*. Referencias de tono y mecánica: The Right Mix, la tabla periódica, Rick y Morty (solo el humor de ciencia ficción, con guion original), Skywire, Plague Inc. (brotes como bloques abstractos) y Little Alchemy. No se copian personajes, arte ni niveles de ningún juego existente.

---

## 2. Historia

### 2.1 Premisa

Un humano despierta a años luz de casa en una nave a la deriva, sin recordar su nombre. La nave, la **Ouroboros**, tiene una voz: **ÉTER**. Ella es la maestra hechicera y el jugador, su joven alquimista, al que llama Doc. Para sobrevivir hay que aprender de qué está hecho todo y volver a crearlo: primero los elementos, después lo imposible.

La historia trata de la soledad, la compañía y lo que dejamos. Los secretos (no contarlos en fichas ni tráileres):

- Las siete cápsulas de la tripulación siempre estuvieron vacías. ÉTER sostuvo siete voces para que Doc no estuviera solo.
- Doc se llama Elías Aurelio Mar y es muy viejo. Al final su tiempo se cumple y se vuelve uno con la nave y el cosmos, en partículas.
- El final es un paso natural, **nunca** una decisión de morir. El cierre le recuerda al jugador que hablar con alguien de confianza ayuda.

**Las decisiones** suman a uno de tres ejes: **sembrar**, **compañía** o **casa** (`S.dec`, `axis()` en `src/ui/`). El eje cambia diálogos y el epílogo.

### 2.2 Arco por temporadas

| Temporada | Niveles | Tema | Jefe o cierre |
|---|---|---|---|
| 1 · **Núcleo** | 1–10 | Átomos, moléculas, forja, polímeros, isla de estabilidad | La Entropía |
| 2 · **Fármacos** | 11–20 | Medicinas, neurotransmisores, antídotos, antibióticos | La Nebulina (droga ficticia) |
| 3 · **Genes** | 21–30 | ADN, ARN, código genético, mutaciones | La Quimera |
| 4 · **Organismos** | 31–40 | Células, bacterias, virus, hongos, plantas, ecosistemas | El Primogénito |
| 5 · **Tesis** | 41–50 | Orbitales, luz, estrellas, electricidad, cuántica | El Demonio de Maxwell |
| 6 · **Génesis** | 51–60 | Big Bang, supernovas, origen de la vida | La Semilla |
| 7 · **Tabla** | 61–70 | Forjar los elementos que faltan, del berilio al renio | La tabla se llena |
| 8 · **Isla** | 71–80 | Los pesados y los siete elementos imposibles (ficción) | El Vinculio |
| 9 · **Contacto** | 81–90 | Cuatro especies: umbríos, lumen, tejedores y quietos | Embajador de la Tierra |
| 10 · **Disolución** | 91–100 | La tripulación se despide y se sabe la verdad | Tres epílogos |

Cada temporada abre y cierra con diapositivas (`STORY.sNi`, `STORY.sNe`). Cada nivel tiene un diálogo breve (`talk`) y una lección con teoría, un dato real y una entrada de diario de ficción (`tx`).

### 2.3 Tono

Ciencia rigurosa con humor seco. ÉTER es sarcástico, pero nunca cruel. Doc es entusiasta, impulsivo y aprende de sus errores. La ficción es «casi real»: cuando algo es inventado, el juego lo dice, por ejemplo con «ficción», «híbrido» o «experimento mental».

---

## 3. Personajes

| Personaje | Rol | Diseño | Voz |
|---|---|---|---|
| **Doc** (el jugador) | Protagonista; crece en locura y poder con cada rango | Tupé morado asimétrico, visor de un ojo y traje de criogenia con el emblema Ouroboros. Con rango 2 lleva bata con manchas, con rango 3 los ojos le brillan y con rango 4 tiene aura. Es **personalizable** (§6.7) | Tono agudo y entusiasta |
| **ÉTER** | IA de la nave, maestra y conciencia | Un ojo dentro de una serpiente que se muerde la cola (el ouroboros) | Grave, seco y sarcástico |
| **Ingeniera Vega** | Tripulante; despierta al terminar la temporada 1 | Moño, antiparras y traje grafito | Consejos de forja |
| **Farmacéutico Ibarra** | Despierta al terminar la temporada 2 | Pelo corto, gafas, traje blanco e insignia | Consejos de dosis y antídotos |
| **Bióloga Nakamura** | Despierta al terminar la temporada 3 | Pelo largo y traje verde | Consejos de ADN y ARN |
| **Doctor Adeyemi** | Despierta al terminar la temporada 4 | Rapado, gafas y bufanda | Consejos de microbios y brotes |
| **Astrónoma Ríos** | Despierta al terminar la temporada 5 | Rizos, visor y órbitas | Consejos de luz y orbitales |
| **Cosmólogo Quispe** | Despierta al terminar la temporada 6 | Pelo corto y visor | Consejos de cosmología |
| **Radista Duarte** | Despierta al terminar la temporada 7 | Audífonos y traje nebulosa | Señales y contacto |
| **La Ceiba** | Voz de El Jardín: la última temporada de un árbol, guardada en los cables | Tronco con cara y copa redonda | Lenta, tierna, habla de generaciones |
| **La Brújula** | Voz de La Caída: computadora de navegación apagada por grosera | Brújula de latón con ceño | Seca, exacta, se ablanda con amabilidad |
| **Hilo** | Voz de El Bucle: un carrete que lleva cuarenta años preguntando «¿Otra vez?» | Carrete coral con cara y hebra suelta | Corta, repite, aprende a quedarse callado |

Todos son diseños **originales**, dibujados en SVG por código (`src/chars.js`). Regla: nunca imitar a personajes de otras obras.

---

## 4. El mundo: la nave Ouroboros

Desde la 4.0 la nave **se camina** (`src/world.js`, dibujo en `src/figuras.js`). Vista panorámica desde arriba, cámara que sigue a Doc y se ajusta con 🔍 (o la rueda y el pellizco); alrededor se ven el casco, el espacio y las estrellas. Con 🔍 lejos se ve la nave entera.

- **Moverse:** palanca en pantalla o tocar el suelo; en PC, flechas o WASD. ✦ o Espacio usa lo que hay cerca.
- **17 cuartos** (con El Jardín, La Caída y el Telar, acoplado por fuera), que se abren al avanzar: Forja, Reactor, Laboratorio, Genética, Puente, Bodega, Destilería, ÉTER, Criogenia, Cultivo, Transmisiones, Observatorio, Antena y Camarote.
- **Tripulantes** despiertos en sus cuartos; se conversa con ellos.
- **En pantalla:** nivel, monedas, energía, minimapa (al tocarlo, el mapa completo), los botones Tabla, Recetas, Tienda, Zoom y Menú, y la tarjeta de la misión siguiente.
- **Invasiones:** algunas especies atacan. Se defiende la nave desde dentro con cuatro reactivos: base contra ácido, ácido contra base, oxidante contra reductor y al revés.

---

## 5. Mecánicas

### 5.1 Laboratorio (síntesis)

- **Regla central:** cada átomo tiene «manos» (su valencia) y una molécula es estable cuando ninguna mano queda libre. Valencias en `VALENCE` (`src/data.js`).
- **Construir:** tocar un frasco del estante pone el átomo; tocar dos átomos los une; tocar un enlace lo hace doble o triple. **⚡H** completa los hidrógenos y **CREAR** identifica la molécula.
- **Identificación:** analizador SMILES propio y hash de Weisfeiler-Lehman del grafo (moléculas orgánicas); fórmula para las inorgánicas.
- **Híbridos:** una molécula estable que no está en el catálogo se guarda como *híbrido* (ficción) con propiedades deducidas de sus grupos funcionales.
- **Planos guía:** en niveles guiados aparece un plano punteado (layout 2D por fuerzas, sin cruces).

### 5.2 Forja (crear elementos)

- **Z** (número de protones) decide el elemento y **A** (la masa) decide el isótopo. Se cargan hasta 3 núcleos más neutrones.
- **Valle de estabilidad:** `Zs = A / (1.98 + 0.0155 · A^(2/3))`. Si |Z − Zs| > 1,5, el núcleo decae (β±) hasta estabilizarse. Por ejemplo, Ni-56 decae a Fe-56.
- **Energía:** energías de enlace reales y semiempíricas (Weizsäcker). Fusionar núcleos ligeros da energía ⚡; fusionar los pesados la cuesta.
- **Isla de estabilidad** (Z 114–126, N 176–190) y el **Eternio** (Z 126, ficción) como meta de la temporada 1.

### 5.3 Reactor

Ecuaciones con coeficientes. El jugador ajusta los números hasta que los átomos de ambos lados coinciden. Hay 60 reacciones reales con su ΔH; la energía se gana o se gasta según la reacción.

### 5.4 Destilería

Puzle de ordenar líquidos: cada color es una sustancia y la meta es un color por tubo. Siempre tiene solución, comprobada con búsqueda en profundidad.

### 5.5 Batalla: «síntesis bajo presión»

- Una amenaza tiene vida, regenera y daña la nave cada segundo. Es **débil** a ciertas propiedades (por ejemplo, Antiséptico) y **se cura** con otras.
- Lo que se construye en vivo y se **lanza** hace mucho daño: el daño base se multiplica por 5 en la síntesis y por la complejidad de la molécula, el combo y el crítico.
- Las cartas preparadas en la Bodega son munición limitada.
- **Fatiga:** repetir la misma molécula le resta 15 % de efecto por uso (con un mínimo de 35 %). Los jefes con `fat:2` se adaptan el doble de rápido.
- **Mutación:** las amenazas con `mut:N` cambian de debilidad cada N segundos.
- **Ventana crítica:** si lanzas cuando el anillo dorado toca a la amenaza, el daño se multiplica por 1,5.
- **Formas de pelear (5.1):** desde el nivel 11, las batallas que no son de jefe ni mutan se turnan entre la normal y cuatro más.
  - **Golpe cargado:** cada 13 segundos la amenaza junta fuerza; un acierto en ese rato corta el golpe y pega más.
  - **Aguanta:** la nave se desgasta más rápido y cada acierto la repara. Resistir hasta el final también es ganar.
  - **Punto débil:** cambia cada 10 segundos; acertar ahí pega más.
  - **Coraza:** para la mitad del daño hasta que la golpean dos sustancias distintas o tres golpes.

### 5.6 Genética (temporada 3)

Completar la doble hélice (A–T y G–C), transcribir a ARN (A→U), traducir codones con el código genético estándar y reparar o editar mutaciones, como la anemia falciforme (GAG→GTG).

### 5.7 Cultivo (temporada 4)

Señalar las partes de una célula (bacteria, célula animal, célula vegetal, virus, levadura), ordenar procesos, clasificar y **contener brotes** en un tablero: proteges casillas por turno mientras el brote avanza. Todos los tableros tienen solución comprobada.

### 5.8 Observatorio (temporada 5)

- **Orbitales:** se colocan electrones siguiendo las reglas de Aufbau, Hund y Pauli. Al terminar, los electrones sin pareja se conectan con las «manos» del laboratorio.
- **Espectros:** se identifican elementos por sus líneas de emisión.

### 5.9 Tabla y recetario (4.0)

La **tabla completa** muestra los 118 elementos, el Eternio y los siete imposibles. Al tocar uno sale su **receta**: ingredientes, cuarto donde se hace y el botón para ir. La forja usa esa misma receta (`src/recetas.js`). El recetario lista también moléculas, polímeros y reacciones.

### 5.10 Retos del Puente (4.0)

| Reto | Qué se hace |
|---|---|
| Pregunta | Lógica y ciencia |
| Señales | Repetir la secuencia de luz y sonido |
| Decisión | Sin respuesta correcta; cambia la historia |
| Vuelo | Pilotar la nave y recoger protones y neutrones para armar un núcleo |
| Defensa | Sacar a los invasores de los cuartos |

### 5.11 El Espejo (4.0)

En la Ouroboros **todo se puede crear, también lo oscuro** (`src/sombra.js`, pedido del autor). Al crear una sustancia que ha hecho daño, la historia muestra lo que le hizo a la gente, deja una pregunta y cuenta qué lo repara. No premia ni castiga. El límite está en §9.

### 5.12 El Jardín: biología (5.0)

Cuarto con **la Ceiba**. Se parte de LUCA y se llega a **264 especies** con cuatro verbos (`src/vida_datos.js`, `src/vida.js`):

| Verbo | Qué hace | Ejemplo |
|---|---|---|
| Evolucionar | Una especie en un ambiente, durante muchísimo tiempo | Alga verde + Tierra |
| Cultivar | Elegir una parte y repetir por generaciones | Col silvestre + Flor = brócoli |
| Cruzar | Dos especies cercanas | Yegua y burro = mula |
| Aliar | Dos seres que se ayudan | Hongo + alga = liquen |

Cada capítulo tiene 6 recetas, un cuadro de herencia, un terrario que debe durar 60 semanas, una criatura diseñada para su mundo y un dilema. Desde la 7.1 los capítulos mezclan tres minijuegos más: leer la letra (de ADN a proteína), árbol de familia (unir parientes más cercanos) y quién se come a quién (cadenas, efectos y energía). Lo de ciencia ficción está rotulado.

### 5.13 La Caída: matemáticas y física (5.0)

Cuarto con **la Brújula**. Treinta y seis problemas (`src/gravedad.js` y `src/dlc_mas.js`), de sumar agua a la relatividad. Se mueve un control y la escena muestra el resultado. Los números son nuevos en cada partida y la solución se comprueba al crearlos. El cuaderno enseña la idea; tras dos fallos, también la cuenta. El **Patio de órbitas** es libre: se ponen planetas y lunas y todos se atraen con todos; trae el ocho de tres cuerpos, una solución real.

Los tres modos tienen versión sin fin, práctica de un tema suelto, reto de hoy (sin castigo por no venir) y «Lo que elegiste». El capítulo 12 cierra distinto según hayas elegido más compañía, casa o sembrar, y al terminar los tres sale una escena común. La ficha completa está en [`CONTENIDO-DLC.md`](biblia/CONTENIDO-DLC.md) y la historia en [`HISTORIA-BIOLOGIA-Y-GRAVEDAD.md`](historia/HISTORIA-BIOLOGIA-Y-GRAVEDAD.md).

### 5.13b El Bucle: programación (7.0)

Módulo acoplado por fuera, con un telar e **Hilo**. Se aprende a programar con diez costumbres que se volvieron bucles (`src/bucle.js`). Hay 34 clases de reto, con números y caminos nuevos en cada partida:

| Clase | Qué se hace |
|---|---|
| Camino | Escribir un programa de bloques que lleve el hilo del carrete a la puerta y corte los anzuelos |
| Lectura | Decir qué muestra un programa: cajas, bucles, condiciones, funciones, listas, búsqueda |
| Regla | Ajustar una condición con «y», «o» y «no» hasta que cumpla una tabla |
| Clave | Abrir un mensaje cifrado con XOR |
| Ordenar | Poner en su sitio las líneas de un programa desarmado |
| Estados | Completar la tabla de una máquina hasta que cada prueba termine bien |
| Taller de redes | Dibujar una red propia, programarla y compartirla con un código corto |

Orden: secuencia, repetición, variables, condiciones, «mientras», funciones, listas, depurar, cifrar y permiso, y un programa que sirve para cualquier red. Cada programa de bloques se puede ver en Python. Los caminos salen de un programa que los resuelve, así que siempre tienen solución.

**Cuidado del tema:** la adicción se cuenta como algo que le pasa al cerebro y se trata, nunca como falta de voluntad. Recaer es arreglar una línea. Las diez personas dieron permiso. Un botón, «Hablar de esto», dice a quién acudir y que nadie deje de golpe el alcohol o un medicamento sin ayuda. El *hacking* es de ficción y la lección es el permiso.

La historia está en [`HISTORIA-EL-BUCLE.md`](historia/HISTORIA-EL-BUCLE.md).

### 5.13c La Órbita (7.2)
Juego corto en el borde de la pantalla: átomos que pasan, una red, una carga de cuatro casillas y un pedido. En PC vive sobre la barra de tareas, en el navegador en una ventana flotante y en Android también con expediciones por notificación. Da poco y no abre niveles: acompaña, no reemplaza la historia. Controles: `docs/CONTROLES.md`.

### 5.14 Modos adicionales

Escuela de ÉTER, reto diario, contrarreloj, expedición, simulacro de defensa, repaso, retos del profe con código, duelo LAN por QR, duelo por código, cartas imprimibles, voz e informe CSV para docentes.

---

## 6. Progresión y economía

### 6.1 Estrellas

Cada problema da de 1 a 3 ★ según el tiempo usado y los errores. El máximo es 3000 ★ en 1000 problemas.

### 6.2 Rangos

| Rango | Estrellas |
|---|---|
| Despierto | 0 |
| Aprendiz | 50 |
| Alquimista | 140 |
| Doc Element | 240 |
| Farmacólogo | 330 |
| Maestro de la Mente | 420 |
| Ente de la Creación | 540 |

Desde la 4.0 hay más rangos hasta 2600 ★ (`RANKS` en `engine.js`).

Además hay **nivel de jugador** (experiencia) y **monedas** 🪙, que se ganan al resolver y mejorar problemas (`src/eco.js`).

El aspecto de Doc cambia con el rango.

### 6.3 Energía ⚡

Se gasta en la forja, en las reacciones que absorben energía y en las pistas. Se recupera sola (1 cada 2 s, hasta 100) y al ganar problemas.

### 6.4 Dificultad

Por nivel, en la tabla `DIFF`:

| Campo | Qué controla |
|---|---|
| `g` | Ayuda: 3 plano completo, 2 plano sin H, 1 lista de átomos, 0 solo el nombre |
| `fail` | Si el reloj puede hacer perder |
| `ah` | Ayudas |
| `bal` | Si ÉTER balancea la ecuación |
| `crit` | Ventana crítica |
| `rg` | Regeneración de las amenazas |

### 6.5 Logros

Medallas, entre ellas por moléculas, fusiones, híbridos, colección, 3 estrellas, escuela, estilo, explorador, racha diaria, orbitales, Eternio, cada temporada y el rango máximo.

### 6.6 Tripulación

Al terminar cada temporada despierta un tripulante.

### 6.7 Personalización

En el Espejo del camarote se cambian nombre, piel, peinado, pelo, ojos, traje, accesorio y matraz. La **Tienda** suma mascotas, estelas, pinturas de la nave y temas de interfaz. **Cada objeto tiene una causa en la historia y un nivel en que se regala**: al terminar el nivel 100 se tiene todo sin pagar. Las monedas (o el dinero, en tiendas) solo lo adelantan.

---

## 7. Dirección de arte (4.0)

- **Lenguaje:** 2D vectorial dibujado por código, trazo oscuro grueso, formas redondas, color plano con una sola sombra y un brillo. Nada de arte ajeno: géneros y juegos conocidos son inspiración, nunca copia.
- **Interfaz** (`src/arcade.css`): paneles petróleo, botones con canto y respuesta al tocarlos, amarillo para avanzar. Cinco temas: Nave, Atardecer, Bosque, Cuaderno y Neón.
- **Cada cuarto tiene su color** y sus muebles; se reconoce sin leer el letrero.
- **Tipografía (4.3):** títulos tallados como un grabado de linóleo, con dos dibujos por letra para que no se repitan; texto en una letra de lectura argentina; 103 íconos propios en vez de emoji.
- **Taller (4.3):** tintas de imprenta (petróleo, ocre, coral y crema) en vez de neón; nada brilla con halo. El emblema es una serpiente hexagonal que se muerde la cola: el uróboro con el que Kekulé contó que vio el benceno, y el nombre de la nave. Los átomos completos van en tinta llena; los que tienen manos libres, huecos. Doc lleva lápiz en la oreja, mechón blanco, gafete tachado, parche cosido y bata quemada.
- **Novela gráfica (4.1):** papel, trama de puntos, trazo que tiembla y onomatopeyas. El dibujo cambia con cada temporada (`src/tinta.js`, `src/tinta.css`). Doc es siempre un científico adulto.
- **Ocho idiomas:** es, en, pt, fr, de, ru, zh y ja completos (`src/idiomas/`). Falta la revisión de personas nativas.
- **Horizontal primero;** en vertical el juego propone girar y se puede seguir.
- **Accesibilidad:** letra grande, alto contraste, sin animaciones y control izquierdo o derecho.

## 8. Audio

Música procedural (Web Audio): 21 temas con parte A y B e instrumentos calculados por el juego, uno por temporada y por situación; sube con el peligro en batalla; con volúmenes separados y sala de música en Ajustes. Efectos sintetizados (sin archivos de audio) y vibración opcional. Voz con el sintetizador del dispositivo (opcional), con un tono distinto para cada personaje.

## 9. Reglas de contenido y seguridad (obligatorias)

1. **Medicinas y drogas legales:** se pueden construir, con información real de efectos, dosis segura en general y riesgos. Siempre con la nota «educativo, no consejo médico».
2. **Sustancias oscuras (El Espejo, decisión del autor del 24‑dic):** se pueden crear como rompecabezas de átomos, con su escena de reflexión, el daño real y dónde está la salida. En el modo educativo no aparecen.
3. **Prohibido, sin excepción:** rutas de síntesis, precursores, cantidades, condiciones o purificación de sustancias controladas o peligrosas. Las sustancias de El Espejo nunca tienen reacción en `REACTIONS`. No se agregan agentes nerviosos ni otras armas químicas modernas, ni explosivos.
4. **Patógenos y edición genética:** solo como concepto. Nada de cultivo, obtención ni «mejora de función».
5. **La ficción se marca** como ficción.
6. **Privacidad y anuncios:** no se recogen datos y no hay analíticas; la partida es de cada jugador y vive en su equipo. Un anuncio por nivel completado, como máximo, con SDK para familias y sin personalizar. Un control de adulto protege las compras y los enlaces que salen del juego.
8. **El final:** la disolución es natural. Nunca se presenta como salida a la tristeza, y el mensaje de hablar con alguien de confianza no se quita.
7. **Créditos obligatorios:** «One Zero por Infinite Tree».

## 10. Arquitectura técnica (resumen)

Detalle en [`GUIA_IA.md`](GUIA_IA.md) §4. Un solo HTML sin internet, generado desde `src/` por `tools/build.mjs`; CSP con huella de cada script. Web como PWA en GitHub Pages, Android con Capacitor 7 (`tools/apk.sh`) y PC con Electron (`tools/pc.mjs`). Pruebas: `node tools/bot.mjs` y `node tools/seguridad.mjs`.

## 11. Una sola edición, cuatro canales

La edición Lab se integró en el juego en la 4.0. `/doczero/lab/` redirige y la partida de la Lab se importa si iba más adelantada.

| Canal | Dónde | Precio | Qué trae |
|---|---|---|---|
| `web` | Página oficial | Gratis | Todo abierto, expansión incluida, un anuncio por nivel (máximo 100), donación, descargas y enlaces a tiendas |
| `pc` | Descarga gratis para Windows, Mac y Linux | Gratis | Igual que la web |
| `tienda` | Google Play e iOS | Gratis | Se abre por etapas, un anuncio por nivel, objetos sueltos y **todo abierto y sin anuncios por 5 USD** |
| `premium` | Steam, Epic, Microsoft Store y GOG | 5 USD; cada expansión, 3 USD | Sin anuncios y todo abierto. Las expansiones se compilan con `--dlc` (Biología y Gravedad) y `--dlc2` (El Bucle) |

## 12. Hoja de ruta

El contenido está completo (100 niveles y tres modos de expansión). Lo que sigue es probar con personas, conectar las tiendas y lanzar por etapas: [`PLAN_DE_LANZAMIENTO.md`](estrategia/PLAN_DE_LANZAMIENTO.md).

## 13. Glosario

| Término | Significado |
|---|---|
| **Manos** | Valencia: cuántos enlaces forma un átomo |
| **Híbrido** | Molécula estable que no existe en el catálogo (ficción) |
| **Plano** | Silueta punteada de la molécula objetivo |
| **Forja** | Fusión nuclear para crear elementos |
| **Fatiga** | Pérdida de efecto al repetir la misma molécula en batalla |
| **Temporada** | Bloque de 10 niveles y 100 problemas con su historia |
| **ÉTER** | La IA de la nave |
| **Ouroboros** | La nave y su emblema |
| **Canal** | Versión compilada para una tienda o para la web (§11) |
| **El Espejo** | Escenas de reflexión al crear sustancias oscuras |
