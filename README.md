# Doc Element

**Juego de química real con historia de novela gráfica, gratis y sin internet. Para mayores de 13 años.** Despiertas a años luz de casa en la nave alquimista **Ouroboros**. Camina por sus cuartos y aprende química construyendo de verdad:

- forjas elementos uniendo núcleos;
- armas moléculas átomo por átomo;
- balanceas reacciones;
- separas mezclas;
- lees genes, estudias microbios y miras la luz de las estrellas.

Lo que construyes es tu arma contra los problemas de la nave.

**One Zero por Infinite Tree.** · *Crea elementos. Resuelve el universo.*

| | Enlace |
|---|---|
| Jugar en línea o instalar | https://juanfeliperico369-stack.github.io/doczero/ |
| Android, Windows, Mac, Linux y HTML | https://juanfeliperico369-stack.github.io/doczero/descargas/ |

**Contenido:** 100 niveles, 1000 problemas, 160 compuestos, los 118 elementos, 17 cuartos y 7 tripulantes. Incluye **Biología y Gravedad**: 264 especies con receta y 30 problemas de física y matemáticas; y **El Bucle**: aprender a programar desarmando costumbres que se volvieron bucles. Diez temporadas: Núcleo, Fármacos, Genes, Organismos, Tesis, Génesis, Tabla, Isla, Contacto y Disolución. Además: diez idiomas, dibujo de novela gráfica con luz de cine, modo educativo, escuela para principiantes, reto diario, duelo por QR, personaje, mascotas y nave personalizables, y herramientas para docentes.

## Para desarrolladores

```bash
node tools/build.mjs [--canal web|tienda|premium|pc]   # web → index.html y dist/web/
node tools/seguridad.mjs                # auditoría de seguridad (también en la CI)
node tools/bot.mjs 6                    # pruebas: UI real en móvil y PC, 1000 problemas, partidas al azar, duelo LAN
node tools/verify-pages.mjs [url]       # verifica el sitio publicado: carga, offline, service worker, instalable
bash tools/apk.sh [tienda|web|premium] [debug|release]  # Android (release lee la llave de variables de entorno)
node tools/pc.mjs [pc|premium]          # Windows, Mac y Linux
```

## Documentación

| Documento | Para qué |
|---|---|
| [`docs/BIBLIA.md`](docs/BIBLIA.md) | La biblia del proyecto: visión, historia, personajes, mecánicas, arte y reglas |
| [`docs/RELEVO.md`](docs/RELEVO.md) | Reporte de relevo: estado, llaves, cómo publicar y pendientes |
| [`docs/ESTADO-ACTUAL.md`](docs/ESTADO-ACTUAL.md) · [`docs/PLAN-10-FASES.md`](docs/PLAN-10-FASES.md) | Qué hay hoy y qué sigue |
| [`docs/PROMPT-MAESTRO.md`](docs/PROMPT-MAESTRO.md) | Para que otra IA continúe |
| [`docs/GUIA_IA.md`](docs/GUIA_IA.md) | Guía técnica completa para continuar el desarrollo |
| [`docs/BITACORA.md`](docs/BITACORA.md) | Historial de versiones |
| [`docs/estrategia/`](docs/estrategia/PLAN_DE_NEGOCIO.md) | Plan de negocios, simulación, lanzamiento y mercado |
| [`docs/legal/`](docs/legal/DERECHOS_DE_AUTOR.md) | Derechos de autor, propiedad intelectual y patentes, evidencias |
| [`SECURITY.md`](SECURITY.md) | Seguridad, privacidad y cómo reportar vulnerabilidades |
| [`LICENSE`](LICENSE) · [`NOTICE.md`](NOTICE.md) | Licencia (todos los derechos reservados) y componentes de terceros |

© 2026 One Zero · Infinite Tree. Todos los derechos reservados. Este repositorio es público para jugar y conocer el proyecto; no es software libre (ver `LICENSE`).
