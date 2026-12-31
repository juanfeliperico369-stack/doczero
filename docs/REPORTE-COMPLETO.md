# Reporte completo de Doc Element · versión 7.2.0

**30 de diciembre de 2026 · One Zero por Infinite Tree.** Estados: ✅ Completado · 🔄 En proceso · ⏳ No completado.

## 1. Qué es
Un juego de ciencia con historia de novela gráfica: química (historia principal), biología (El Jardín), matemáticas y física (La Caída) y programación (El Bucle). Se juega en un solo archivo HTML, sin internet, en navegador, Android y PC. Para mayores de 13 años, con modo educativo para clase o familia. Español de Colombia y nueve idiomas más.

## 2. Contenido

| Parte | Qué trae | Estado |
|---|---|---|
| Historia principal | 10 temporadas, 100 niveles, 1000 problemas, tres epílogos, 160 compuestos | ✅ |
| Nave Ouroboros | 17 cuartos que se caminan, 7 tripulantes, invasiones, minimapa | ✅ |
| Mecánicas de química | Laboratorio (enlaces reales), forja de elementos, reactor, destilería, batallas de cartas, genética, cultivo, observatorio, tabla y recetario | ✅ |
| El Espejo | Sustancias oscuras solo como estructura y reflexión, sin recetas | ✅ |
| El Jardín | 264 especies con receta, 6 minijuegos, 12 capítulos, 120 retos, modo sin fin | ✅ |
| La Caída | 36 problemas con simulación, 12 capítulos, 120 retos, Patio de órbitas | ✅ |
| El Bucle | 34 clases de reto de programación sobre adicciones, 12 capítulos, Taller de redes | ✅ Falta lectura de un profesional de salud mental |
| **La Órbita (nuevo, 7.2)** | Juego de barra de tareas y de notificaciones (§3) | ✅ Falta probar en Windows, Mac y teléfono |
| **Controles (nuevo, 7.2)** | Cuatro gestos, hoja según la zona, mando en menús (`CONTROLES.md`) | ✅ Falta probar con mandos reales |
| Música | 21 temas creados por código | ✅ |
| Arte | Dibujo de tinta y motor de luz propio | ✅ |
| Idiomas | 10 completos, 8317 textos cada uno | ✅ Sin revisión nativa |
| Accesibilidad | Botones de 44 px, sin límite de tiempo, letra grande, alto contraste, sin animaciones, lector de pantalla, zurdos | 🔄 Falta prueba con personas |

## 3. Lo nuevo de la 7.2: La Órbita
Inspirada en cómo se juegan de verdad Task Bar Hero, Rusty's Retirement, Ropuka's Idle Island y Lifeline ([investigación](estrategia/INVESTIGACION-JUGABILIDAD.md)). Nada copiado.

- **Cómo se juega:** los átomos pasan hacia la sonda. Los atrapas tocándolos o con Espacio cuando cruzan la red amarilla. Si la carga forma una molécula real (H₂O, CO₂, NaCl, NH₃… 25 en total), cobras. El **pedido** paga el triple y, al completarlo tres veces, da un premio. Una mezcla que no forma nada se vacía. Las estrellas rojas son radicales libres: si las tocas, pierdes la carga. Los cometas dorados son bonos.
- **Profundidad:** cadena de aciertos que multiplica el premio y **dron de la tripulación** que atrapa lo que sirve, más seguido cuantos más tripulantes hayas despertado en la historia. El **modo concentración 🐢** baja la velocidad a la mitad y pone a trabajar más al dron, para cuando estás ocupado.
- **Dónde vive:**
  - **PC (programa):** ventana delgada, siempre encima, a la derecha de la barra de tareas. Se mueve arrastrando la sonda. Al cerrarla, la ventana principal vuelve con la partida al día.
  - **Navegador de escritorio:** ventana flotante siempre visible (Picture-in-Picture de documentos, en Chrome y Edge). Si no existe, una franja abajo.
  - **Celular:** franja abajo. En la **app de Android**, si activas «Expediciones por notificación», la sonda escribe desde la barra de notificaciones como máximo tres veces mientras no juegas (a los 20 min, 1 h 30 y 4 h). Cada aviso trae dos botones: cometa de hielo, nube de hidrógeno, restos de una sonda o tormenta solar. Si no contestas, no hay castigo.
- **Equilibrio:** da monedas, energía y experiencia en poca cantidad. No abre niveles ni elementos. Mientras no estás, la sonda junta poco: máximo 8 horas, 40 🪙 y 30 ⚡.
- **Abrir:** Menú › 🛰 La Órbita, Ajustes › Juego, o F2.

## 4. Plataformas y entregas

| Entrega | Estado |
|---|---|
| Web (`https://juanfeliperico369-stack.github.io/doczero/`) | ✅ Código 7.2 en `main`; la página se actualiza al publicar en `gh-pages` |
| HTML único sin internet (`index.html`) | ✅ 7.2.0 |
| APK de Android (firma de prueba) | ✅ Compilado; **sin probar en un teléfono físico** |
| Programas de PC (Windows, Mac, Linux) | 🔄 Se empaquetan con `tools/pc.mjs`; solo Linux se abrió |
| Tiendas (Google Play, Steam…) | ⏳ Faltan tus cuentas y tu firma |

## 5. Calidad y seguridad

| Prueba | Resultado |
|---|---|
| `node tools/seguridad.mjs` | ✅ 0 problemas, 0 avisos |
| `node tools/bot.mjs 1` (1000 retos y 360 de expansiones resueltos, monos, consola) | ✅ OK, 0 errores |
| Inglés recorrido en vivo | ✅ 0 textos sin traducir |
| La Órbita en navegador | ✅ Atrapa, arma moléculas, paga, guarda y valida la partida, sin errores de consola |
| La Órbita en Windows, Mac y Android real | ⏳ Nadie lo ha probado |
| Seguridad del programa de PC | ✅ La ventana nueva usa el mismo aislamiento. El puente con Node solo tiene dos mensajes: abrir y cerrar |
| Partidas viejas | ✅ Cargan: el campo nuevo `orb` pasa por la lista blanca de `sanitize` |

## 6. Negocio (resumen de `estrategia/`)
Todo por 5 USD y expansiones a 3 USD en tiendas de pago. La página oficial lo regala con anuncios suaves: uno por nivel y máximo 100. **La Órbita es un gancho de lanzamiento:** los juegos de barra de tareas se comparten mucho, y un clip de «química en tu barra de tareas» sirve para redes. Cobros y anuncios están preparados y apagados hasta que entregues tus cuentas.

## 7. Lo que falta (orden sugerido)
1. ⏳ **Que juegues 15 minutos** la historia, una expansión y La Órbita, y anotes qué está bien y qué mal.
2. ⏳ Instalar el APK en un teléfono y probar las expediciones por notificación.
3. ⏳ Abrir el programa en Windows y probar la ventana de barra de tareas.
4. ⏳ Lectura de El Bucle por un profesional de salud mental.
5. ⏳ Auditoría final con `PROMPT-AUDITORIA.md` sobre la 7.2.
6. ⏳ Tus cuentas de tiendas, anuncios y firma.

## 8. Ideas para la siguiente fase (propuestas, sin hacer)
- Reactor que se carga con tu actividad del teclado, sin leer lo que escribes (idea tomada de Bongo Cat).
- Brazos de ensamblaje programables en El Bucle, con medallas por pasos y espacio (idea tomada de Opus Magnum).
- Noticiero de a bordo durante los brotes (idea tomada de Plague Inc.).
- Reasignar teclas desde los ajustes.
- Mejoras de La Órbita que se compren con lo que juntas: red más ancha, carga de 5 o un segundo dron.
