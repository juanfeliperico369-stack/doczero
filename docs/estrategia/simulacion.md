# Simulación de ganancias

> Generada con `node tools/simulacion.mjs`: 20.000 escenarios por plan, 24 meses desde la salida en Google Play. **No es un pronóstico.** Los tres números son: caso malo (1 de cada 10 es peor) · caso del medio · caso bueno (1 de cada 10 es mejor). Todo en USD y ya sin comisiones de tienda ni devoluciones; faltan los impuestos del autor.

| Plan | Ingresos en 24 meses | Primer año | Segundo año | Gastos | Queda (ingresos − gastos) | Recupera lo gastado | Pasa de 5.000 |
|---|---|---|---|---|---|---|---|
| A · Solo Google Play | 190 · 480 · 1.140 | 110 · 260 · 630 | 87 · 210 · 510 | 2.150 | -2.860 · -1.590 · -590 | 2 % | 0 % |
| B · Play + Steam y PC | 420 · 1.110 · 4.050 | 250 · 680 · 2.710 | 170 · 430 · 1.340 | 2.510 | -2.730 · -1.280 · 1.580 | 21 % | 7 % |
| C · B + colegios | 2.550 · 4.380 · 7.920 | 800 · 1.590 · 3.660 | 1.600 · 2.740 · 4.590 | 2.510 | -310 · 1.840 · 5.450 | 86 % | 38 % |
| D · C + convocatorias | 2.780 · 5.420 · 14.920 | 860 · 1.800 · 9.090 | 1.680 · 2.990 · 9.320 | 2.520 | 12 · 2.940 · 12.390 | 90 % | 55 % |

![Ingresos por plan](ingresos.svg)

![Fuentes](fuentes.svg)

| Fuente (plan D, 24 meses) | Caso del medio | Promedio | Caso bueno |
|---|---|---|---|
| Anuncios en Play | 32 | 60 | 140 |
| Compras en Play | 170 | 270 | 620 |
| Steam | 370 | 1.340 | 2.910 |
| Epic, Microsoft e itch.io | 56 | 210 | 450 |
| Donaciones | 190 | 270 | 580 |
| Colegios | 2.920 | 3.140 | 5.000 |
| Convocatorias | 0 | 2.290 | 8.990 |

## Supuestos

| Supuesto | Mínimo · más probable · máximo | De dónde sale |
|---|---|---|
| Instalaciones al mes en Google Play | 30 · 250 · 2.500 | Supuesto propio: sin publicidad fuerte |
| Cuánto queda de esas instalaciones de un mes al siguiente | 0,93 · 0,97 · 1 | Supuesto propio |
| Niveles que termina cada jugador (un anuncio por nivel) | 1 · 4 · 20 | Supuesto propio; la retención mediana a 30 días es cerca de 0,7 % |
| USD por mil anuncios en América Latina | 1 · 2 · 4 | Playio y Playwire, 2026 |
| Parte de los anuncios que sí se muestra | 0,5 · 0,75 · 0,95 | Supuesto propio |
| Jugadores de Play que compran la versión completa (2,99 USD) | 0,003 · 0,01 · 0,025 | Supuesto propio |
| Jugadores de Play que compran un objeto (cerca de 0,99 USD) | 0,002 · 0,006 · 0,02 | Supuesto propio |
| Epic, Microsoft Store e itch.io, como parte de lo que venda Steam | 0,03 · 0,1 · 0,25 | Supuesto propio |
| Donaciones de la página, USD al mes | 1 · 8 · 60 | Supuesto propio |
| Colegios nuevos por trimestre, desde el mes 7 | 0 · 0,8 · 4 | Supuesto propio: exige visitas del autor |
| USD al año por colegio | 80 · 200 · 500 | Supuesto propio |
| USD de una convocatoria ganada | 2.000 · 6.000 · 15.000 | Supuesto propio |
| Gasto al mes en publicidad | 0 · 40 · 150 | Lo decide el autor |
| Revisión de traducciones por personas, una vez | 0 · 150 · 700 | Supuesto propio |
| Ventas brutas en Steam en 24 meses | Mediana 600; casi 2 de cada 3 escenarios quedan por debajo de 1.000 | Ajustado a los datos públicos de 2025 y 2026 |
| Probabilidad de ganar una convocatoria | 15 % al año | Supuesto propio |
| Colegios que renuevan | 75 % | Supuesto propio |
| Gastos fijos | Play 25, Steam 100, dominio 15 al año, marca 505, teléfonos de prueba 150 | Tarifas públicas y estimación |
