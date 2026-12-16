# Simulación de escenarios (10.000 corridas por estrategia, 24 meses)

> Generado por `node tools/simulacion.mjs`. No es una predicción: sirve para comparar estrategias con los mismos supuestos. Cambia los supuestos en el archivo y vuelve a correrlo.

| Estrategia | Ingresos 24 m (USD) P10 · P50 · P90 | Activos al mes 24 P10 · P50 · P90 | Instalaciones 24 m (P50) | Prob. de recuperar costos | Mes de equilibrio (mediana) |
|---|---|---|---|---|---|
| A · Gratis + donaciones | 471 · 1.1 k · 2.7 k | 1.2 k · 2.5 k · 5.2 k | 35.5 k | 11 % | no llega |
| B · Gratis + pase de apoyo (sin anuncios) | 1.6 k · 3.5 k · 7.3 k | 1.2 k · 2.6 k · 5.1 k | 35.8 k | 58 % | mes 18 |
| C · B + licencias para colegios (Edición Lab/Aula) | 5.0 k · 8.1 k · 13.0 k | 3.0 k · 5.0 k · 8.1 k | 42.9 k | 98 % | mes 12 |
| D · C + convocatorias y premios | 5.9 k · 13.2 k · 25.3 k | 3.0 k · 5.0 k · 7.9 k | 42.7 k | 99 % | mes 9 |

![Jugadores activos](activos.svg)

![Ingresos](ingresos.svg)

## Supuestos

| Supuesto | Valor (mín · más probable · máx) |
|---|---|
| webInicial | 300 · 1200 · 4000 |
| tiendaMes | 150 · 600 · 2500 |
| viral | 0.05 · 0.18 · 0.45 |
| retMes1 | 0.1 · 0.18 · 0.3 |
| retLarga | 0.55 · 0.68 · 0.8 |
| pDestacado | 0.15 |
| donacion | 0.002 · 0.005 · 0.012 |
| donProm | 2 · 3 · 6 |
| proConv | 0.008 · 0.02 · 0.045 |
| proPrecio | 1.99 · 2.99 · 4.99 |
| colegiosTrim | 0 · 2 · 7 |
| licencia | 120 · 300 · 800 |
| churnColegio | 0.2 |
| alumnosColegio | 60 · 180 · 500 |
| pBeca | 0.3 |
| beca | 3000 · 8000 · 20000 |
| costosFijosAno | 139 |
| marca | 505.25 |
| marketingMes | 0 · 60 · 250 |
