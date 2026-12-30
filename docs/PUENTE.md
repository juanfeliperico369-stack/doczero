# El puente entre las historias

*Pedido del autor, 29‑dic‑2026: conectar los universos sin que ninguna historia dependa de otra. La historia es madura y seria, no para niños. Este archivo es igual en todos los repositorios que nombra; la fuente es `Planet/docs/PUENTE.md`.*

## La idea
En cada historia, **alguien dejó hecha una pregunta sin saber quién iba a contestarla.** No es una coincidencia que se explique: es lo que tienen en común.

| Historia | La pregunta | Quién espera |
|---|---|---|
| **Doc Element** | Cinco golpes en la tabla periódica, y once minutos de silencio | Quien venga después |
| **Planets At War** | «¿Puedo soltar?», cada once minutos | Una máquina, desde hace nueve mil años |
| **Duo Blaster** | Una luz enviada mucho antes, «sin saber para quién era» | Quien recoja el farol |
| **Space No Limits** | Dos, tres, cinco, siete, once: los nudos de las Hilanderas | Quien sepa seguir la cuenta |
| **God Of The Gods** | «¿Quién anda ahí?» | La silla vacía |
| **Polarización** | ¿Quién se sienta, y para qué? | La Silla, desde que era una piedra |
| **God of the Existence** (`Creator`) | ¿Qué hace un dios cuando ya no lo necesitan? | La última página de la libreta de Nona |

Los once minutos de Doc Element y los de Planets At War ya estaban escritos por separado. De ahí salió el puente.

## Las cinco reglas
1. **Cada historia se entiende completa sola.** Si se quitan los ecos, no falta nada: ni una pista, ni un motivo, ni un final.
2. **Llegan objetos y sonidos, nunca personajes ni explicaciones.** Nadie dice el nombre de otro juego dentro de la historia.
3. **Quien encuentra el eco lo lee desde lo suyo.** Puede equivocarse. Nadie lo corrige.
4. **Un eco nunca da ventaja, no se vende y no abre ni cierra nada.**
5. **No se revela el final de otra historia,** y no se dice si comparten espacio o tiempo. Esa duda se queda.

**Tono:** serio y contenido. Sin guiños, sin chistes sobre el cruce, sin moraleja.

## Dónde está cada eco

### Planets At War → todas · en el juego (5.2.0)
«Piezas sin origen»: un cajón en Asterion con seis objetos. Aparecen al terminar los niveles 20, 30, 50, 60, 70 y 80. Código en `juego/src/piezas.js`; textos `pz…` en nueve lenguas.

| Pieza | Viene de | Quién la lee |
|---|---|---|
| Cinco golpes | Doc Element | Cabo |
| Carta sin remitente | God Of The Gods | Eco |
| Cordón de nudos | Space No Limits | Nahia |
| Piedra gastada | Polarización | Varek |
| Libreta de otra letra | God of the Existence | Ilán |
| Esfera de agua | De ninguna: es un huevo de pascua propio | Sool |

### Doc Element → todas · en el juego (7.1.1)
«Otras frecuencias»: el cuaderno del radista Duarte en la Antena. Seis anotaciones, al terminar los niveles 62, 66, 72, 78, 84 y 90. Código: `LEJOS` en `src/ui/6-nave-gente.js`; diez idiomas. No toca el final.

### Duo Blaster
Es el mismo mundo de Planets At War, años después. Su eco ya estaba en la historia: la cuarta luz. No necesita otro.

### Propuestas, sin poner todavía
Textos listos para la próxima versión de cada juego. Los decide el autor.

| Juego | Dónde cabe | Texto propuesto |
|---|---|---|
| Space No Limits | Un recuerdo nuevo en `src/33-recuerdos.js`, mundo 7 | **Trece golpes.** «Llegaron a la antena de Tritón. Es el número que seguía. Nadie de aquí los mandó.» |
| God Of The Gods | Una línea en el canto 2, el archivo de Anubis | «Un cajón sin nombre. Adentro no hay un dios: hay una máquina que pide permiso para descansar.» |
| Polarización | Un texto de la Silla en la última época | «Hoy un aparato repitió la misma pregunta cada once minutos. Nadie en la sala la oyó. Todos estaban contestando otra cosa.» |
| God of the Existence | Una nota al margen en la libreta de Nona, capítulo 8 | «Alguien, lejos, nombró uno por uno los elementos de un hombre para que ninguno se fuera sin nombre. Lo anoté.» |

La de God of the Existence roza el final de Doc Element: no lo cuenta, pero el autor debe aprobarla.

## Huevos de pascua
El pedido decía «Easter eggs» y el corrector escribió «water eggs» (aclarado por el autor el 30‑dic). No hay un proyecto con ese nombre. Todo este puente son huevos de pascua: detalles escondidos para quien mire con cuidado. La esfera de agua se queda como uno propio de Planets At War y no apunta a otra historia.

## Para quien siga
- Un juego nuevo entra agregando **un** objeto o sonido suyo en el cajón de Asterion o en el cuaderno de Duarte, no una escena.
- Antes de agregar un eco: quítalo y lee la historia. Si algo deja de entenderse, está mal puesto.
- Si cambias este archivo, cópialo a los otros repositorios.
