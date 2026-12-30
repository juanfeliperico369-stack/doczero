# 08 · Negocio

Auditor: Claude (IA). Fecha: 2026-12-26 (los datos externos se tomaron ese día; cada uno lleva su enlace).
Etiquetas: **Comprobado / Deducido / Opinión / No pude comprobar**.

**Aviso:** no soy contador ni abogado. Lo de impuestos y menores es para saber qué preguntar, no para decidir. Las cifras de ganancias son una **simulación**, no un pronóstico.

## Lo primero que hay que saber

**Hoy el juego no puede ganar dinero con nadie.** En el código compilado, `CFG.IAP` es `false` (no hay compras) y `CFG.ADMOB` está vacío (no hay anuncios reales). Lo que sale en pantalla cuando "hay anuncios" es publicidad **del propio equipo** (`eco.js:127`: "Publicidad · del propio equipo"). **Comprobado** en la salida del juego y en el código. La simulación del autor supone compras de 2,99 USD y anuncios pagados: ambas cosas hay que activarlas y conectarlas con las cuentas del autor (el comentario de `data.js:12` lo dice).

### [N-01] Hoy el juego no puede cobrar a nadie
- **Gravedad:** alta · **Certeza:** Comprobado (`data.js:12`, `CFG.ADMOB` vacío, `eco.js:121–127`)
- **Propuesta (sin aplicarla):** decidir primero **si** se quiere cobrar. Si sí: abrir las cuentas, activar compras y anuncios, y leer las políticas de menores. Esfuerzo: medio.

### [N-02] El mejor plan de la simulación se apoya en supuestos sin fuente, sobre todo los colegios
- **Gravedad:** alta · **Certeza:** Comprobado (simulación repetida cambiando un valor a la vez, tabla abajo)
- **Qué pasa:** sin ningún colegio, el plan D baja de "recupera el 90 %" a 42 %, y el plan C queda igual que el B (21 %). Pero la caída hasta 28 % con mis valores **no es solo por los colegios**: se suman varios cambios míos.
- **Propuesta:** no contar el ingreso de colegios hasta que dos hayan dicho que sí por escrito. Esfuerzo: ninguno ahora.

| Un solo cambio sobre los valores del proyecto | Plan C: recupera | Plan D: recupera |
|---|---|---|
| Ninguno (proyecto) | 86 % | 90 % |
| Menos colegios (0 · 0,3 · 2) | 56 % | 69 % |
| Licencia más barata (50 · 150 · 400) | 76 % | 83 % |
| Revisión de traducciones más cara (150 · 600 · 2.000) | 75 % | 82 % |
| Probabilidad de convocatoria 5 % | 86 % | 87 % |
| Costo de constituir empresa | 86 % | 80 % |
| Cero colegios | 21 % | 42 % |

Mis valores **tampoco tienen fuente** (salvo la probabilidad de convocatoria). El 28 % es un escenario prudente, no un dato. La tabla no incluye el impuesto como cambio aparte.

## Competidores y referentes (datos del 2026-12-26)

| Juego | Precio | Reseñas / valoración | Fecha / dato | Enlace |
|---|---|---|---|---|
| **Opus Magnum** (Zachtronics) | 19,99 USD de lista; mínimo histórico 6,80 USD (2021) | 97 % positivas, unas 4.700 en la ficha de Steam; 6.967 según steam250 | Salió 7-dic-2017 | [Steam](https://store.steampowered.com/app/558990) · [steam250](https://club.steam250.com/app/558990) |
| **Project Chemistry** (el más parecido: química, Steam) | 12,99 USD | "Muy positivas", **151 reseñas** | Salió jun-2020/2021 según la fuente | [Steam](https://store.steampowered.com/app/1270620) · [Deku Deals](https://dekudeals.com/items/project-chemistry) |
| **Toca Lab: Elements** | 4,99 USD (iOS) | 4,0 con 1.031 valoraciones | Salió dic-2013; última actualización oct-2023 | [AppFollow](https://apps.appfollow.io/ios/toca-lab-elements/748057890?country=us) |
| **Little Alchemy 2** | Gratis con anuncios y compras | 4,32★ con 94,5 mil valoraciones; 17,8 millones de instalaciones en Android | Salió ago-2017; Play actualizado ago-2024 | [AppGoblin](https://appgoblin.info/apps/com.recloak.littlealchemy2) · [App Store](https://apps.apple.com/us/app/-/id1214190989) |
| **Molecule Maker Lab** | no lo vi | "Positivas", 23 reseñas | — | [Steam](https://store.steampowered.com/app/1972830) |
| **Build Molecules for Vick** | no lo vi | "Positivas", 19 reseñas | — | [Steam](https://store.steampowered.com/app/1587350/) |
| **Molecule – a chemical challenge** | no lo vi | 7–8 reseñas | — | [Steam](https://store.steampowered.com/app/796840) |
| **Labster** (laboratorios virtuales para colegios) | Precio **por cotización**; el plan "Explorer" aparece desde 8,33 USD (la unidad no es clara) | — | — | [Labster](https://www.labster.com/prueba-labster-gratis) · [precios](https://www.labster.com/es/precios) |

**Lo que me dice esta tabla (Opinión):**
- Los juegos de química "puros" en Steam tienen **decenas a pocos cientos de reseñas**. El más cercano a Doc Element tiene 151. Un número de reseñas no es un número de ventas y no tengo una fuente seria para convertirlo; solo sé que es un nicho pequeño.
- Los dos que llegan a miles de reseñas o millones de instalaciones son un estudio muy conocido (Zachtronics) y un juego casual viral (Little Alchemy). Doc Element no es ninguno de los dos hoy.
- Lo educativo de verdad (Labster) **se vende a instituciones, por cotización**, no en tiendas.

## Costos de publicar (todos con fuente)

| Concepto | Valor | Fuente |
|---|---|---|
| Steam: cuota por juego | 100 USD, no reembolsable pero **se devuelve cuando el juego llega a 1.000 USD de ingresos**; espera de 30 días antes de publicar | [Steamworks](https://partner.steamgames.com/steamdirect) |
| Google Play: registro | 25 USD, una vez | [Google Play](https://support.google.com/googleplay/android-developer/answer/14659200) |
| Google Play: comisión | 15 % sobre los primeros 1 millón USD al año (régimen general); en EE. UU., Reino Unido y el EEE hay cambios desde el 30-jun-2026 | [Google Play](https://support.google.com/googleplay/android-developer/answer/10632485) y [aquí](https://support.google.com/googleplay/android-developer/answer/112622) |
| Apple: 99 USD al año | Dato de la propia simulación del proyecto (`COSTO.apple`). **No lo verifiqué.** | — |

## Convocatorias en Colombia (el dato que más cambia el plan)

**Crea Digital 2026** (MinTIC, MinCulturas y CoCrea): en la categoría de videojuegos hay **4 reconocimientos de 97 millones de pesos cada uno**. Se escogen 18 proyectos en total, y llegaron **258 postulaciones** (todas las categorías). Fuente: [preguntas frecuentes](https://mintic.gov.co/creadigital/871/articles-428444_recurso_1.pdf), [aviso del 7-may-2026](https://www.mintic.gov.co/portal/715/w3-article-437872.html), [resultados](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/439225:Crea-Digital-2026-selecciono-los-18-proyectos-que-impulsaran-la-industria-creativa-digital-colombiana).

- **Las personas naturales no pueden postularse.** Hace falta una **persona jurídica** (empresa) constituida en Colombia. **Comprobado** en las preguntas frecuentes.
- La convocatoria 2026 ya cerró (selección en abril–mayo de 2026). Habría que vigilar la de 2027. **No pude comprobar** que haya una.
- "Pique al Mercado" (otra línea) también exige empresa constituida y un video de presentación.
- **Probabilidad:** 18 de 258 es un 7 % para cualquier proyecto. La simulación del autor suponía un 15 % por intento. Yo uso 5 %.

## Supuestos: los del autor y los míos

Cada supuesto es mínimo · más probable · máximo. "Confianza" es qué tan firme es el dato.

| Supuesto | Valor del proyecto | Valor que propongo | Fuente | Confianza |
|---|---|---|---|---|
| Instalaciones por mes en Play | 30 · 250 · 2.500 | igual | Ninguna. Es "supuesto propio" | **Baja.** El número que más manda y el que menos se sabe |
| Niveles que termina cada jugador | 1 · 4 · 20 | igual | Ninguna | Baja |
| Pago por mil anuncios (América Latina) | 1 · 2 · 4 USD | igual | El proyecto cita "Playio y Playwire 2026". **No lo verifiqué.** | Media-baja |
| Compra de versión completa (2,99 USD) | 0,3 % · 1 % · 2,5 % | igual | Ninguna. Y la compra está **apagada** en el código hoy (`CFG.IAP=false`, `data.js:12`) | Baja |
| Colegios nuevos por trimestre | 0 · 0,8 · 4 | **0 · 0,3 · 2** | Ninguna. Exige visitas del autor | **Muy baja** |
| Licencia por colegio y año | 80 · 200 · 500 USD | **50 · 150 · 400** | Referencia: una plataforma de currículo por estudiante en G2 aparece a 13 USD por estudiante al año ([G2](https://www.g2.com/products/labster/pricing)); Labster vende por cotización | Baja |
| Convocatoria ganada | 2.000 · 6.000 · 15.000 USD | igual | 97 millones de pesos por proyecto de videojuegos (fuente arriba). La conversión a dólares no la calculé | Media |
| Probabilidad de ganarla | 15 % por intento | **5 %** | 18/258 = 7 % (arriba) | Media |
| Revisión de traducciones por personas | 0 · 150 · 700 USD | **150 · 600 · 2.000** | Ninguna: es mi supuesto. Hay 6.281 textos en 7 idiomas. **Pide dos cotizaciones.** | Baja |
| Empresa legal (necesaria para convocatorias) | 0 | **200 · 600 · 1.500** | Ninguna: no pude comprobar costos de constituir una SAS | Muy baja |
| Impuesto de renta sobre lo que quede | no incluido | **0 · 5 % · 19 %** | Ver impuestos abajo | Baja |
| Ventas brutas en Steam (mediana 600 USD) | 600, dispersión alta | igual | Ninguna. Es el segundo número que manda | Baja |
| Donaciones | 1 · 8 · 60 USD/mes | igual | Ninguna | Baja |

Repetí la simulación del autor con mis valores en una copia **fuera del repositorio** (`tools/simulacion.mjs` modificado; 20.000 escenarios por plan; USD; caso malo · medio · bueno):

| Plan | Ingresos 24 meses (proyecto) | Ingresos 24 meses (míos) | Queda tras gastos e impuestos (míos) | ¿Recupera lo gastado? (proyecto → mío) |
|---|---|---|---|---|
| A · Solo Google Play | 190 · 480 · 1.140 | 190 · 470 · 1.140 | −2.830 · −1.570 · −580 | 2 % → 3 % |
| B · Play + Steam y PC | 420 · 1.110 · 4.050 | 420 · 1.110 · 4.040 | −3.450 · −1.900 · 880 | 21 % → 15 % |
| C · B + colegios | 2.550 · 4.380 · 7.920 | 1.270 · 2.360 · 5.290 | −2.430 · −750 · 2.060 | 86 % → 32 % |
| D · C + convocatorias | 2.780 · 5.420 · 14.920 | 1.310 · 2.540 · 9.020 | −3.180 · −1.280 · 4.600 | 90 % → 28 % |

**Lo que dice esto:** el 90 % de "recupera lo gastado" del plan D depende sobre todo de **cuántos colegios compren**, un número sin fuente, y después del precio de la licencia y del costo de revisar traducciones (ver N-02). Con mis valores el caso del medio **no recupera lo gastado** en ninguno de los cuatro planes. Con estos números, el juego es un proyecto de portafolio con un 15–30 % de recuperar los gastos directos, no un negocio.

Esto **no incluye** el tiempo del autor (valorado en 0), ni la publicidad que sí cuesta (40 USD/mes en la simulación), ni que la compra y el anuncio real aún no existen.

## Cada camino, uno por uno

| Camino | Qué exige | Qué me dicen los datos | Mi juicio |
|---|---|---|---|
| **Gratis con anuncios** | Conectar AdMob y revisar política de menores. Hoy no hay cuenta (`ADMOB ""`) | Pago por mil anuncios sin verificar; se necesitan muchísimos jugadores | Ingreso ≈ 31 USD en el caso del medio en 24 meses (simulación). **No es un camino.** |
| **Steam** | 100 USD (recuperables a los 1.000) y 30 días de espera | Juegos de química: 7–151 reseñas | Poco dinero, pero es la mejor **vitrina** y el público adulto que sí paga |
| **Google Play** | 25 USD; 15 % | Alcance grande (Little Alchemy: 17,8 millones) pero de otro tipo de juego | Hay que activar la compra primero (`IAP:false`) |
| **Colegios** | Visitas, demostraciones, versión para aula, factura | Labster vende por cotización a instituciones | **Único camino con ingresos repetidos.** Y es trabajo comercial, no de programar |
| **Convocatorias** | **Empresa constituida.** Proyecto con video y plan | 4 premios de 97 millones de pesos en videojuegos; 7 % de éxito global | El mejor dinero por hora de trabajo si se constituye empresa. La de 2026 ya cerró |
| **Licencia a editorial** | Contactar editoriales de contenido educativo | **No pude comprobar** precios ni interés | Sin datos. Es una pregunta para hacer en una llamada |
| **Donaciones** | Una página con botón | 1–60 USD al mes (supuesto) | Simbólico. Sirve para medir cariño, no para vivir |
| **Portafolio** | Nada más | — | **Mejor valor del proyecto hoy** (Opinión): demuestra capacidad de diseñar, dirigir IAs y terminar algo grande |
| **Liberación abierta** | Cambiar `LICENSE` (hoy es propietaria) | — | No suma ingresos; sí reputación. No lo recomiendo a ciegas: el código se deja de poder vender |

## Costos olvidados y riesgos

- **Impuestos (Colombia). No soy contador.** Un residente fiscal colombiano declara **renta mundial**: los pagos de Steam o Google desde el exterior cuentan ([Portafolio](https://www.portafolio.co/economia/impuestos/como-deben-declarar-renta-los-independientes-creadores-de-contenido-youtubers-y-freelancers-499819)). Una persona natural no responsable de IVA **no declara** si sus ingresos son menores a 1.400 UVT y su patrimonio bruto menor a 4.500 UVT, y cumple los topes de consumos y compras ([resumen del Art. 592](https://estatuto.co/doctrina/oficio-341-2018)). Eso hay que confirmarlo con un contador con el valor de la UVT de 2026. Para recibir pagos del exterior conviene el **RUT** ([DIAN](https://micrositios.dian.gov.co/renta-personas-naturales-ag-2025/preparese-para-la-declaracion/)). Las plataformas extranjeras que venden servicios digitales en Colombia tienen sus propias reglas de IVA y renta ([DIAN, concepto 525](https://incp.org.co/agendatributariaincp/wp-content/uploads/2024/08/Concepto-No.-525-del-8-de-julio-de-2024-–-DIAN.pdf)): eso lo maneja la plataforma, no el autor.
- **Menores.** El juego es 13+ por decisión del autor y tiene escenas sobre drogas y guerra. En Play y en las tiendas el rango de edad y las políticas de anuncios para menores tienen condiciones. **No pude comprobarlas aquí**; hay que leerlas antes de publicar. El modo educativo no oculta las sustancias (V-02).
- **Revisión de traducciones** (arriba): sin ella, "traducido por IA" debe decirse a quien compra.
- **Créditos y licencias de fuentes** mal escritos (C-08).
- **Marca y nombre:** la simulación reserva 505 USD "marca", sin detalle. **No lo verifiqué.**
- **Dependencia de IAs:** el proyecto lo construyen varias IA; los términos de uso de cada una pueden afectar la titularidad. **No pude comprobarlo**; pregunta a un abogado antes de vender licencias a instituciones.

## Lo que el autor no sabe todavía (Opinión)

1. Cuántos jugadores reales va a tener. Hasta que 20 personas lo jueguen, todo número es de imaginación.
2. Que **vender a colegios es otro trabajo** y lo más rentable de la simulación.
3. Que las convocatorias exigen empresa, y que esa decisión (constituir una SAS) debe tomarse **antes** de querer el dinero.

## Añadidos de la segunda pasada

### [N-03] Tus documentos de negocio y legales tienen datos que no cuadran
- **Gravedad:** media · **Certeza:** Comprobado (el texto)
- **Qué pasa:**
  1. `docs/legal/DERECHOS_DE_AUTOR.md:20` dice que se registra la versión 4.1.0; la línea 83, la 3.4.0. El juego va en 4.4.0.
  2. El documento de propiedad intelectual aconseja dejar fuera del repositorio público la temporada 6, las llaves y los planes de precios. La temporada 6 y los planes de precios están publicados. Las llaves no.
  3. Dos documentos dicen que el modo educativo quita las drogas. No es así (V-02).
- **Por qué importa:** son los papeles que usarías para registrar la obra y para vender a un colegio.
- **Propuesta (sin aplicarla):** corregir las tres cosas antes de registrar u ofrecer el juego. Decidir si el repositorio pasa a privado. · Esfuerzo: 1 a 2 h

### Dos cosas que me faltaban
- **Google Play, cuentas personales nuevas:** antes de publicar hay que hacer una prueba cerrada con al menos 12 personas inscritas 14 días seguidos ([Google](https://support.google.com/googleplay/android-developer/answer/14151465)). Tu plan de lanzamiento ya lo recoge; yo lo había omitido. Sirve además como tu primera prueba con personas.
- **Competidores gratuitos:** PhET (simulaciones) y ChemCaper aparecen en tu investigación de mercado y yo no los incluí. PhET es gratis y conocido por docentes. No verifiqué hoy sus condiciones.
- **A tu favor:** `LO-QUE-DEBES-HACER-Y-SABER.md` ya dice con claridad que hoy el juego no cobra ni muestra anuncios reales.

