# Biblia de Doc Element

**Documento maestro del proyecto** · versión 3.5.0 · diciembre de 2026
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
| **Aprender haciendo** | Primero se juega, después se explica | Escuela para bebés, planos guía, cada error explica la regla rota |
| **De niño a experto** | Dificultad progresiva por temporada | Guiado → Aprendiz → Medio → Difícil → Experto (tabla `DIFF`) |
| **Offline y gratis** | Un solo HTML; funciona sin internet y en teléfonos modestos | PWA, APK y un archivo HTML que se abre con doble clic |
| **Seguro para menores** | Sin datos personales, sin anuncios por ahora, sin rutas de síntesis peligrosas | Ver §9 |
| **Estética de revista neón** | La revista EMSAY y el juego INDUSTRY ART del autor, llevados a negro total, bordes morados y letra azul | Títulos gigantes condensados, cajas con borde grueso, sello «Lab advisory» |

### 1.2 Público

- **Principal:** de 10 a 16 años (desde el final de primaria hasta el bachillerato) que ven química por primera vez.
- **Secundario:** docentes de ciencias que quieren una herramienta lista para clase, y adultos curiosos.
- **Accesible para menores de 10:** la Escuela de ÉTER y los niveles guiados permiten jugar sin leer mucho. La voz lee los textos en voz alta.

### 1.3 Géneros y referencias

Puzle de construcción, combinación al estilo de Little Alchemy, cartas y batallas en tiempo real, mapa de misiones y ordenación de líquidos al estilo de los *water sort*. Referencias de tono y mecánica: The Right Mix, la tabla periódica, Rick y Morty (solo el humor de ciencia ficción, con guion original), Skywire, Plague Inc. (brotes como bloques abstractos) y Little Alchemy. No se copian personajes, arte ni niveles de ningún juego existente.

---

## 2. Historia

### 2.1 Premisa

El planeta natal del jugador murió hace millones de años. La **Ouroboros**, una nave alquimista, viaja con su tripulación dormida en cápsulas de criogenia. El jugador despierta primero: creció dormido, con cuerpo de adulto y mente de esponja. La IA de la nave, **ÉTER**, le enseña ciencia para mantener viva la nave. Con cada temporada, el jugador, **Doc**, se vuelve más ambicioso: primero un científico, después un loco, y al final una *entidad de la creación*.

### 2.2 Arco por temporadas

| Temporada | Niveles | Tema | Ambición de Doc | Jefe final |
|---|---|---|---|---|
| 1 · **Núcleo** | 1–10 | Átomos, moléculas, forja de elementos, polímeros, isla de estabilidad | «Quiero entender de qué está hecho todo» | La Entropía |
| 2 · **Fármacos** | 11–20 | Medicinas, neurotransmisores, antídotos, antibióticos, drogas (solo como amenaza) | «Quiero curar la mente» | La Nebulina (droga ficticia) |
| 3 · **Genes** | 21–30 | ADN, ARN, código genético, mutaciones, edición genética (concepto) | «Quiero mejorar el cuerpo» | La Quimera |
| 4 · **Organismos** | 31–40 | Células, energía, bacterias, virus, hongos, plantas, defensas, ecosistemas | «Quiero crear vida» | El Primogénito |
| 5 · **Tesis** | 41–50 | Orbitales, tabla periódica, luz, estrellas, energía, electricidad, materiales, catálisis, cuántica | «Quiero dominar la realidad» | El Demonio de Maxwell |
| 6 · **Génesis** (arco Fase Dios) | 51–60 | Big Bang, superpesados, isla de estabilidad, elementos 119–125, química prebiótica, mundo de ARN, primera célula, evolución, terraformar, falso vacío | «Quiero ser el creador» | Cosmóloga Duarte |
| 7–10 · **Fase Dios** (planeada) | 61–100 | Especies, elementos y universos nuevos; en el nivel 100 se crea un universo | — | — |

Cada temporada abre y cierra con diapositivas de historia (`STORY.s2i`, `STORY.s2e`, etc.). Cada nivel tiene un diálogo breve (`talk`) y una transmisión con teoría, un dato real y una entrada de diario de ficción (`tx`).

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

Todos son diseños **originales**, dibujados en SVG por código (`src/chars.js`). Regla: nunca imitar a personajes de otras obras.

---

## 4. El mundo: la nave Ouroboros

La nave dibujada en corte **es el menú** del juego (`src/ship.js`). Cada sala es un botón:

| Sala | Cubierta | Para qué sirve | Se abre en |
|---|---|---|---|
| Forja | A | Unir núcleos y crear elementos (acelerador de partículas) | Nivel 1 |
| Reactor | A | Balancear y ejecutar reacciones | Nivel 1 |
| Laboratorio | A | Construir moléculas átomo por átomo | Nivel 1 |
| Genética | A | Doble hélice, ARN, codones y mutaciones | Nivel 21 |
| Puente | A | Mapa de misiones y amenazas | Nivel 1 |
| Bodega | B | Colección de frascos (elementos, compuestos, polímeros e híbridos) | Nivel 1 |
| Destilería | B | Separar líquidos (puzle de ordenar) | Primer nivel con destilación |
| ÉTER | B | Menú, guía, ajustes y créditos | Nivel 1 |
| Criogenia | B | Escuela para bebés, historia, espejo y tripulación | Nivel 1 |
| Cultivo | B | Células, clasificar, ordenar y contener brotes | Nivel 31 |
| Transmisiones | B | Guiones de video por nivel | Nivel 1 |
| Observatorio | Techo | Orbitales y espectros | Nivel 41 |
| Antena | Techo | Reto diario y duelos | Nivel 1 |

La sala de la siguiente misión brilla con una baliza **!** y Doc espera dentro. Los tripulantes despiertos aparecen en sus salas.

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

### 5.6 Genética (temporada 3)

Completar la doble hélice (A–T y G–C), transcribir a ARN (A→U), traducir codones con el código genético estándar y reparar o editar mutaciones, como la anemia falciforme (GAG→GTG).

### 5.7 Cultivo (temporada 4)

Señalar las partes de una célula (bacteria, célula animal, célula vegetal, virus, levadura), ordenar procesos, clasificar y **contener brotes** en un tablero: proteges casillas por turno mientras el brote avanza. Todos los tableros tienen solución comprobada.

### 5.8 Observatorio (temporada 5)

- **Orbitales:** se colocan electrones siguiendo las reglas de Aufbau, Hund y Pauli. Al terminar, los electrones sin pareja se conectan con las «manos» del laboratorio.
- **Espectros:** se identifican elementos por sus líneas de emisión.

### 5.9 Modos adicionales

Escuela de ÉTER (tutorial de 14 pasos para principiantes), reto diario (5 moléculas con la misma semilla para todos), duelo LAN (WebRTC sin servidor, por código QR), duelo asíncrono por «Bluetooth» (un código que se comparte), cartas imprimibles e informe CSV para docentes.

---

## 6. Progresión y economía

### 6.1 Estrellas

Cada problema da de 1 a 3 ★ según el tiempo usado y los errores. El máximo es 1800 ★ en 600 problemas. Rangos: Despierto, Aprendiz, Alquimista, Doc Element, Farmacólogo, Maestro de la Mente, Ente de la Creación (540★) y Arquitecto de Mundos (660★).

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

19 medallas en total, entre ellas por moléculas, fusiones, híbridos, colección, 3 estrellas, escuela, estilo, explorador, racha diaria, orbitales, Eternio, cada temporada y el rango máximo.

### 6.6 Tripulación

Al terminar cada temporada despierta un tripulante.

### 6.7 Personalización

En el espejo se cambian nombre, piel (6), peinado (7), color de pelo (9), ojos (4), traje (7), accesorio (7) y matraz (4). Algunas piezas se ganan con estrellas o con logros, como el casco de forja, las órbitas y el traje dorado.

---

## 7. Dirección de arte

- **Paleta:**

  | Color | Código |
  |---|---|
  | Negro | `#000` |
  | Morado | `#a42cff` |
  | Morado oscuro | `#4d1785` |
  | Azul tinta | `#39c8ff` |
  | Magenta | `#ff2fb3` |
  | Ámbar | `#ffc23a` |
  | Verde | `#2dffb3` |
  | Blanco frío | `#e9f6ff` |

- **Tipografía:** «Titulos» (TeX Gyre Heros Condensed Bold) para titulares gigantes en mayúsculas; Inter para el texto; monoespaciada para datos.
- **Recursos de revista:** banda superior, números en contorno, cajas con borde grueso y mayúsculas espaciadas, marco de película, pies «PAG» y sello «Lab advisory · Verídico · Contenido seguro».
- **Interfaz diegética:** la interfaz vive dentro de la nave. Laboratorio con mesa e instrumentos montados, estante de frascos, sintetizador CREAR y forja como acelerador de partículas.
- **Horizontal primero:** en teléfono vertical, el juego pide girar el dispositivo, con la opción de seguir en vertical.
- **Animación con moderación:** respeta «reducir movimiento» del sistema; la edición Lab tiene además un modo sin animaciones.

## 8. Audio

Música procedural (Web Audio) que cambia con el estado: menú, laboratorio, batalla y destilación. Efectos sintetizados (sin archivos de audio) y vibración opcional. Voz con el sintetizador del dispositivo (opcional), con un tono distinto para cada personaje.

## 9. Reglas de contenido y seguridad (obligatorias)

1. **Medicinas y drogas legales:** se pueden construir, con información real de efectos, dosis segura en general y riesgos. Siempre con la nota «educativo, no consejo médico».
2. **Drogas ilegales:** **nunca** se pueden construir. Aparecen solo como amenazas, con información general del daño que causan y de la ayuda disponible. Se usan nombres ficticios cuando conviene (la Nebulina).
3. **Prohibido** incluir rutas de síntesis, cantidades, purificación o instrucciones de laboratorio para sustancias controladas o peligrosas.
4. **Patógenos y edición genética:** solo como concepto. Nada de cultivo, obtención ni «mejora de función».
5. **La ficción se marca** como ficción.
6. **Privacidad:** no se recogen datos personales y no hay analíticas. Los anuncios están apagados (`CFG.ADS=false`). Si algún día se activan, deben usar SDK certificados para familias de Google Play y nunca anuncios personalizados a menores.
7. **Créditos obligatorios:** «One Zero por Infinite Tree».

## 10. Arquitectura técnica (resumen)

- **Un solo HTML offline**, generado desde `src/` por `tools/build.mjs`, sin librerías de red.
- **Ediciones:** `node tools/build.mjs` (Original) y `node tools/build.mjs --edition lab` (Lab).
- **Módulos:**

  | Archivo | Contenido |
  |---|---|
  | `data.js` y `season2..5.js` | Contenido |
  | `engine.js` | Química, nuclear, batalla, estado y validación de partidas |
  | `chars.js` | Personajes |
  | `ship.js` | La nave |
  | `ui.js` | Interfaz |
  | `genes.js`, `cultivo.js` y `obs.js` | Salas especiales |
  | `online.js` | Duelos |
  | `school.js` | Escuela y consejos |
  | `lab.js` | Edición Lab |
  | `test.js` | Validador y bot |

- **Web:** PWA en GitHub Pages: `/doczero/` es la Original y `/doczero/lab/` la Lab, cada una con su service worker y su caché.
- **Android:** Capacitor 7 (`tools/apk.sh [original|lab] [debug|release]`). Ids: `com.infinitetree.docelement` y `com.infinitetree.docelement.lab`. Se firman con llaves privadas fuera del repositorio.
- **Calidad:** `node tools/bot.mjs 100 [--edition lab]`:
  - valida los datos y los 600 problemas (y el Modo Familia);
  - hace clics reales en teléfono y PC;
  - corre partidas al azar y un duelo LAN entre dos navegadores;
  - debe terminar en `RESULTADO: OK, 0 errores`.
- **Seguridad:** ver [`SECURITY.md`](../SECURITY.md).

## 11. Las dos ediciones

| | **Original** | **Lab** |
|---|---|---|
| Qué es | El juego tal como lo dirigió el autor | El mismo juego con mejoras propuestas por la IA |
| Identificador Android | `com.infinitetree.docelement` | `com.infinitetree.docelement.lab` |
| Firma | Llave «docelement-original» | Llave «docelement-lab» |
| Web | `/doczero/` | `/doczero/lab/` |
| Partida | `docelement.v1` | `docelement.lab.v1`; la primera vez copia la partida de la Original |
| Extras | — | Ayuda adaptativa, letra grande, alto contraste, sin animaciones, repaso rápido, copias automáticas y modo aula |

Ambas comparten el 100 % del contenido: historia, 600 problemas, Modo Familia, personajes, salas y logros.

## 12. Hoja de ruta

Detalle en [`docs/estrategia/ESTRATEGIA_Y_LANZAMIENTO.md`](estrategia/ESTRATEGIA_Y_LANZAMIENTO.md).

1. **Validación con jugadores reales:** probar con 5 niños y 2 docentes y ajustar con el informe CSV.
2. **Publicación en tiendas:** Google Play (programa para familias) y la web como PWA para iPhone.
3. **Versión en inglés y modo para daltónicos.**
4. **Fase Dios (61–100):** especies, elementos y universos nuevos (la temporada 6, Génesis, ya está hecha).
5. **Licencias para colegios** (Edición Aula/Lab) y material docente alineado con los estándares de ciencias.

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
| **Edición Lab** | La segunda edición, con mejoras propuestas |
