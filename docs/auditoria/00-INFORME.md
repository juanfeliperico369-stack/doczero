# Informe de auditoría · Doc Element v4.4.0

Auditor: Claude (IA, externo, a pedido del autor). Fecha: 2026-12-26. Commit auditado: dfa30e3. Rama: `auditoria/2026-12-26`.
Detalle en los archivos `01` a `09` de esta carpeta. Estado de cada fase: `ESTADO.md`.

## Veredicto (5 líneas)

1. Doc Element es un prototipo **grande, bien hecho por dentro y sin probar con personas**.
2. La química es limpia: 118 elementos, 160 compuestos y 66 reacciones sin un error de átomos con herramientas externas.
3. Lo que falla está en la superficie: vertical roto en el primer minuto, botones pequeños, retos repetidos, "100 %" que miden máquinas.
4. Hoy no puede cobrar a nadie, y el plan de ganancias se apoya en supuestos sin fuente (sobre todo los colegios).
5. Mi recomendación: **reducir** (30 niveles pulidos, probados con 20 personas) y decidir después.

## Notas (0–10; escala: 3 no publicable, 5 mediocre, 7 bueno y competitivo, 9 de los mejores)

| Área | Nota | Una línea | Lo que más la baja | Qué la sube 2 puntos |
|---|---|---|---|---|
| Jugabilidad | 6* | Arranque excelente; repetición probable | J-01, J-02 | Variar batallas, preguntas con riesgo |
| Mecánicas | 7 | Armar moléculas con los dedos funciona | J-02 | Reto de pregunta sin descarte |
| Lógica y coherencia | 6 | Reglas claras; textos y documentos se contradicen | I-01, V-02 | Textos y docs al día |
| Ciencia | 8 | Datos limpios | V-01, V-03 | Revisar las 66 energías |
| Historia | 8* | Voz propia, ética clara | (no leí la historia completa) | Leerla entera |
| Arte | 7 | Identidad fuerte, hecha por código | P-01, P-02 | Arreglar vertical |
| Sonido | 5* | Solo medido; temas oscuros | No oído | Escucharlo en parlante de teléfono |
| Interfaz | 6 | Jerarquía clara | A-01 | Botones de 44 px |
| Accesibilidad | 5 | Hay 4 ajustes; falta daltonismo y lector | A-03 | Daltonismo, botones, texto alternativo |
| Rendimiento | 7* | Carga rápida; pantallas ligeras bien | R-01, R-03 | Idiomas bajo demanda; probar forja grande |
| Código | 6 | Seguro, denso | C-01, C-02 | Partir `ui.js` |
| Pruebas | 5 | Fuertes en química, ciegas en lo demás | C-10 | Pruebas de energías y textos |
| Seguridad | 8 | CSP, validación, sin secretos | C-03 | Aceptar que `full` se edita |
| Idiomas: es | 7 | Natural, con españolismos | I-05 | Elegir variante |
| Idiomas: en, pt, fr, de, ru, zh, ja | 6* c/u | Naturales en 14 textos leídos; sin revisión nativa | I-02 | Revisión nativa de lo visible |
| Documentación | 5 | Abundante, pero con datos viejos | GUIA_IA (300 KB, ADS) | Actualizarla o podarla |
| Originalidad | 8 | Química + novela gráfica + ética | — | — |
| Posibilidad comercial | 3 | Sin cobro activo; nicho pequeño | N-01, N-02 | Piloto en colegios con carta |

\* Provisional: no pude comprobarlo del todo (ver "Lo que no pude comprobar").
Mi propio chequeo: los números van de 3 a 8, no solo de 7 a 9. No estoy siendo amable en bloque.

## Las 5 mejores cosas (con prueba)

1. **Química sin errores de átomos:** 160 de 160 estructuras coinciden con RDKit; 66 de 66 reacciones balanceadas por mi propio script. → `05`.
2. **Identidad visual reconocible** y dibujada por código, sin imágenes externas. → `capturas/A-portada-pc.jpg`, `07`.
3. **Robustez:** 6 pruebas de estrés (guardado roto, editado, almacenamiento lleno o bloqueado, nombre con HTML) sin una caída ni error. → `03`.
4. **Primera acción divertida al toque 11; primer reto ganado al 30.** → `01`.
5. **Seguridad y privacidad por diseño:** sin red en ejecución, CSP con huellas, sin llaves en el repo. → `03`.

## Los 10 peores hallazgos (en orden)

1. **[J-05 / P-01 / P-02] La vista vertical se ve rota en el primer minuto** (globos aplastados, tarjetas apiladas sobre la victoria). Gravedad alta. → `01`, `02`.
2. **[I-02] "100 % traducido" mide un diccionario, no calidad;** sin revisión nativa en 7 idiomas. Alta. → `06`.
3. **[N-01] El juego no puede cobrar hoy** (`IAP:false`, `ADMOB` vacío). Alta. → `08`.
4. **[N-02] El mejor plan de la simulación se apoya en supuestos sin fuente,** sobre todo los colegios. Alta. → `08`.
5. **[V-02] El modo educativo no oculta las sustancias oscuras,** solo su historia. Media (alta si se vende a colegios). → `05`.
6. **[J-01 / J-02] Un cuarto de los retos es la misma batalla y las preguntas se ganan por descarte.** Media. → `02`.
7. **[C-10] Las pruebas no ven energías ni textos:** una energía de +999 kJ pasa "OK". Media. → `03`.
8. **[V-03] "126 elementos" en portada y ficha;** solo hay 118 reales. Media. → `05`.
9. **[A-01] Botones de 24 a 38 px** en Laboratorio y tabla periódica. Media. → `07`.
10. **[R-01] El 66 % de la descarga es el diccionario de 8 idiomas** que cada jugador baja entero. Media. → `04`.

Otros que conviene arreglar pronto: [V-01] signo de la energía del CO₂ en agua; [I-01] el aviso de ajustes dice que hay menos traducido de lo que hay; [C-03] `full` se puede editar a mano; [C-08] créditos de tipografías que no coinciden; [P-03] reloj que corre tras el tutorial.

## Lo que el proyecto decía y no era cierto (o no del todo)

- **"126 elementos":** 118 reales + Eternio + 7 inventados. Dentro del juego sí se rotulan "ficción"; fuera no.
- **"Ocho idiomas completos":** completos en cobertura de diccionario; sin revisión nativa (la Biblia lo admite), y el aviso de Ajustes dice otra cosa.
- **"En el modo educativo no aparece":** cierto para la escena del Espejo; las sustancias siguen.
- **"0 errores, 1000/1000":** el solucionador sigue la guía del juego. Prueba que no se rompe, no que sea bueno.
- **Documentos desactualizados:** `GUIA_IA.md` dice "≈300 KB" (son 2.203 KB) y "Anuncios APAGADOS" (`CFG.ADS` es `true`).
- **Plan D "90 % recupera lo gastado":** con valores más prudentes, 28 %.

## Qué hacer

**Antes de publicar:** arreglar vertical y botones (P-01, P-02, A-01); corregir V-01 y V-03; decir "traducido por IA" en Ajustes (I-01); decidir qué hace el modo educativo (V-02); poner el juego ante 20 personas.
**Primeros 90 días:** reducir a los niveles 1–30; piloto con 2 docentes; constituir una empresa solo si vas a postular; pagar revisión nativa de lo que ve todo jugador; cargar un solo idioma (R-01).
**Qué dejar de hacer:** agregar temporadas antes de probar las primeras; fiarse del "0 errores" como señal de calidad; contar ingresos de colegios sin cartas de intención.

## Datos para tu plan de negocio

- Costos fijos verificados: Steam 100 USD (recuperables al llegar a 1.000 USD de ingresos); Google Play 25 USD y 15 % de comisión en lo habitual. Enlaces en `08`.
- Convocatoria Crea Digital: 4 premios de 97 millones de pesos en videojuegos, solo empresas colombianas, 18 de 258 proyectos seleccionados (2026). Enlaces en `08`.
- Simulación con mis valores: plan D, caso del medio 2.540 USD en 24 meses, recupera lo gastado en el 28 % de los escenarios. Con valores del proyecto: 5.420 USD y 90 %.
- No uses números de ventas hasta tener datos de 20 personas reales.

## Destino recomendado

**Reducir.** Treinta niveles pulidos y probados con gente. Después, decidir entre colegios, Steam o portafolio. Razones y alternativas en `09`.

## Lo que no pude comprobar (y cómo lo harías en 15 minutos)

- **Si es divertido:** jugar los niveles 1, 10, 30, 60 y 100 durante 3 minutos cada uno.
- **La música:** escuchar 5 temas en el parlante de un teléfono.
- **Teléfono real, batería y fps en forja grande y temporadas 7–10.**
- **Calidad nativa** de los 7 idiomas (solo leí 14 textos por idioma).
- **Laboratorio en modo educativo** (si reconoce las sustancias).
- **Duelo en red con dos aparatos,** lector de pantalla, teclado, daltonismo.
- **Historia completa** (`HISTORIA-COMPLETA.md`) y el 43 % final de `es.txt`.
- **Energías (ΔH)** con una fuente abierta en línea.

## Una cosa incómoda que nadie te ha dicho

En este proyecto, **todas** las revisiones previas las hicieron IAs o herramientas, y ninguna persona ha jugado el juego y te lo ha dicho en la cara. Los números verdes dan una sensación de seguridad que no tiene respaldo humano. Lo más importante que no tiene el proyecto no es código: son veinte caras jugándolo.

## Preguntas para ti (máximo 7)

1. ¿Quieres cobrar por esto, o quieres que exista y se use?
2. ¿Vas a constituir una empresa en Colombia? De eso depende la mitad de las convocatorias.
3. ¿Hay algún colegio o docente que ya lo haya visto? Aunque sea informal.
4. ¿Para quién es de verdad: jóvenes de 13+, aula, o público general?
5. ¿Cuánto tiempo semanal puedes dedicarle en los próximos 90 días?
6. ¿Aceptas recortar a 30 niveles en la versión pública?
7. ¿Quién puede revisar japonés, ruso y chino, aunque sea por cariño?
