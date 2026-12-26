# 06 · Idiomas

Auditor: Claude (IA). Fecha: 2026-12-26. Versión 4.4.0, commit dfa30e3.
Etiquetas: **Comprobado / Deducido / Opinión / No pude comprobar**.

**Aviso de límites.** Soy una IA, no una persona nativa. Puedo leer bien alemán, francés, portugués y ruso, y razonablemente chino y japonés, pero no sustituyo a una revisión nativa. Y no cumplí la cuota del prompt (≥150 textos leídos por idioma): leí **14 textos al azar en cada uno de 6 idiomas (84 en total)**, más portada, ajustes y nombres. Esta fase queda **🔄 parcial**.

## Cómo funciona (y por qué importa)

El juego está escrito en español. Cada idioma es un diccionario `{texto español → texto traducido}` de 6.281 entradas (`src/idiomas/*.json`). En ejecución, `src/i18n.js` mira cada texto que sale en pantalla y lo cambia si está en el diccionario. **Deducido** al leer `i18n.js:36–66`. Consecuencias:

1. Si alguien escribe un texto nuevo en español y no lo agrega al diccionario, ese texto aparece **en español** dentro del juego en japonés. No da error. Nadie lo nota hasta que lo ve un jugador.
2. Hay una lista interna de lo que no se pudo traducir (`DE.i18n.miss`), pero solo el programador la mira.
3. Los textos armados por pedazos ("Te falta {} en los frascos") dependen de reglas para plurales y casos. Ruso, alemán y ruso son los que más sufren.

## Pruebas que hice (repetibles)

| Prueba | Cómo | Resultado |
|---|---|---|
| Llaves y marcadores | script mío, compara los `{}` y `%s` de cada texto con su original, 7 idiomas | **Comprobado.** 0 marcadores distintos, 0 textos vacíos en los 7 idiomas. |
| Cobertura en vivo, retos | cargué el juego con `?lang=xx`, pasé por el traductor real los **2.186 textos únicos de los 1.000 retos** | **Comprobado.** Sin traducir: ja 5, ru 5, zh 11, de 24, en 27, fr 28, pt 184. Casi todos son nombres propios (Ibarra, Vega, Lumen, Kilonova) o palabras iguales en ambos idiomas. En portugués suben a 184 porque muchas palabras científicas se escriben igual (Adenina, Alanina…); en esa lista no vi texto en español de verdad. |
| Cobertura en vivo, final de `es.txt` | las 1.284 líneas largas de la última parte (lecciones y retos avanzados), por el traductor real | **Comprobado.** 1 sin traducir en cada idioma: una cadena de dos fórmulas SMILES, que no se traduce. |
| Lectura de muestra | 14 textos al azar × 6 idiomas | Ver veredictos. |
| Desbordes por longitud | busqué etiquetas cortas que crecen más de 1,7× | 72 en alemán, 53 en francés, 35 en ruso (ej. "Halo" → "Heiligenschein", "Entra" → "Проникает внутрь"). **No los vi en pantalla**; son candidatos a revisar en un teléfono de 360 px. |
| Pantallas | portada vertical y horizontal en ru, de y ja a 360×740 y 740×360 | **Comprobado.** Se ven los alfabetos cirílico, latino y japonés sin cuadritos. La portada japonesa se lee bien. |

No capturé portada y pantallas de zh, fr y pt, ni la tienda, ni los 3 primeros temporadas completos en cada idioma. **No completado.**

## Lo más importante

### [I-01] El propio juego dice que está menos traducido de lo que está
- **Gravedad:** media · **Certeza:** Comprobado
- **Dónde:** `src/idiomas/es.txt:875`: "Español e inglés están completos. En los demás idiomas están traducidos la historia, los menús, las sustancias y los primeros niveles; las lecciones y los retos avanzados salen en inglés."
- **Cómo repetirlo:** mi prueba en vivo de arriba. Lecciones y retos avanzados salen traducidos en ja, ru, zh, de, fr, pt.
- **Qué pasa y qué debería pasar:** el aviso es de una época anterior. Hoy es falso hacia abajo: asusta a quien compra o descarga y no es verdad. Lo contrario habría sido más grave.
- **Por qué importa:** el texto aparece en Ajustes. Un docente de Japón lo lee y no lo compra.
- **Propuesta (sin aplicarla):** cambiarlo por la verdad: "Traducido por IA; puede tener errores". Esfuerzo: 5 minutos.

### [I-02] "100 % traducido" mide el diccionario, no la calidad
- **Gravedad:** alta · **Certeza:** Comprobado (la cifra) / Opinión (el riesgo)
- **Dónde:** `tools/idiomas.mjs` ("100.0 % 6281"), `docs/RELEVO.md`.
- **Qué pasa:** el 100 % cuenta que cada texto tiene una traducción. No dice si suena natural, si el plural es correcto o si el chiste funciona. Los propios documentos del proyecto admiten que fueron hechos por IA sin revisión nativa.
- **Por qué importa:** es el riesgo más barato de arreglar y el más caro si se ignora. En ruso, japonés y chino, un error de tono en un juego **educativo** que habla de adicciones o de la guerra no se perdona.
- **Propuesta:** pagar una revisión nativa solo de lo que ve cualquier jugador (menús, ajustes, tienda, primeras 3 temporadas, escenas del Espejo), no de las 6.281 líneas. Esfuerzo: una pequeña cantidad de dinero por idioma; los precios los cubro en `08-negocio.md` si pude comprobarlos.

### [I-03] El diseño del traductor es frágil
- **Gravedad:** media · **Certeza:** Deducido
- **Dónde:** `src/i18n.js` (66 líneas muy densas, de 400+ caracteres por línea).
- **Qué pasa:** un texto nuevo sin agregar sale en español sin error; las reglas de pegado de fragmentos (`t(A1)+' '+t(B1)`) pueden producir frases a medias; el código es difícil de mantener por alguien que no lo escribió.
- **Propuesta:** una prueba automática que cargue cada idioma y falle si queda texto en español en pantalla (la mía de arriba lo hace en 30 líneas). Esfuerzo: pequeño.

### [I-04] «Doc» está escrito como ドック (dock) en japonés
- **Gravedad:** baja · **Certeza:** Opinión (puedo equivocarme; un hablante lo confirma en un minuto)
- **Dónde:** portada japonesa, captura propia.
- **Qué pasa:** ドック significa "dock" (muelle). Para el apodo "Doc" (doctor) lo habitual es ドク.
- **Propuesta:** preguntar a una persona japonesa. Esfuerzo: mínimo.

### [I-05] Español de España mezclado con español de un autor colombiano
- **Gravedad:** baja · **Certeza:** Comprobado (ejemplos), Opinión (el efecto)
- **Dónde:** "ordenador", "¡Vale!", "¡Química, nena!" en `es.txt`.
- **Por qué importa:** si el público es colombiano o latinoamericano, "ordenador" suena ajeno. Si es mundial, hace falta elegir.

## Veredicto por idioma (lo que puedo decir, no más)

| Idioma | Lo que vi | Veredicto provisional |
|---|---|---|
| Español | Lo leí en un ~57 %. Natural, con voz propia. Un par de frases confusas ("no terminé el doctorado hasta los cincuenta niveles") y los españolismos. | **Se puede vender.** |
| Inglés | Cobertura 100 % en vivo. No leí muestra aparte. | **No pude comprobar** la calidad; el proyecto lo marca como completo. |
| Portugués | 14 textos leídos, naturales. Usa "você". | **Gratis avisando** hasta que alguien nativo lo mire. Parece bueno. |
| Francés | 14 textos, naturales, con el espaciado francés (" :"). | **Gratis avisando.** |
| Alemán | 14 textos, naturales y correctos; "Die Schattigen" para Umbríos es una decisión que un nativo debe confirmar. | **Gratis avisando.** |
| Ruso | 14 textos, correctos y naturales. Decide un género para quien habla ("Ты построила мне дом"): hay que confirmar a quién se refiere. | **Gratis avisando.** Es el que más pesa en el archivo (694 KB). |
| Chino | 14 textos, correctos. Mezcla comillas rectas y de las otras. | **Gratis avisando.** |
| Japonés | 14 textos, naturales. Mezcla estilo seco y estilo suave de la misma voz, a propósito. Ver I-04. | **Gratis avisando.** |

Ninguno me dio la impresión de "da mala imagen". Eso es una impresión mía sobre 14 textos, no una garantía.

## Lo que no pude comprobar (y cómo)

- **Calidad nativa** en los 7 idiomas. Quince minutos: pedir a una persona nativa que lea las 10 primeras pantallas.
- **Textos que desbordan** en un teléfono de 360 px (alemán, ruso). Quince minutos: abrir `?lang=de` en un teléfono y recorrer Ajustes, Tienda y Recetario.
- **Plurales y casos** en textos armados por pedazos ("{} átomos"). Revisé que los marcadores coincidan, no que la gramática salga bien.
- **Cantidad exigida**: leí 84 textos, no 150 por idioma.
