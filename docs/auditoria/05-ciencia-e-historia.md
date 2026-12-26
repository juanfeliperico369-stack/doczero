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
| 66 reacciones: energía (ΔH) | librería `chemicals` 1.5.2 (datos termoquímicos) y, para 24 sin datos allí, mi memoria | **Comprobado** en 42 (con la librería): coinciden al elegir el estado correcto (agua como gas o líquido, o disuelta). Las que solo cuadran suponiendo disolución acuosa son **Deducido**. 2 con el signo al revés y 1 dudosa (ver V-01). Las otras 24: **Deducido**. |
| Nombres vs fórmulas | lectura de los 160 | **Comprobado** por lectura. No vi nombres cambiados. |

Los propios chequeos del juego (`tools/bot.mjs`) no prueban esto: su solucionador sigue la guía del juego. Lo que digo arriba sale de herramientas externas.

## Lo que está bien (con prueba)

- La base de datos química es sólida. Con 160 compuestos, 66 reacciones y 118 elementos, no encontré un solo error de átomos, fórmula o símbolo. Para un proyecto de una persona y varias IA, eso es raro y valioso. **Comprobado.**
- Las sustancias oscuras ("El Espejo", `src/sombra.js`) se tratan con cuidado: solo estructuras de enciclopedia, ninguna tiene reacción, no hay rutas ni cantidades. Verifiqué que ninguna de las 7 aparece en las 66 reacciones. **Comprobado.**
- Las historias del Espejo que leí tienen datos correctos y bien medidos: Ypres 1915 con cloro y fosgeno después, DDT y las cáscaras de huevo, plomo en la gasolina, Protocolo de Montreal 1987, cloro y ozono. **Deducido** (de memoria, sin abrir fuentes).
- La ficción se rotula dentro del juego: "Los imposibles (ficción)", "Ficción casi real", "(Ficción: nadie lo ha creado.)". **Comprobado** en `es.txt` (líneas 937, 1259, 2344).

## Hallazgos

### [V-01] Dos reacciones tienen el signo de la energía al revés
- **Gravedad:** media · **Certeza:** Comprobado
- **Dónde:** `R_H2CO3` (`CO2+H2O=H2CO3`, `src/data.js:150`, ΔH = +20) y `R_ETHER` (`2C2H5OH=ETER+H2O`, `src/season2.js:63`, ΔH = +25).
- **Cómo repetirlo:** (1) Ácido carbónico: CO₂(g) −393,51; H₂O(l) −285,83; H₂CO₃(ac) −699,65 kJ/mol ([HyperPhysics](https://hyperphysics.gsu.edu/hbase/Tables/therprop.html), consultado 2026-12-26). Da ≈ −20. (2) Éter: con `chemicals` 1.5.2, etanol −277,0, éter −279,5 y agua −285,8 (líquidos) dan ≈ −11; en gas, ≈ −25.
- **Qué pasa y qué debería pasar:** el juego dice que ambas absorben calor; las dos lo liberan. La energía del Reactor sale de ΔH, así que el premio en el juego también va al revés.
- **Por qué importa:** un docente con una tabla lo nota, y el bot no lo ve (C-10).
- **Dudosa:** `R_SIEM` («Proceso Siemens», ΔH = +240). Con SiCl₄ gas la cuenta da cerca de +290. Además, el proceso Siemens industrial usa triclorosilano (SiHCl₃), no SiCl₄ ([ejemplo de patente](https://patents.google.com/patent/US20020187096A1/enExample)). Certeza: Deducido.
- **Propuesta (sin aplicarla):** cambiar los dos signos, revisar `R_SIEM` y añadir al bot una tabla de referencia de ΔH. · Esfuerzo: 1 a 2 h

### [V-02] En el modo educativo desaparece la historia de las sustancias oscuras, pero no las sustancias
- **Gravedad:** alta si el juego se ofrece a colegios (hoy los documentos lo plantean) · **Certeza:** Comprobado (receta y Laboratorio, probados a mano)
- **Dónde:** `src/kids.js:3–5` (alcance real del modo), `src/sombra.js:6, 34, 48`, `src/nave.js:113` (`KID = kids && c.s2`).
- **Cómo repetirlo:** activar el modo educativo y abrir la receta de `METN` (en la página: `DE.nave.recC('METN')`). Se abre con fórmula C10H15N, dibujo y botón SINTETIZAR.
- **Qué pasa:** `kids.js` dice que el modo cambia *solo textos de la temporada 2* y que las moléculas no cambian. La escena y la hoja «El Espejo» sí desaparecen. Las sustancias no: activé el modo educativo, armé en el Laboratorio la estructura de una de ellas y el juego la creó, la nombró **«Metanfetamina»**, mostró «¡NUEVO!» y dio un logro. Captura `capturas/V-modo-educativo-lab.jpg`. El listado del Recetario no muestra los 7 (morfina, cocaína, THC, metanfetamina, fosgeno, DDT, tetraetilo de plomo), pero la receta se abre por id.
- **Lo que dicen los documentos del proyecto y es falso:** «El modo educativo quita las drogas» (`docs/LO-QUE-DEBES-HACER-Y-SABER.md:42`) y «El modo educativo las quita» (`docs/estrategia/PLAN_DE_NEGOCIO.md:100`). No lo repitas ante un colegio ni ante una tienda.
- **Por qué importa:** el nombre "modo educativo" y la frase de la Biblia ("Con el modo educativo sirve en clase") hacen pensar a un docente que sacó lo delicado. Lo que sacó es el texto *que advierte* del daño, no la estructura. Es una decisión de diseño defendible, pero no está dicha a quien compra.
- **Qué NO es:** no hay ruta de síntesis, precursores ni cantidades. Es una estructura de enciclopedia armada con átomos. Por eso no lo marco crítico.
- **Propuesta (sin aplicarla):** o bien esconder los 7 en modo educativo (como ya se hace con los marcados S2), o bien decir en la ficha: "el modo educativo no oculta moléculas". Esfuerzo: pequeño.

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
- **Edad e invitación al daño:** la nave del juego es 13+. Leí las escenas de morfina, cocaína, metanfetamina: describen daño, no lo invitan. No encontré nada que se pueda leer como invitación a hacerse daño. No leí todo el texto de las lecciones, así que esto vale para lo leído.
- **No encontré nada que marcar como crítico.**

## Historia y ficción

- **Lo que leí:** la historia completa (`docs/historia/HISTORIA-COMPLETA.md`), la biblia y las escenas del Espejo. Es coherente, tiene tono propio y trata temas duros sin glorificarlos. El final es una muerte natural, nunca una elección, y cierra invitando a hablar con alguien. Opinión: lo mejor del proyecto en contenido.
- **Tono:** "¡Química, nena!" como frase de victoria y "¡Vale!"/"ordenador" mezclan español de España con un autor colombiano. Es tema de coherencia, no de ciencia: ver `06-idiomas.md`.
- **Una frase rara:** "Yo me llamo Doc y no terminé el doctorado hasta los cincuenta niveles" es confusa. Baja.

### [V-05] Cuatro detalles de coherencia en la historia
- **Gravedad:** baja · **Certeza:** Comprobado (el texto), Opinión (que molesta)
- **Qué pasa:** (1) la temporada 2 dice que los siete durmientes despiertan enfermos, y en otras partes despierta uno por temporada; (2) Ibarra es «Farmacéutico», pero su despedida se titula «El médico se despide»; (3) los personajes hablan de «niveles», lo que rompe la ficción; (4) «recordar cuesta energía» (demonio de Maxwell) es impreciso: el costo está en borrar la memoria (principio de Landauer).
- **Aparte, en la documentación:** `tools/historia.mjs:26` pasa textos a minúsculas y `HISTORIA-COMPLETA.md` muestra «el hf», «muta su adn». En el juego salen bien.
- **Propuesta (sin aplicarla):** repasar esas cuatro frases y el generador. · Esfuerzo: 1 h

## Lo que NO pude comprobar

- **Los datos de las preguntas** (1.000 retos, unos 86 de tipo pregunta): revisados por muestra, no todos.
- **Los textos `desc` de los 160 compuestos:** leí muchos, no todos, contra una fuente.
- **24 energías** sin dato en la librería (sobre todo biomoléculas): solo de memoria. Con el CRC Handbook, 1 hora.
- **Los otros 7 idiomas en ciencia:** solo estructura, ver `06-idiomas.md`.
