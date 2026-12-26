# 05 · Ciencia e historia

Auditor: Claude (IA). Fecha: 2026-12-26. Versión revisada: 4.4.0, commit dfa30e3.
Etiquetas: **Comprobado** (lo medí yo con una herramienta aparte), **Deducido**, **Opinión**, **No pude comprobar**.

## Qué revisé y cómo (para que lo repitas)

Saqué los datos del juego ya cargado (`DE.ELEMENTS`, `DE.DB.comp`, `DE.REACT.rx`) y los comparé con herramientas que no son del proyecto:

| Qué | Con qué | Resultado |
|---|---|---|
| 118 elementos: símbolo y masa | librería `periodictable` 2.1.0 | **Comprobado.** 118 de 118 símbolos bien. 8 masas distintas, todas en elementos superpesados (Rf, Db, Sg, Bh, Hs, Mt, Rg, Mc). El juego usa el número de masa del isótopo más estable; la librería usa otro valor. **No es error** del juego. |
| 160 compuestos: fórmula, átomos y SMILES | RDKit 2026.09.3 (agrega los H y cuenta) | **Comprobado.** 161 estructuras revisadas (un compuesto trae dos). 0 SMILES inválidos. 0 diferencias entre la estructura y el conteo de átomos. 3 "diferencias" son solo escritura: `Mg(OH)2`, `Ca(OH)2`, `Al(OH)3` con paréntesis. No son errores. |
| 66 reacciones: balance de átomos | script mío, sin usar el verificador del juego | **Comprobado.** 66 de 66 balanceadas. |
| 66 reacciones: energía (ΔH) | mis tablas de memoria (NBS/NIST) | **Deducido.** Revisé todas contra lo que recuerdo. 1 con signo equivocado (ver hallazgo V-01). El resto, correctas o dentro de lo razonable. No abrí las tablas en línea: ver "No pude comprobar". |
| Nombres vs fórmulas | lectura de los 160 | **Comprobado** por lectura. No vi nombres cambiados. |

Los propios chequeos del juego (`tools/bot.mjs`) no prueban esto: su solucionador sigue la guía del juego. Lo que digo arriba sale de herramientas externas.

## Lo que está bien (con prueba)

- La base de datos química es sólida. Con 160 compuestos, 66 reacciones y 118 elementos, no encontré un solo error de átomos, fórmula o símbolo. Para un proyecto de una persona y varias IA, eso es raro y valioso. **Comprobado.**
- Las sustancias oscuras ("El Espejo", `src/sombra.js`) se tratan con cuidado: solo estructuras de enciclopedia, ninguna tiene reacción, no hay rutas ni cantidades. Verifiqué que ninguna de las 7 aparece en las 66 reacciones. **Comprobado.**
- Las historias del Espejo que leí tienen datos correctos y bien medidos: Ypres 1915 con cloro y fosgeno después, DDT y las cáscaras de huevo, plomo en la gasolina, Protocolo de Montreal 1987, cloro y ozono. **Deducido** (de memoria, sin abrir fuentes).
- La ficción se rotula dentro del juego: "Los imposibles (ficción)", "Ficción casi real", "(Ficción: nadie lo ha creado.)". **Comprobado** en `es.txt` (líneas 937, 1259, 2344).

## Hallazgos

### [V-01] La hidratación del CO₂ tiene el signo de la energía al revés
- **Gravedad:** baja · **Certeza:** Deducido
- **Dónde:** reacción `R_H2CO3` (`CO2+H2O=H2CO3`), ΔH = +20 kJ.
- **Cómo repetirlo:** abrir la reacción en el juego o `DE.REACT.rx.R_H2CO3.dH`. Compararla con NBS: CO₂(g) −393,5; H₂O(l) −285,8; H₂CO₃(aq) −699,7. Da −20,3 kJ, no +20.
- **Qué pasa y qué debería pasar:** el juego dice que absorbe calor; en la tabla la reacción libera un poco.
- **Por qué importa:** un profesor que tenga a mano la tabla lo notará. Y es un caso en que el juego afirma algo falso de forma tranquila.
- **Propuesta (sin aplicarla):** cambiar a −20 y revisar a mano el resto de ΔH con una fuente abierta. Esfuerzo: 10 minutos para este; 1–2 horas para revisar los 66.

### [V-02] El modo educativo no esconde las sustancias oscuras, aunque el código dice que sí
- **Gravedad:** alta (si se vende a colegios) · **Certeza:** Deducido, con una parte Comprobada
- **Dónde:** `src/sombra.js:6` ("En el modo educativo no aparece"); `src/sombra.js:34` y `:48`; `src/nave.js:113` (`KID = kids && c.s2`).
- **Cómo repetirlo:** con el modo educativo activo, abrir la receta de `METN` desde el Recetario (en la página: `DE.nave.recC('METN')`). Se abre con su fórmula C10H15N, su dibujo y el botón SINTETIZAR.
- **Qué pasa y qué debería pasar:** el modo educativo solo cierra la *escena* del Espejo y la hoja "El Espejo". Pero los 7 compuestos (morfina, cocaína, THC, metanfetamina, fosgeno, DDT, tetraetilo de plomo) siguen existiendo en la base. El filtro del modo educativo (`KID`) solo esconde los marcados `S2`, y estos no tienen esa marca. En la lista del Recetario no los vi en mi prueba (153 compuestos), pero la receta se abre por id. **No pude** probar el Laboratorio a mano, pero busqué en `lab.js` y `engine.js` y no hay ningún filtro del modo educativo, así que **deduzco** que un niño en modo educativo puede armar la estructura de metanfetamina y el juego la reconoce como compuesto, solo que sin la historia que la acompaña.
- **Por qué importa:** el modo educativo es la promesa para colegios y familias. Hoy la promesa escrita en el código no se cumple del todo. Y la versión sin escena es *peor* que la versión con escena: se quita la historia que dice "esto hizo daño" y queda la estructura sola.
- **Qué NO es:** no hay ruta de síntesis, ni precursores ni cantidades en el juego. Es solo una estructura de enciclopedia armada con átomos. Por eso no la marco crítica.
- **Cómo lo puede comprobar una persona en 15 minutos:** activar Ajustes → modo educativo, abrir el Laboratorio, armar C10H15N según el dibujo de la receta y ver si lo reconoce.
- **Propuesta (sin aplicarla):** marcar los 7 con la misma marca que usa el modo educativo, y que el Laboratorio no los reconozca ahí. Esfuerzo: pequeño.

### [V-03] La portada y la tienda dicen "126 elementos"; solo existen 118
- **Gravedad:** media · **Certeza:** Comprobado
- **Dónde:** `index.html:7` ("aprendes a crear los 126 elementos"), `index.html:168` ("126 elementos"), `src/idiomas/es.txt:1462`.
- **Qué pasa y qué debería pasar:** 118 son reales. Uno es Eternio (126, ficticio) y 7 son "imposibles" inventados. Dentro del juego sí lo rotulan como ficción. Fuera (portada, descripción para buscadores, tienda) no.
- **Por qué importa:** un docente que lea "126 elementos" en una tienda piensa en un error de química. Para un juego educativo, la frase de venta es la primera lección y es falsa.
- **Propuesta (sin aplicarla):** "118 elementos reales y 8 imaginarios" en portada y ficha. Esfuerzo: 10 minutos.

### [V-04] El juego dice una cosa de los idiomas en los ajustes y otra en la portada
- **Gravedad:** alta · **Certeza:** Comprobado (el texto), **No pude comprobar** (qué sale en cada idioma)
- **Dónde:** ajustes: "Español e inglés están completos. En los demás idiomas… las lecciones y los retos avanzados salen en inglés". Documentación y portada: "8 idiomas".
- **Por qué importa:** ver `06-idiomas.md`. Para esta sección basta con decir que la ciencia no se puede dar por entendida en 6 de 8 idiomas si lo que dice el propio juego es cierto.

## Seguridad de contenido (sin copiar detalle)

- **Sustancias controladas, armas químicas, explosivos, patógenos, venenos:** ninguna ruta, precursor, cantidad ni condición. Comprobado en los 7 del Espejo y en las 66 reacciones. La reacción termita (Fe₂O₃ + Al) y la de cianuro de hidrógeno (CH₄ + NH₃ → HCN + H₂, y "cinco HCN forman adenina") son química de libro de texto: la primera es una demostración clásica de laboratorio, la segunda es la hipótesis de Oró sobre el origen de la vida. Las dejo como **aceptables**. (Opinión.)
- **El fosgeno aparece como estructura** ("Gas de la Primera Guerra Mundial…"). El propio documento de diseño dice "no se agregan armas químicas modernas". El fosgeno es histórico y la historia que lo acompaña es de rechazo, no de instrucciones. Opinión: aceptable *con* la escena, discutible *sin* ella (ver V-02).
- **Edad e invitación al daño:** la nave del juego es 13+. Leí las escenas de morfina, cocaína, metanfetamina: describen daño, no lo invitan. No encontré nada que se pueda leer como invitación a hacerse daño. **No leí** `HISTORIA-COMPLETA.md` ni todo el texto de las lecciones, así que esto vale solo para lo leído.
- **No encontré nada que marcar como crítico.**

## Historia y ficción

- **Lo que leí:** la sinopsis, la biblia, ~57 % de `es.txt` y las escenas del Espejo. La historia (nave a la deriva, ÉTER, Doc, los Umbríos) es coherente, tiene tono propio y trata de frente temas duros (adicción, guerra, plomo en la gasolina) sin glorificarlos. Opinión: lo mejor del proyecto en contenido.
- **Tono:** "¡Química, nena!" como frase de victoria y "¡Vale!"/"ordenador" mezclan español de España con un autor colombiano. Es tema de coherencia, no de ciencia: ver `06-idiomas.md`.
- **Una frase rara:** "Yo me llamo Doc y no terminé el doctorado hasta los cincuenta niveles" es confusa. Baja.

## Lo que NO pude comprobar

- **`docs/historia/HISTORIA-COMPLETA.md` (103 KB):** sin leer. La parte de historia y final de la historia solo la evalué por la sinopsis y las escenas que vi.
- **~43 % de `es.txt`:** sin leer (sobre todo lecciones y retos avanzados). Los datos de las preguntas del juego (1000 retos, ~86 de tipo pregunta) los revisé por muestra, no todos.
- **Los textos `desc` de los 160 compuestos:** leí muchos, no todos, contra una fuente.
- **Energías (ΔH):** no abrí NIST/PubChem en línea; usé mis tablas de memoria. Una persona con el CRC Handbook lo comprueba en 1–2 horas.
- **Los otros 7 idiomas en ciencia:** solo estructura, ver `06-idiomas.md`.
- **Probar el Laboratorio a mano en modo educativo** (V-02).
