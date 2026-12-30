# Arte de Doc Element

**La idea en una frase:** una novela gráfica de tinta que alguien talló a mano dentro de una nave.

Todo se dibuja con código. No hay una sola imagen de otra persona ni archivos de audio.

## Reglas

1. Trazo oscuro grueso, color plano, una sola sombra y un brillo.
2. Tintas de imprenta: petróleo, ocre, coral y crema. Nada brilla con halo.
3. El amarillo significa «avanza». Se usa solo en el botón principal.
4. Doc es adulto siempre: lápiz en la oreja, mechón blanco, gafete tachado, parche cosido y bata quemada.
5. El emblema es una serpiente hexagonal que se muerde la cola: el benceno y la Ouroboros.
6. Lo inventado se rotula como ciencia ficción.

## Letras e íconos

| Pieza | De dónde sale |
|---|---|
| Títulos «Doc Linóleo» | Yanone Kaffeesatz modificada (licencia OFL) |
| Texto «Doc Texto» | Alegreya Sans modificada (licencia OFL) |
| 103 íconos | Dibujados para el juego (`tools/signos.py`) |

## El dibujo cambia con la historia

Cada temporada tiene su papel, su trama y su trazo (`src/tinta.js`): unas tiemblan, otras son limpias. En los modos nuevos:

| Modo | Color y objetos | Sensación |
|---|---|---|
| El Jardín | Verde petróleo, tierra y hojas; madera con cara | Tierna y paciente |
| La Caída | Azul noche, latón y papel cuadriculado | Seca y exacta |
| El Bucle | Petróleo, coral y madera clara; hebras y casillas de tela | Corta y repetida |

## Las criaturas y las plantas

`src/vida_arte.js` las arma con cuerpos básicos: célula, alga, hongo, árbol, flor, fruto, vaina, insecto, pez, ave y cuadrúpedo, entre otros. Cada especie elige el suyo, con sus colores y rasgos. Así 264 seres comparten la misma mano.

## Antes de añadir un dibujo

- ¿Se entiende en 60 píxeles?
- ¿Se reconoce sin color?
- ¿Usa el trazo y las tintas de la casa?
- ¿Se parece a un personaje de otra obra? Entonces no entra.

## Música

Veintiún temas calculados por el juego, con dos partes cada uno. «Raíces» acompaña el Jardín y «Caer sin chocar» la Caída. En batalla suben con el peligro.
