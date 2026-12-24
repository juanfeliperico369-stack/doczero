# Estrategia, futuro y plan de lanzamiento de Doc Element

**Investigación de mercado, simulación de escenarios y plan para darle reconocimiento y ganancias al juego** · diciembre de 2026

> Las cifras de mercado vienen de informes públicos, enlazados al final. Las proyecciones propias salen de una **simulación con supuestos explícitos**, no de una predicción. El modelo está en `tools/simulacion.mjs` y su tabla completa en [`simulacion.md`](simulacion.md).

---

## 0. Lo que manda desde la 4.0 (decisión del autor, 24‑dic‑2026)

**Modelo.** Gratis con todo ganable jugando; pagar solo adelanta o quita anuncios.

| Canal | Modelo | Ingreso |
|---|---|---|
| Google Play e iOS | Gratis, por etapas | Un anuncio por nivel (hasta 100 por jugador), objetos sueltos de 0,49 a 1,49 USD, versión completa 2,99 USD |
| Steam, Epic, Microsoft Store, Amazon | Pago único 2,99 USD | Venta; sin anuncios |
| Página oficial | Gratis, todo abierto, descargas de PC | Donación y anuncios; envía a las tiendas |

**Lanzamiento escalonado** (cada paso empieza cuando el anterior está estable):

| Paso | Qué | Listo cuando |
|---|---|---|
| 1 | Página oficial con la 4.0 | Publicada |
| 2 | Prueba con 5 niños, 2 docentes y teléfonos reales | 10 problemas con más abandono corregidos |
| 3 | Google Play: prueba cerrada y luego abierta, sin anuncios al principio | AAB firmado, cuestionario de edad y ficha de familias aprobados |
| 4 | Anuncios y compras en Play | Identificadores del autor en `CFG.ADMOB` y `CFG.IAP`; una compra de prueba correcta |
| 5 | Steam (página «Próximamente» al menos un mes antes, para juntar listas de deseos) e itch.io | Empaque `premium` probado en Windows y Linux |
| 6 | Microsoft Store y Epic | Requisitos de cada portal confirmados |
| 7 | iOS y Amazon | Mac o servicio de compilación y cuenta de Apple |
| 8 | Inglés | Textos traducidos; multiplica el público en Steam |

**Cuentas claras.** Con 1.000 jugadores en Play, supuestos y no pronóstico: 2 % compra la versión completa → 20 × 2,99 × 0,85 ≈ **51 USD**; anuncios infantiles a 1–3 USD por mil vistas y 15 niveles por jugador → 15.000 vistas ≈ **15 a 45 USD**. Los anuncios solos no sostienen el juego: la venta en Steam, los colegios y las convocatorias pesan más (§6).

**Comisiones y tarifas** (verificar en cada portal antes de pagar; pueden cambiar): Google Play 25 USD una vez y 15 % hasta el primer millón anual; Apple 99 USD al año y 15 % en el programa de pequeñas empresas; Steam 100 USD por juego y 30 %; Epic 12 %; Microsoft Store 12 % en juegos. Amazon: sin confirmar.

**Edad.** El Espejo y la temporada 2 mencionan drogas, alcohol y tabaco. Hay que declararlo en el cuestionario IARC: lo probable es 12+ o Teen, no «para todos». El modo infantil los oculta, pero la clasificación se hace sobre el juego completo. Si se quiere entrar a la sección de niños, hay que publicar una versión con el modo infantil fijo.

> Lo que sigue es la investigación anterior (3.4). Los datos de mercado siguen sirviendo; en modelo, precios y calendario manda este §0.

## 1. Resumen

- **El mercado crece rápido.**
  - El aprendizaje basado en juegos se estima en unos **USD 6.230 millones en 2025** y podría llegar a **USD 17.820 millones en 2030** (23,4 % anual, MarketsandMarkets). Otras firmas dan cifras mayores; la definición del mercado cambia entre informes.
  - En América Latina, el mismo informe calcula unos **USD 654 millones en 2025** (22 % anual).
- **Hay una necesidad clara.** En PISA 2022, solo alrededor del **49 % de los estudiantes colombianos** alcanzó el nivel básico (nivel 2) en ciencias, frente al 76 % del promedio de la OCDE.
- **Hay pocos juegos de química de verdad en español.** La competencia directa es pequeña (ChemCaper, Toca Lab: Elements, Little Alchemy 2) y casi toda está en inglés o es para preescolar.
- **Doc Element tiene ventajas difíciles de copiar:**
  - 500 problemas de química real con historia;
  - funciona **sin internet** en teléfonos modestos;
  - es gratis y en español;
  - es seguro para menores (sin datos personales ni anuncios).
- **La simulación recomienda** combinar un **núcleo gratis** con un **pase de apoyo sin anuncios** y **licencias para colegios** (edición Lab/Aula), y presentarse a **convocatorias y premios**. Es la única combinación que, en la mediana de los escenarios, recupera costos en menos de un año. Un juego gratis solo con donaciones casi nunca lo logra.
- **Plan de lanzamiento en tres fases:**
  - **Prueba real** (diciembre a enero): 5 niños, 2 docentes e informe CSV.
  - **Lanzamiento suave** (febrero, antes del calendario escolar): Google Play, web y docentes.
  - **Crecimiento** (marzo a diciembre de 2027): colegios piloto, contenido corto en redes, ferias de ciencia y la temporada 6.

---

## 2. Mercado

| Indicador | Dato | Fuente |
|---|---|---|
| Aprendizaje basado en juegos, mundo | USD 6.230 M (2025) → 17.820 M (2030), 23,4 % anual | MarketsandMarkets (julio de 2025) |
| Mismo mercado, otra metodología | USD 29.460 M (2025) → 80.220 M (2031), 18,1 % anual | Mordor Intelligence |
| Aprendizaje basado en juegos, América Latina | USD 654 M (2025) → 1.785 M (2030), 22,2 % anual | MarketsandMarkets, página regional |
| Juegos educativos, mundo | USD 5.320 M (2024) → 12.180 M (2032) | GII Research |
| Retención típica de juegos móviles (mediana, 2025) | D1 22 % · D7 4 % · D30 0,7 %; el 10 % mejor: D1 40 % · D7 12 % · D30 4 % | GameAnalytics |
| Colombia en PISA 2022 (ciencias) | Unos 410 puntos; alrededor del 49 % llega al nivel 2 o más (OCDE: 76 %) | OCDE / MinEducación |
| Referente de venta del sector | Kahoot! compró DragonBox, juegos de matemáticas, por unos USD 18 M (2019) | TechCrunch / EdSurge |
| Referente de modelo de negocio | Prodigy Math: núcleo gratis y membresía opcional que paga menos del 5 % de los usuarios | Prodigy / NBC News |

**Lectura:** el sector paga por aprendizaje que **funciona en clase y que los niños quieren jugar en casa**. Los modelos exitosos en educación infantil evitan los anuncios y cobran a padres (membresía) o a colegios (licencias).

## 3. Competencia y posicionamiento

| Producto | Qué es | Precio | Idioma y edad | Diferencia de Doc Element |
|---|---|---|---|---|
| **Little Alchemy 2** (Recloak) | Combinar elementos para descubrir objetos | Gratis + extras | Multilenguaje · todas las edades | Doc Element es química **real** (valencias, reacciones, núcleos), no combinaciones libres |
| **Toca Lab: Elements** (Toca Boca) | Laboratorio de juguete con los elementos | Pago, sin compras dentro | Preescolar y primaria | Doc Element llega hasta el bachillerato y tiene progresión y retos |
| **ChemCaper** | Juego de rol de química | Pago | Inglés · 10 a 14 años | Doc Element está en español, es gratis, funciona sin internet y tiene 5 temporadas |
| **PhET** (U. de Colorado) | Simulaciones | Gratis | Multilenguaje | Doc Element es un **juego** con historia, no un simulador |
| **Labster** | Laboratorios virtuales para universidad | Licencia institucional | Inglés · universidad | Doc Element es para colegio, pesa poco y no necesita internet |
| **Prodigy, Kahoot!** | Matemáticas y cuestionarios | Gratis + membresía o licencias | Inglés sobre todo | Modelo de negocio a imitar; otra materia |

**Posicionamiento propuesto:** *«El juego de química real en español que funciona sin internet: de la primera molécula a la química de las estrellas».*

## 4. Análisis FODA

| **Fortalezas** | **Debilidades** |
|---|---|
| 500 problemas validados automáticamente; química real | Sin pruebas con jugadores reales todavía |
| Funciona sin internet, en teléfonos modestos y en un solo archivo | Solo en español |
| Estética propia y fuerte (revista neón) | La dificultad no está medida con personas |
| Seguro para menores: sin datos ni anuncios | Sin presencia en tiendas ni comunidad |
| Dos ediciones; la Lab sirve para colegios | El APK no está probado en teléfonos reales |
| **Oportunidades** | **Amenazas** |
| Brecha en ciencias (PISA) y búsqueda de recursos digitales en clase | Juegos grandes con más marketing |
| Programa «Teacher Approved» y pestaña Niños de Google Play | Políticas de tiendas para apps infantiles (familias, anuncios) |
| Convocatorias públicas de ciencia y tecnología y premios de innovación educativa | La temporada 2 menciona drogas, lo que puede subir la clasificación de edad (§6.4) |
| Contenido corto en redes («experimentos» con Doc y ÉTER) | Que se copie el juego (mitigado con la licencia, el registro y la marca) |

## 5. Cómo podría ser el proyecto en el futuro: qué cambiar y mejorar

### 5.1 Cambios recomendados (por impacto)

1. **Medir antes de agrandar.** Hacer una prueba con 5 niños y 2 docentes usando el informe CSV de Ajustes. Ajustar los problemas donde más gente falla o abandona.
2. **Modo infantil (menores de 12).** Ocultar o suavizar las referencias a drogas de la temporada 2 para entrar en el programa de familias de Google Play con una clasificación baja. La versión completa queda para 13 años en adelante.
3. **Inglés (y portugués).** Multiplica el mercado y es requisito para premios y tiendas internacionales. Los textos ya están separados en los datos, así que la traducción es manejable.
4. **Edición Aula sobre la edición Lab:**
   - panel del profe con códigos de clase sin cuentas ni datos personales;
   - progreso exportable;
   - guías por nivel alineadas con los estándares de ciencias;
   - modo proyector.
5. **Temporada 6, Fase Dios (51–100),** en entregas más pequeñas de 5 niveles para mantener la novedad.
6. **Prueba en teléfonos reales y optimización:** Android Go, 2 GB de RAM y pantallas pequeñas.
7. **Accesibilidad completa:** modo para daltónicos (patrones además de colores) y navegación con teclado en todas las salas.
8. **Comunidad:** reto diario con tabla semanal, que viaja como código y no necesita servidor, y concursos de híbridos.

### 5.2 Visión a tres años

| Año | Estado deseado |
|---|---|
| 2027 | Doc Element en Google Play, en la web y en 10 a 30 colegios piloto; versión en inglés; temporada 6 en curso |
| 2028 | Edición Aula con licencias en Colombia y en otro país de América Latina; versión para iPhone en la App Store; 100 colegios |
| 2029 | Serie «Doc Element» con otras materias (física y biología) usando el mismo motor. Posibilidad de alianza o venta a una plataforma educativa, como DragonBox con Kahoot! |

## 6. Modelo de negocio

### 6.1 Estrategias comparadas en la simulación (24 meses, 10.000 escenarios cada una)

| Estrategia | Ingresos 24 m (USD) P10 · P50 · P90 | Jugadores activos al mes 24 (P50) | Probabilidad de recuperar costos | Equilibrio (mediana) |
|---|---|---|---|---|
| A · Gratis + donaciones | 471 · 1.100 · 2.700 | 2.500 | 11 % | No llega |
| B · Gratis + pase de apoyo (sin anuncios) | 1.600 · 3.500 · 7.300 | 2.600 | 58 % | Mes 18 |
| **C · B + licencias para colegios** | 5.000 · 8.100 · 13.000 | 5.000 | 98 % | Mes 12 |
| **D · C + convocatorias y premios** | **5.900 · 13.200 · 25.300** | 5.000 | **99 %** | **Mes 9** |

![Jugadores activos](activos.svg)
![Ingresos](ingresos.svg)

**Supuestos clave** (rangos en `simulacion.md`):

| Supuesto | Valor más probable (rango) |
|---|---|
| Instalaciones orgánicas en Google Play | 600 al mes (150–2.500) |
| Boca a boca | 18 % de los activos trae un jugador nuevo al mes |
| Retención al mes siguiente | 18 % |
| Compra del pase de apoyo | 2 % de las instalaciones nuevas, a USD 2,99 |
| Colegios nuevos | 2 por trimestre desde el mes 6, a USD 300 al año |
| Convocatorias o premios | 30 % de probabilidad al año |

Los costos incluyen la marca, la cuenta de Google Play y un marketing mínimo.

**Lectura:** las donaciones solas no sostienen el proyecto. Las **licencias para colegios** son el motor más estable, como en el sector educativo en general, y los **premios** aceleran el equilibrio. Ninguna estrategia requiere anuncios.

### 6.2 Precios sugeridos

| Producto | Precio | Qué incluye |
|---|---|---|
| Doc Element (Original) | **Gratis** | Todo el juego, sin anuncios |
| **Pase de apoyo** (pago único) | USD 2,99 (unos COP 12.000) | Cosméticos exclusivos (trajes, accesorios, colores del matraz), créditos de apoyo y acceso anticipado a las temporadas. **Nunca** ventajas para ganar |
| **Licencia Aula** (edición Lab/Aula) | Desde USD 120 al año por colegio público; USD 300 a 800 por colegio privado | Modo aula, panel del profe, guías docentes, soporte y talleres |
| Talleres y charlas | USD 50 a 200 por sesión | Ferias, colegios y bibliotecas |

### 6.3 Qué evitar

- **Anuncios en un juego para niños.** Exigen SDK certificados para familias, pagan poco y dañan la confianza de padres y docentes. Si algún día se usan, solo en la edición para mayores de 13 años y sin personalización.
- **Pagar para ganar o cajas de botín.** Problemas legales y de reputación en apps infantiles.
- **Bloquear el aprendizaje detrás de un pago.** Prodigy recibió una queja ante la FTC por presionar a pagar.

### 6.4 Clasificación de edad y políticas

- **Google Play:** el cuestionario IARC probablemente clasificará el juego como apto para 12 o 13 años por las «referencias a drogas» de la temporada 2. Para entrar en la sección para niños hace falta el modo infantil (§5.1, punto 2).
- **Programa para familias:**
  - Sin datos personales.
  - Si hubiera anuncios, solo con SDK certificados.
  - Edades declaradas con precisión.
  - Doc Element ya cumple los dos primeros.
- **Teacher Approved:** la revisión es editorial y se basa en el diseño, el valor educativo y la edad adecuada. No admite apps pensadas **principalmente** para clase, así que la edición Original (de casa) es la candidata.
- **Ley 1581 de 2012** (datos personales en Colombia): el juego no recoge datos, lo cual es un argumento de venta ante colegios y padres.

## 7. Plan de lanzamiento

### Fase 0 · Prueba real (diciembre de 2026 a enero de 2027)

| Paso | Detalle |
|---|---|
| 1 | Prueba con 5 niños (de 9 a 15 años) y 2 docentes, 20 minutos cada uno. Observar sin ayudar y exportar el **informe CSV** |
| 2 | Corregir los 10 problemas con más abandono; verificar el APK en 2 o 3 teléfonos Android reales |
| 3 | Registrar la **marca** en la SIC y los **derechos de autor** en la DNDA |
| 4 | Reservar redes y dominio: «docelement» o «doc-element» |

### Fase 1 · Lanzamiento suave (febrero de 2027, antes del calendario escolar)

| Paso | Detalle |
|---|---|
| 1 | **Google Play:** cuenta de USD 25; ficha en español con capturas de la nave y el laboratorio; video de 30 s; AAB firmado (ya generado) |
| 2 | **Web/PWA:** el enlace actual, la página «Para docentes» y la instalación en iPhone desde Safari |
| 3 | **WhatsApp de docentes:** mensaje con el enlace y la imagen para compartir, más una guía de clase de una página por temporada |
| 4 | **Meta de la fase:** 1.000 instalaciones, D1 ≥ 30 %, D7 ≥ 10 % y 50 reseñas |

### Fase 2 · Reconocimiento (marzo a junio de 2027)

| Paso | Detalle |
|---|---|
| 1 | **Contenido corto:** 3 videos a la semana en TikTok, Reels y Shorts: «Doc forja oro como una kilonova», «¿Por qué el oxígeno tiene 2 manos?», «La anemia falciforme es UNA letra» |
| 2 | **Colegios piloto (5 a 10):** gratis por un semestre a cambio de datos de uso y testimonios; después, licencia Aula |
| 3 | **Ferias y olimpiadas de ciencias, bibliotecas y museos:** talleres «Química para bebés» y «Forja una estrella» |
| 4 | **Prensa y comunidad:** medios de tecnología educativa en América Latina, comunidades de desarrolladores independientes e itch.io para la versión web |
| 5 | **Convocatorias:** ciencia, tecnología e innovación (MinCiencias, iNNpulsa y Ruta N, si aplican), fundaciones de educación y premios de innovación educativa. Usar la biblia y la simulación como anexo |

### Fase 3 · Crecimiento e ingresos (julio a diciembre de 2027)

| Paso | Detalle |
|---|---|
| 1 | **Pase de apoyo** (cosméticos) y **licencias Aula** con 10 a 30 colegios |
| 2 | **Versión en inglés** y postulación a Teacher Approved |
| 3 | **Temporada 6** por entregas; un evento estacional como «Semana de la tabla periódica» |
| 4 | **Meta del año:** 40.000 instalaciones acumuladas, 5.000 jugadores activos al mes, 20 colegios y equilibrio financiero (escenario D) |

### 7.1 Indicadores (KPI)

| Indicador | Meta del año 1 |
|---|---|
| D1 / D7 / D30 | ≥ 30 % / ≥ 10 % / ≥ 4 % (el 10 % mejor del mercado) |
| Problemas resueltos por jugador | ≥ 25 |
| Jugadores que terminan la temporada 1 | ≥ 15 % |
| Calificación en Google Play | ≥ 4,5 |
| Colegios con licencia | ≥ 20 |
| Ingresos | ≥ USD 8.000 en 24 meses (mediana del escenario C) |

### 7.2 Presupuesto mínimo del año 1

| Partida | USD |
|---|---|
| Cuenta de Google Play (única vez) | 25 |
| Marca en la SIC (2 clases) | Unos 505 (COP 2.020.000) |
| Dominio | 15 |
| Apple Developer (opcional, año 2) | 99 al año |
| Marketing (anuncios dirigidos a adultos y docentes, material impreso) | 0 a 3.000 (60 al mes en el escenario base) |
| Teléfonos de prueba usados (2) | 150 |
| **Total base** | **Unos 1.420** |

## 8. Riesgos y cómo mitigarlos

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Poca retención | Media | Prueba real en la fase 0, reto diario, tripulación y logros |
| Clasificación alta por los temas de drogas | Alta | Modo infantil y ficha honesta |
| Copias del juego | Media | Licencia, registro, marca y retiradas en las plataformas (`DERECHOS_DE_AUTOR.md`) |
| Pérdida de las llaves de firma | Baja, pero grave | Dos copias fuera de línea; Play App Signing de Google |
| Sobrecarga del autor | Alta | Entregas pequeñas, guía de relevo y bot automático |

## 9. Fuentes

- MarketsandMarkets, «Game-based Learning Market worth $17.82 billion by 2030» (GlobeNewswire, julio de 2025), y sus páginas regionales de América Latina y México.
- Mordor Intelligence, «Game-Based Learning Market Size and Share».
- Technavio, «Game-based Learning Market Industry Analysis».
- GII Research, «Educational Games Market».
- GameAnalytics, «Mobile Gaming Benchmarks 2025» (resúmenes en gamedevreports.substack.com e investgame.net).
- OCDE, «PISA 2022 Results, Country Notes: Colombia»; Ministerio de Educación Nacional, comunicado sobre PISA 2022.
- TechCrunch y EdSurge (8 de mayo de 2019): Kahoot! adquiere DragonBox por unos USD 18 M.
- Prodigy Education (prodigygame.com) y NBC News, sobre su modelo de membresía; queja de Fairplay ante la FTC (EdWeek, febrero de 2021).
- Google Play Console Help: Families Policies, Families Self-Certified Ads SDK Policy, Teacher Approved y tarifas de servicio; Apple Developer Program y Small Business Program.
- Screenwise, Toca Boca, Science Game Center y TouchArcade, sobre los juegos de química de la competencia.
