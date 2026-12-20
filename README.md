# Doc Element

**Juego educativo arcade de química real, gratis y sin internet.** Despiertas de la criogenia en la nave alquimista **Ouroboros** y aprendes química construyendo de verdad:

- forjas elementos uniendo núcleos;
- armas moléculas átomo por átomo;
- balanceas reacciones;
- separas mezclas;
- lees genes, estudias microbios y miras la luz de las estrellas.

Lo que construyes es tu arma contra los problemas de la nave.

**One Zero por Infinite Tree.** · *Crea elementos. Resuelve el universo.*

| | Original (la del autor) | Lab (mejoras propuestas) |
|---|---|---|
| Jugar en línea o instalar | https://juanfeliperico369-stack.github.io/doczero/ | https://juanfeliperico369-stack.github.io/doczero/lab/ |
| Android, HTML y web (descargas) | https://juanfeliperico369-stack.github.io/doczero/descargas/ | (misma página) |
| HTML autónomo | `index.html` | `DocElement-Lab-v3.4.0.html` (descargas) |
| Identificador | `com.infinitetree.docelement` | `com.infinitetree.docelement.lab` |

**Contenido:**

| Temporada | Niveles |
|---|---|
| Núcleo | 1–10 |
| Fármacos | 11–20 |
| Genes | 21–30 |
| Organismos | 31–40 |
| Tesis | 41–50 |
| Génesis | 51–60 |

En total son 600 problemas, 153 compuestos, 66 reacciones, 13 salas y 8 personajes. Además: modo infantil, escuela para principiantes, reto diario, duelo LAN por QR, personaje personalizable, logros, tripulación y voz.

## Para desarrolladores

```bash
node tools/build.mjs                    # edición Original → index.html y dist/web/
node tools/build.mjs --edition lab      # edición Lab → dist/DocElementLab.html y dist/web-lab/
node tools/seguridad.mjs                # auditoría de seguridad (también en la CI)
node tools/bot.mjs 100 [--edition lab]  # pruebas: UI real en móvil y PC, 600 problemas, partidas al azar, duelo LAN
node tools/verify-pages.mjs [url]       # verifica el sitio publicado: carga, offline, service worker, instalable
bash tools/apk.sh [original|lab] [debug|release]   # Android (release lee la llave de variables de entorno)
```

## Documentación

| Documento | Para qué |
|---|---|
| [`docs/BIBLIA.md`](docs/BIBLIA.md) | La biblia del proyecto: visión, historia, personajes, mecánicas, arte y reglas |
| [`docs/RELEVO.md`](docs/RELEVO.md) | Reporte de relevo: estado, llaves, cómo publicar y pendientes |
| [`docs/GUIA_IA.md`](docs/GUIA_IA.md) | Guía técnica completa para continuar el desarrollo |
| [`docs/BITACORA.md`](docs/BITACORA.md) | Historial de versiones |
| [`docs/estrategia/`](docs/estrategia/ESTRATEGIA_Y_LANZAMIENTO.md) | Mercado, simulación de escenarios y plan de lanzamiento |
| [`docs/legal/`](docs/legal/DERECHOS_DE_AUTOR.md) | Derechos de autor, propiedad intelectual y patentes, evidencias |
| [`SECURITY.md`](SECURITY.md) | Seguridad, privacidad y cómo reportar vulnerabilidades |
| [`LICENSE`](LICENSE) · [`NOTICE.md`](NOTICE.md) | Licencia (todos los derechos reservados) y componentes de terceros |

© 2026 One Zero · Infinite Tree. Todos los derechos reservados. Este repositorio es público para jugar y conocer el proyecto; no es software libre (ver `LICENSE`).
