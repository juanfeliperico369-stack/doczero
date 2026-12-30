/* DOC ELEMENT · cuartos de la Ouroboros: nombre, para qué sirve e insignia. El dibujo y las medidas están en world.js */
'use strict';
(function () {
const ROOMS = [
  { id: 'forge', a: 'a la Forja', n: 'Forja', s: 'crear elementos', ic: '☢' },
  { id: 'react', a: 'al Reactor', n: 'Reactor', s: 'mezclar sustancias', ic: '⇄' },
  { id: 'lab', a: 'al Laboratorio', n: 'Laboratorio', s: 'armar moléculas', ic: '⚛' },
  { id: 'gen', a: 'a Genética', n: 'Genética', s: 'leer el ADN', ic: '⚭' },
  { id: 'puente', a: 'al Puente', n: 'Puente', s: 'misiones y amenazas', ic: '☣' },
  { id: 'bodega', a: 'a la Bodega', n: 'Bodega', s: 'tus frascos', ic: '⚱' },
  { id: 'destil', a: 'a la Destilería', n: 'Destilería', s: 'separar líquidos', ic: '⚗' },
  { id: 'eter', a: 'con ÉTER', n: 'ÉTER', s: 'mente de la nave', ic: '◉' },
  { id: 'cryo', a: 'a Criogenia', n: 'Criogenia', s: 'escuela y memoria', ic: '❄' },
  { id: 'cult', a: 'al Cultivo', n: 'Cultivo', s: 'seres vivos', ic: '❀' },
  { id: 'tx', a: 'a Transmisiones', n: 'Transmisiones', s: 'videos de Doc', ic: '▶' },
  { id: 'obs', a: 'al Observatorio', n: 'Observatorio', s: 'átomos y luz', ic: '✺' },
  { id: 'camarote', a: 'al Camarote', n: 'Camarote', s: 'ropero y tienda', ic: '🛏' },
  { id: 'jardin', a: 'al Jardín', n: 'Jardín', s: 'crear vida', ic: '❦' },
  { id: 'grav', a: 'a Gravedad', n: 'Gravedad', s: 'matemáticas y física', ic: '⊕' },
  { id: 'telar', a: 'al Telar', n: 'Telar', s: 'programar', ic: '∞' },
  { id: 'antena', a: 'a la Antena', n: 'Antena', s: 'reto diario y duelos', ic: '📡' }
];
const ROOM = {}; ROOMS.forEach(r => ROOM[r.id] = r);
DE.ship = { ROOMS, ROOM };
})();
