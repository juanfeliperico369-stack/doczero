# Simulación de ganancias

> Generada con `node tools/simulacion.mjs`: 20.000 escenarios por plan, 24 meses desde la salida en Google Play. **No es un pronóstico.** Los tres números son: caso malo (1 de cada 10 es peor) · caso del medio · caso bueno (1 de cada 10 es mejor). Todo en USD y ya sin comisiones de tienda ni devoluciones; faltan los impuestos del autor.

| Plan | Ingresos en 24 meses | Primer año | Segundo año | Gastos | Queda (ingresos − gastos) | Recupera lo gastado | Pasa de 5.000 |
|---|---|---|---|---|---|---|---|
| A · Solo Google Play | 210 · 520 · 1.260 | 120 · 280 · 700 | 93 · 230 · 560 | 2.150 | -2.820 · -1.540 · -500 | 3 % | 0 % |
| B · Play + Steam y PC | 450 · 1.210 · 4.370 | 270 · 740 · 2.950 | 180 · 460 · 1.440 | 3.170 | -3.350 · -1.800 · 1.330 | 16 % | 8 % |
| C · B + colegios | 1.300 · 2.450 · 5.680 | 500 · 1.080 · 3.300 | 730 · 1.350 · 2.540 | 3.180 | -2.380 · -650 · 2.600 | 34 % | 13 % |
| D · C + convocatorias | 1.350 · 2.610 · 9.020 | 510 · 1.110 · 4.650 | 750 · 1.390 · 3.030 | 3.960 | -3.130 · -1.220 · 5.050 | 29 % | 20 % |

![Ingresos por plan](ingresos.svg)

![Fuentes](fuentes.svg)

| Fuente (plan D, 24 meses) | Caso del medio | Promedio | Caso bueno |
|---|---|---|---|
| Anuncios en Play | 31 | 60 | 140 |
| Compras en Play | 210 | 330 | 770 |
| Steam | 370 | 1.310 | 2.800 |
| Otras tiendas de PC | 55 | 210 | 440 |
| Expansión en PC | 26 | 94 | 200 |
| Donaciones | 190 | 260 | 580 |
| Colegios | 1.050 | 1.150 | 1.960 |
| Convocatorias | 0 | 750 | 0 |

## Supuestos

| Supuesto | Mínimo · más probable · máximo | De dónde sale |
|---|---|---|
| Instalaciones al mes en Google Play | 30 · 250 · 2.500 | Supuesto propio: sin publicidad fuerte |
| Cuánto queda de esas instalaciones de un mes al siguiente | 0,93 · 0,97 · 1 | Supuesto propio |
| Niveles que termina cada jugador (un anuncio por nivel) | 1 · 4 · 20 | Supuesto propio; la retención mediana a 30 días es cerca de 0,7 % |
| USD por mil anuncios en América Latina | 1 · 2 · 4 | Playio y Playwire, 2026 |
| Parte de los anuncios que sí se muestra | 0,5 · 0,75 · 0,95 | Supuesto propio |
| Jugadores de Play que compran todo (5 USD) | 0,002 · 0,007 · 0,02 | Supuesto propio; un poco menos que a 3 USD |
| Jugadores de Play que compran un objeto (cerca de 0,99 USD) | 0,002 · 0,006 · 0,02 | Supuesto propio |
| Epic, GOG, Microsoft Store e itch.io, como parte de lo que venda Steam | 0,03 · 0,1 · 0,25 | Supuesto propio |
| Compradores de PC que también compran la expansión (3 USD) | 0,04 · 0,1 · 0,18 | Entre 6 y 15 % según desarrolladores que lo cuentan ellos mismos (Steam Page Analyzer) |
| Donaciones de la página, USD al mes | 1 · 8 · 60 | Supuesto propio |
| Colegios nuevos por trimestre, desde el mes 7 | 0 · 0,3 · 2 | Valor prudente de la auditoría; sin fuente. Exige visitas del autor |
| USD al año por colegio | 50 · 150 · 400 | Valor prudente de la auditoría |
| USD de una convocatoria ganada | 2.000 · 6.000 · 15.000 | Supuesto propio |
| Gasto al mes en publicidad | 0 · 40 · 150 | Lo decide el autor |
| Revisión de traducciones por personas, una vez | 150 · 600 · 2.000 | Valor prudente de la auditoría; pide dos cotizaciones |
| Constituir empresa (solo plan D: las convocatorias la exigen) | 200 · 600 · 1.500 | Sin fuente; confirmar en la Cámara de Comercio |
| Ventas brutas en Steam en 24 meses | Mediana 600; casi 2 de cada 3 escenarios quedan por debajo de 1.000 | Ajustado a los datos públicos de 2025 y 2026 |
| Probabilidad de ganar una convocatoria | 5 % al año | Crea Digital 2026 eligió 18 de 258 (7 %); exige empresa |
| Colegios que renuevan | 75 % | Supuesto propio |
| Gastos fijos | Play 25, Steam 100, dominio 15 al año, marca 505, teléfonos de prueba 150 | Tarifas públicas y estimación |
