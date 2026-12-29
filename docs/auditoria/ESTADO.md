# Estado de la auditoría

- Fecha: 2026-12-26 · Commit auditado: dfa30e3 · Rama: auditoria/2026-12-26
- Herramienta: Claude Sonnet 5.6 en un espacio en la nube (Linux, 2 núcleos, sin GPU, sin audio audible, sin teléfono real)
- Playwright 1.63.0 (el navegador disponible no servía con la versión más nueva)
- No sigo la regla de `CLAUDE.md` de anotar en `docs/BITACORA.md`: el prompt de auditoría solo permite escribir aquí.

| Fase | Estado |
|---|---|
| 0 Preparación | ✅ Completado (build, seguridad, idiomas, bot: OK, 0 errores) |
| 1 Primera impresión | ✅ Completado (a mano hasta nivel 1 reto 6; no hasta nivel 3) |
| 2 Lectura | ✅ Completado con límites: historia, biblia, guía, relevo, legal y estrategia leídos; parte de `es.txt` sin leer |
| 6 Ciencia e historia | ✅ Completado con límites: 42 energías contrastadas, 24 de memoria; historia leída entera |
| 7 Idiomas | 🔄 Parcial: marcadores, cobertura en vivo y portadas; 84 textos leídos (no 150 por idioma); sin revisión nativa ni capturas de zh/fr/pt |
| 3 Jugabilidad | 🔄 Parcial: a mano solo nivel 1 retos 1–6; resto por datos y bot |
| 4 Código y errores | ✅ Completado con límites: 34 archivos medidos, no leídos línea por línea; 4 daños probados en copias |
| 5 Rendimiento | ✅ Completado con límites: sin teléfono real; fps en pantallas hasta nivel 95; sin batalla en marcha |
| 8 Arte y sonido | 🔄 Parcial: sonido solo medido, sin escuchar; sin lector de pantalla |
| 9 Negocio | ✅ Completado con límites: 8 competidores, tarifas, convocatorias y simulación repetida con mis valores en una copia fuera del repo; sin cifras de licencias a editoriales ni de menores |
| 10 Reflexión y destino | ✅ Completado (`09-reflexion-y-destino.md`, ~1.100 palabras) |
| 11 Informe | ✅ Completado (`00-INFORME.md`); las notas marcadas * son provisionales |

## Correcciones de la segunda pasada

- La vista vertical pasó de gravedad alta a media: es opcional y en horizontal se lee bien.
- La caída del plan D (90 → 28 %) no se debe solo a los colegios.
- Sí existe un informe CSV para docentes; antes escribí que no había.

## Qué se hizo con cada nota (versión 6.0.0, 29 de diciembre de 2026)

| Nota | Tema | Estado |
|---|---|---|
| V‑01 | Energías al revés | ✅ Corregidas; ahora 30 energías se comparan con tablas en cada prueba |
| V‑02 | Modo educativo y sustancias oscuras | ✅ No aparecen |
| V‑03 | «126 elementos» | ✅ 118 reales y 8 imaginarios |
| V‑04, I‑01 | Aviso falso sobre los idiomas | ✅ Corregido |
| V‑05 | Coherencia de la historia | ✅ Los durmientes y el demonio de Maxwell (el costo está en borrar la memoria) |
| P‑01, P‑02, P‑06, J‑05 | Vista vertical | ✅ Globo, tarjetas y títulos arreglados |
| P‑03, J‑06 | Reloj corriendo tras el tutorial | ✅ El reloj se detiene |
| P‑04, J‑04 | Primera batalla de un solo tiro | ✅ La vida subió de 40 a 75. Sigue pidiendo solo agua: es la lección |
| J‑01 | Batallas repetidas | ✅ Cuatro formas nuevas de pelear |
| J‑02 | Preguntas por descarte | ✅ El error quita la opción y se puede perder |
| J‑03 | Dificultad sin probar con personas | ⏳ Necesita jugadores |
| C‑01 | `ui.js` enorme | ✅ Partido en siete archivos en `src/ui/` |
| C‑02 | Un solo ámbito | Aceptado: permite el archivo único |
| C‑03 | Partida editable | Aceptado: sin servidor es normal |
| C‑08 | Créditos de letras | ✅ Corregidos |
| C‑09 | Pruebas dentro del juego | ✅ Fuera de tiendas y PC |
| C‑10, I‑03 | Pruebas ciegas a energías y textos | ✅ Tabla de energías y `tools/idiomas-vivo.mjs`, que falla si queda español en pantalla. Encontró unos 80 textos y se corrigieron |
| C‑11 | Números sin redondear | ✅ Corregido |
| R‑01, R‑02 | Peso y arranque | ✅ Cada quien baja solo su idioma |
| R‑03 | Medir en un teléfono barato | ⏳ Necesita un teléfono |
| R‑04 | Vuelo lento | 🔄 El fondo se dibuja ahora en la tarjeta gráfica; falta medirlo en un equipo real |
| A‑01 | Botones menores de 44 px | ✅ La zona que se toca llega a 44 px; la tabla periódica vertical sigue algo menor |
| A‑02 | Ficha de batalla densa | ✅ Un ícono y un párrafo; el resto en «Más datos» |
| A‑03 | Daltonismo | ✅ Ajuste propio |
| I‑02 | Revisión nativa | ⏳ Necesita personas |
| I‑04 | «Doc» en japonés | ✅ ドク; el logo queda siempre en letras latinas |
| I‑05 | Españolismos | ✅ Corregidos |
| N‑01, N‑02 | Cobros y supuestos de venta | ⏳ Necesitan tus cuentas y ventas reales |
| N‑03 | Documentos que no cuadraban | ✅ Corregidos |
