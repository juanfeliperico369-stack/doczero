# 02 · Jugabilidad y mecánicas

Auditor: Claude (IA). Fecha: 2026-12-26. Versión 4.4.0, commit dfa30e3.
Etiquetas: **Comprobado / Deducido / Opinión / No pude comprobar**.

## Lo primero: qué jugué y qué no

- **Jugué a mano** (navegador sin pantalla, teléfono simulado de 360×740 y PC de 1366×768): portada, cómic, tutorial, retos 1-1 a 1-6. Detalle en `01-primera-impresion.md`.
- **No jugué a mano** los niveles 2 al 100. Eso es el 99 % del juego. Para ellos tengo tres fuentes, y ninguna sustituye a una persona jugando:
  1. Los datos de los 1.000 retos (los saqué ejecutando el código del juego en una máquina virtual de Node).
  2. El bot del proyecto (`tools/bot.mjs`): resolvió 1000/1000 y consiguió 2997★. **Prueba que son resolubles. No prueba que sean entretenidos, ni que tengan buena dificultad:** el bot sigue la guía del propio juego.
  3. Una prueba de cambios que hice en copias (ver `03-codigo-y-errores.md`).
- **No puedo sentir** si es divertido, si la dificultad sube bien, ni si la música ayuda. Una persona lo comprueba en 15 minutos: jugar los niveles 1, 10, 30, 60 y 100 durante 3 minutos cada uno y anotar cuándo se aburre.

## Cómo se juega (en mis palabras)

Armas moléculas átomo por átomo con los dedos, las unes, las lanzas contra amenazas o las combinas en un reactor. Cada nivel trae 10 retos, de 12 tipos. Hay historia, una nave que se amplía y un pequeño mundo de cultivo, genes, órbitas, etc.

## Lo que mide el número de retos (Comprobado, desde los datos)

| Tipo de reto | Cuántos | % |
|---|---|---|
| Batalla (construir la molécula que pide el escáner y lanzarla) | 242 | 24 % |
| Forja (nuclear, núcleos) | 166 | 17 % |
| Molécula (armar una) | 158 | 16 % |
| Pregunta / señales / decisión | 86 | 9 % |
| Organismos / cultivo | 79 | 8 % |
| Reacción | 76 | 8 % |
| Genética | 56 | 6 % |
| Orbitales / espectros | 48 | 5 % |
| Destilación | 43 | 4 % |
| Vuelo | 18 | 2 % |
| Polímero | 15 | 2 % |
| Defensa | 13 | 1 % |

Si se quita el texto, hay **867 firmas distintas de 1000**. No hay relleno burdo. Pero:

### [J-01] Un cuarto del juego es el mismo reto con otra amenaza
- **Gravedad:** media · **Certeza:** Comprobado (los números), Opinión (que cansará)
- **Dónde:** 242 retos tipo batalla.
- **Qué pasa:** todos son "construye la molécula con la propiedad que pide el escáner y lánzala". Son 242 amenazas con nombre distinto, pero el gesto no cambia. En las temporadas 7 a 10 domina la forja (50 y 47 retos por temporada) y los cuestionarios (16 a 27).
- **Por qué importa:** la variedad por *tipo* es buena; por *temporada*, no. Quien llega a la temporada 8 hace casi siempre lo mismo.
- **Propuesta (sin aplicarla):** repartir los tipos por temporada y recortar batallas repetidas. Esfuerzo: medio.

### [J-02] Las preguntas se ganan por descarte
- **Gravedad:** media · **Certeza:** Comprobado en el código (`src/retos.js:28–30`)
- **Cómo repetirlo:** abrir cualquier reto de pregunta; elegir mal; volver a elegir.
- **Qué pasa:** una respuesta equivocada cuesta 4 segundos y suma un error, pero se puede reintentar sin límite, y terminar tarde da al menos 1★. Con 4 opciones, siempre se gana.
- **Por qué importa:** hasta 86 retos (el 9 %) enseñan menos de lo que prometen: en un juego educativo, el error no cuesta nada que duela.
- **Propuesta:** que el error quite una opción (menos opciones, más riesgo) o que bloquee la estrella. Esfuerzo: pequeño.

### [J-03] La dificultad es una tabla, no una curva probada
- **Gravedad:** media · **Certeza:** Deducido
- **Dónde:** `src/data.js:187` (`DIFF`).
- **Qué pasa:** los niveles 1 y 2 no pueden fallar por tiempo (`fail:0`); desde el 3 sí (`fail:1`). Los tiempos van de 60 s a 440 s (mediana 110 s). Mi primera batalla (1-6, 40 HP) se ganó con un solo lanzamiento de agua (P-04).
- **Qué no sé:** nadie ha medido con jugadores si esa curva engancha. Los documentos del proyecto citan "el bot" como prueba, y el bot no se frustra.
- **Propuesta:** 5 personas reales, 20 minutos cada una, sin ayuda, y anotar dónde se detienen. Esfuerzo: una tarde.

### [J-04] El propio bot avisa de un reto flojo y sigue ahí
- **Gravedad:** baja · **Certeza:** Comprobado
- **Dónde:** salida de `node tools/bot.mjs 1`: "⚠ 1-6 Sed del invernadero: solo 1 carta efectiva".
- **Por qué importa:** es el aviso que el juego se pone a sí mismo y no se ha atendido.

### [J-05] La vista vertical opcional se ve descuidada
- **Gravedad:** media · **Certeza:** Comprobado
- **Dónde:** ver P-01, P-02 y P-06 en `01-primera-impresion.md`.
- **Resumen:** el juego pide girar el teléfono, pero ofrece "Seguir en vertical" y ahí aparecen globos aplastados a una palabra por línea y tarjetas apiladas encima de la pantalla de victoria. El bot prueba el modo vertical *solo en el reto 1-1*. En horizontal, que es el modo pensado, el globo se lee bien.

### [J-06] El tutorial dura 22 toques y es bueno, pero se pisa solo
- **Gravedad:** media · **Certeza:** Comprobado
- **Qué pasa:** la primera acción divertida (tocar H) llega al toque 11; el tutorial termina en el 22; el primer reto se gana en el 30. Es un buen ritmo. Los fallos están en P-02 y P-03: la última tarjeta deja correr un reto con reloj, y la tarjeta 3/3 se apila sobre la victoria.

## Lo que está bien (Comprobado)

- **Se entiende rápido.** Primera acción divertida al toque 11, sin leer manuales.
- **Los errores enseñan.** Un H₂O mal armado dice "Inestable: 2 átomo(s) con manos libres (O)": la regla química sale del error.
- **El reactor balancea solo,** pero la ecuación aparece. Se aprende leyendo.
- **Sobrevive a todo lo que le hice** (ver `03-codigo-y-errores.md`): partidas corruptas, almacenamiento lleno o bloqueado, nombres con HTML.
- **Arquitectura de reto limpia:** 12 tipos de reto bajo una misma estructura (`k`, `id`, `t`, `d`, `T`) que permite generar 1.000 retos sin copiar código.

## Notas de mecánicas (0 a 10, juicio mío)

| Mecánica | Nota | Por qué |
|---|---|---|
| Armar moléculas con los dedos | 8 | Directo, táctil, con reglas visibles |
| Reactor | 7 | Enseña, pero balancea solo |
| Forja nuclear | 7 | Idea fuerte; 166 retos son demasiados para una sola idea |
| Batalla | 5 | Se repite 242 veces |
| Preguntas | 3 | Se ganan por descarte |
| Destilación, polímeros, genética, vuelo, defensa | 6 (provisional) | Los vi en los datos, **no los jugué a mano** |

## Lo que no pude comprobar

- Diversión, ritmo y frustración reales (se necesita gente).
- Retos 1-7 en adelante a mano.
- Vuelo, defensa y duelo en red con un segundo jugador real.
- Si el modo "adaptativo" (`adap:1`) cambia la dificultad como dice.
