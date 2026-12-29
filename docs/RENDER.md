# Motor de luz de Doc Element

El dibujo de tinta sigue siendo la obra. `src/luz.js` lo ilumina por encima con WebGL2, sin librerías, sin imágenes de otros y sin internet. Si el equipo no puede, o si apagas **Ajustes → Pantalla → Luz de cine**, queda el dibujo de siempre.

## Lo que pediste y dónde está

| Recurso | Dónde se ve | Estado |
|---|---|---|
| Ruido procedural | Nubes, niebla, desgaste de pisos, vetas y polvo | ✅ Completado |
| Mapas de normales | Salen del propio trazo, de la silueta de cada mueble y del material del piso | ✅ Completado |
| Mapas de rugosidad | Cada cuarto tiene la suya: Criogenia brilla, el Jardín no | ✅ Completado |
| Oclusión ambiental | Rincones y alrededor de los muebles | ✅ Completado |
| Cielo panorámico de alto contraste | Espacio alrededor de la nave y en el vuelo. Se calcula por código; no es una foto HDRI | ✅ Completado |
| Sombras suaves y direccionales | Muebles y paredes, según la hora | ✅ Completado |
| Reflejos planares | Pisos pulidos: muebles, letreros y personajes | ✅ Completado |
| Dispersión subsuperficial | Plantas, tanques, cápsulas y átomos | ✅ Completado |
| Partículas | Polvo en la luz y chispas al crear | ✅ Completado |
| Luz volumétrica | Haces de las ventanas y lámpara del laboratorio | ✅ Completado |
| Ciclo de día y noche | Empieza en la hora de tu reloj; un día dura 12 minutos | ✅ Completado |
| Desenfoque de movimiento | Al caminar y en las estrellas del vuelo. Se apaga con «sin animaciones» | ✅ Completado |
| Etalonaje | Una paleta de color por temporada | ✅ Completado |
| Geometría procedural | Planeta, anillo, rocas y esferas de los átomos | ✅ Completado |
| Texturas PBR | Color, normal, rugosidad y altura, horneados por código al abrir la nave | ✅ Completado |
| Dispersión atmosférica | Halo azul y borde cálido del planeta | ✅ Completado |
| Nubes volumétricas | Nebulosas que se hacen sombra a sí mismas | ✅ Completado |
| Cáusticas | Criogenia, Destilería, Reactor, Cultivo y la mesa del laboratorio | ✅ Completado |
| Luz de borde fresco (Fresnel) | Orilla de muebles, planeta, naves y átomos | ✅ Completado |
| Niebla volumétrica | Baja y con cuerpo, distinta en cada cuarto | ✅ Completado |
| Resplandor emisivo | Pantallas, letreros, tubos y líquidos encendidos | ✅ Completado |
| Mapeo de tonos ACES | Paso final de todo | ✅ Completado |

En la sombra, además, aparece el rayado del cómic: la luz habla el mismo idioma que la tinta.

## Límites

- El juego es 2D visto desde arriba. La luz, la altura y los reflejos se calculan sobre el dibujo; no hay modelos 3D.
- Las páginas del cómic no llevan esta capa: son láminas planas por decisión de arte.
- Los temas claros (papel, herbario) no usan la lámpara detrás de la mesa, para que el texto se lea.
- **No se ha medido en un teléfono real ni con una tarjeta gráfica real.** Aquí solo hay procesador. Por eso el juego se mide a sí mismo y baja solo.

## Cómo decide la calidad

| Calidad | Qué hace |
|---|---|
| Ahorro | Sin luz de cine |
| Media | Luz con menos pasos |
| Alta | Todo |
| Auto | En PC empieza en alta; en pantallas táctiles, en media. Baja si un cuadro tarda más de 24 ms y se apaga si pasa de 45 ms |

Sin tarjeta gráfica de verdad (dibujo por procesador), Auto no la enciende.

## Para quien toque el código

- `DE.luz.nave()` compone la nave: cielo a media resolución, resplandor a un cuarto y mezcla final. `mapas()` hornea los mapas una vez: M (silueta, rugosidad, piel), H (altura, reflejo, niebla), L (lámparas por cuarto) y E (haces y agua).
- `DE.luz.vuelo()`, `ambiente()` y `esfera()`: el vuelo, el cuarto detrás de cada reto y los átomos. La última no usa WebGL.
- Un cuarto nuevo necesita su valor en `ROUGH`; si aplica, en `FOG`, `CAUS` y `WIN`. Un mueble que alumbra va en `LAMP`.
- Para probar sin tarjeta gráfica: `S.set.cal = 3`. Para fijar la hora: `DE.luz.fijar(.5)` es mediodía y `0` es medianoche.
