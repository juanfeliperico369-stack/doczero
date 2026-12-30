/* ============================================================
   DOC ELEMENT · SONIDO Y MÚSICA (v4.2): todo se compone y se sintetiza aquí, sin archivos ni música ajena.
   - Un motivo recorre todo el juego («la serpiente»: la, mi, re, do, si… y vuelve a la). Cambia de tono, de modo y de
     instrumento según la escena; en el final suena en mayor.
   - Cada escena tiene su tema (TH). La nave tiene una variante por temporada (SEAS). Los temas se cruzan con un fundido.
   - Cada tema tiene parte A y parte B; las capas entran y salen por secciones de 4 compases (plan) y la segunda vuelta varía.
   - Los instrumentos (piano, eléctrico, guitarra, marimba, campana, cuerdas, coro, chelo, violín, flauta, bajo y batería)
     se calculan una vez al usarlos por primera vez (MAKE, DRUM) y luego solo se repiten: suenan mejor y gastan menos.
   - Volúmenes: S.set.vm (música) y S.set.vs (efectos), de 0 a 10; mus y snd los apagan.
   ============================================================ */
'use strict';
window.DE = window.DE || {};
DE.audio = (function () {
const hz = n => 440 * Math.pow(2, (n - 69) / 12), m = (r, ...n) => [r, n];
/* progresiones: parte A y parte B, de 4 compases cada una. ch = acordes [raíz, notas]; me = melodía [paso, nota, duración] en semitonos desde la tónica */
const PR = {
  serp: [{ ch: [m(0, 0, 3, 7, 10), m(8, 0, 4, 7, 11), m(3, 0, 4, 7, 11), m(10, 0, 4, 7, 9)], me: [[0, 0, 4], [4, 7, 4], [8, 5, 4], [12, 3, 4], [16, 2, 6], [24, 0, 7], [32, 3, 4], [36, 7, 4], [40, 10, 4], [44, 7, 4], [48, 5, 7], [56, 2, 8]] },
    { ch: [m(5, 0, 3, 7, 10), m(10, 0, 4, 7, 9), m(3, 0, 4, 7, 11), m(7, 0, 4, 7, 10)], me: [[0, 8, 6], [6, 7, 2], [8, 5, 7], [16, 10, 6], [22, 9, 2], [24, 5, 7], [32, 7, 4], [36, 10, 4], [40, 14, 8], [50, 12, 3], [53, 11, 10]] }],
  honda: [{ ch: [m(0, 0, 3, 7, 14), m(5, 0, 3, 7, 10), m(8, 0, 4, 7, 11), m(7, 0, 4, 7, 10)], me: [[0, 7, 6], [8, 3, 4], [12, 5, 4], [16, 0, 7], [24, 5, 6], [32, 3, 6], [40, 0, 4], [44, 3, 4], [48, 2, 7], [56, -1, 8]] },
    { ch: [m(8, 0, 4, 7, 11), m(3, 0, 4, 7, 11), m(5, 0, 3, 7, 10), m(0, 0, 3, 7, 14)], me: [[0, 15, 7], [8, 12, 8], [16, 14, 6], [24, 10, 8], [32, 12, 5], [38, 8, 4], [42, 7, 6], [50, 7, 13]] }],
  dorica: [{ ch: [m(0, 0, 3, 7, 10), m(5, 0, 4, 7, 9), m(3, 0, 4, 7, 11), m(10, 0, 4, 7, 14)], me: [[0, 0, 3], [3, 3, 3], [6, 7, 6], [16, 9, 6], [24, 5, 6], [32, 7, 4], [36, 10, 4], [40, 7, 6], [48, 5, 4], [52, 2, 4], [56, 5, 8]] },
    { ch: [m(7, 0, 3, 7, 10), m(0, 0, 3, 7, 10), m(5, 0, 4, 7, 10), m(10, 0, 4, 7, 14)], me: [[0, 10, 3], [3, 9, 3], [6, 7, 4], [10, 5, 5], [16, 7, 7], [24, 3, 7], [32, 9, 3], [35, 12, 3], [38, 15, 8], [48, 14, 6], [54, 10, 4], [58, 7, 6]] }],
  mayor: [{ ch: [m(0, 0, 4, 7, 14), m(7, 0, 4, 7, 9), m(9, 0, 3, 7, 10), m(5, 0, 4, 7, 11)], me: [[0, 0, 4], [4, 7, 4], [8, 5, 4], [12, 4, 4], [16, 2, 7], [24, -1, 7], [32, 0, 4], [36, 4, 4], [40, 9, 4], [44, 7, 4], [48, 5, 7], [56, 9, 8]] },
    { ch: [m(5, 0, 4, 7, 11), m(5, 0, 3, 7, 9), m(0, 0, 4, 7, 14), m(7, 0, 5, 7, 10)], me: [[0, 9, 5], [6, 12, 4], [10, 16, 6], [16, 14, 7], [24, 12, 4], [28, 8, 4], [32, 7, 5], [38, 12, 3], [42, 16, 6], [48, 14, 7], [56, 12, 8]] }],
  suena: [{ ch: [m(5, 0, 4, 7, 11), m(0, 0, 4, 7, 14), m(7, 0, 4, 7, 9), m(9, 0, 3, 7, 10)], me: [[0, 12, 4], [6, 9, 4], [12, 7, 4], [16, 4, 8], [28, 7, 4], [32, 2, 4], [38, 7, 4], [44, 11, 4], [48, 9, 8], [60, 4, 4]] },
    { ch: [m(2, 0, 3, 7, 10), m(5, 0, 4, 7, 14), m(0, 0, 4, 7, 11), m(7, 0, 5, 7, 10)], me: [[0, 5, 4], [4, 9, 4], [8, 12, 7], [16, 16, 6], [24, 12, 7], [32, 14, 4], [36, 11, 4], [40, 7, 7], [48, 9, 3], [52, 7, 4], [56, 2, 8]] }],
  luz: [{ ch: [m(0, 0, 4, 7, 11), m(2, 0, 4, 7, 14), m(9, 0, 3, 7, 10), m(4, 0, 3, 7, 10)], me: [[0, 7, 4], [4, 11, 4], [8, 14, 7], [16, 9, 4], [20, 14, 4], [24, 18, 7], [32, 16, 5], [38, 12, 4], [42, 7, 6], [48, 11, 7], [56, 7, 8]] },
    { ch: [m(9, 0, 3, 7, 10), m(4, 0, 3, 7, 10), m(2, 0, 4, 7, 14), m(7, 0, 4, 7, 9)], me: [[0, 12, 5], [6, 9, 4], [10, 16, 6], [16, 14, 7], [24, 11, 7], [32, 9, 4], [36, 14, 4], [40, 18, 7], [48, 14, 7], [56, 11, 8]] }],
  guerra: [{ ch: [m(0, 0, 3, 7, 12), m(8, 0, 4, 7, 12), m(5, 0, 3, 7, 12), m(7, 0, 4, 7, 10)], me: [[0, 0, 3], [3, 0, 2], [6, 7, 4], [12, 5, 4], [16, 3, 3], [19, 3, 2], [22, 8, 4], [28, 7, 4], [32, 5, 3], [35, 8, 3], [38, 12, 5], [44, 8, 4], [48, 7, 6], [54, 11, 6], [60, 7, 4]] },
    { ch: [m(8, 0, 4, 7, 12), m(10, 0, 4, 7, 12), m(0, 0, 3, 7, 12), m(1, 0, 4, 7, 12)], me: [[0, 15, 5], [6, 12, 4], [10, 8, 5], [16, 14, 5], [22, 10, 4], [26, 17, 5], [32, 19, 7], [40, 15, 4], [44, 12, 4], [48, 13, 5], [54, 8, 4], [58, 13, 6]] }]
};
/* tema: pulso, tónica (MIDI), progresión, colchón, arpegio, bajo, melodía, contracanto, percusión, reverberación, volumen, vaivén y plan
   plan: cada entrada son 4 compases. Primera letra = parte (A o B); luego las capas: p colchón, a arpegio, b bajo, m melodía, c contracanto, d percusión */
const TH = {
  portada: { n: 'A la deriva', bpm: 62, k: 57, p: 'serp', pad: 'coro', pv: 1, arp: 'lento', bass: 'larga', lead: 'piano', con: 'chelo', rv: .55, vol: 1.40, plan: ['Ap', 'Apm', 'Apamc', 'Bpambc', 'Apambc', 'Bpabc', 'Apm', 'Bpa'] },
  nave: { n: 'La Ouroboros', bpm: 78, k: 57, p: 'serp', pad: 'cuerdas', pv: .75, arp: 'suave', bass: 'paso', lead: 'electrico', con: 'chelo', dr: 'lofi', rv: .32, sw: .16, vol: 1, plan: ['Apa', 'Apabd', 'Apabdm', 'Bpabdmc', 'Apabdmc', 'Bpbdc', 'Aabm', 'Bpabd', 'Apbdm', 'Bpac'] },
  taller: { n: 'Átomo por átomo', bpm: 90, k: 60, p: 'mayor', pad: 'cuerdas', pv: .5, arp: 'marimba', bass: 'paso', lead: 'campana', con: 'flauta', dr: 'cepillo', rv: .28, sw: .1, vol: 1.01, plan: ['Aa', 'Aabd', 'Apabdm', 'Bpabd', 'Aabdm', 'Bpabdmc', 'Apab', 'Bpac', 'Aabd', 'Bpabdc'] },
  destileria: { n: 'Gota a gota', bpm: 72, k: 65, p: 'suena', pad: 'coro', pv: .65, arp: 'gotas', bass: 'larga', lead: 'campana', con: 'flauta', rv: .5, vol: 1.26, plan: ['Apa', 'Apabm', 'Bpabc', 'Apabmc', 'Bpam', 'Apa'] },
  vuelo: { n: 'Entre las rocas', bpm: 118, k: 57, p: 'dorica', pad: 'cuerdas', pv: .6, arp: 'motor', bass: 'corcheas', lead: 'sinte', con: 'cuerdaSola', dr: 'marcha', rv: .24, vol: 0.79, plan: ['Aabd', 'Apabdm', 'Bpabdm', 'Apabdmc', 'Bpbdc', 'Apabdmc'] },
  batalla: { n: 'Reacción violenta', bpm: 134, k: 52, p: 'guerra', pad: 'cuerdas', pv: .7, arp: 'motor', bass: 'corcheas', lead: 'sinte', con: 'cuerdaSola', dr: 'marcha', rv: .2, vol: 0.80, plan: ['Aabd', 'Aabdm', 'Bpabdmc', 'Apabdm', 'Bpbdc', 'Apabdmc'] },
  jefe: { n: 'Lo que no quiere ser entendido', bpm: 146, k: 50, p: 'guerra', pad: 'coro', pv: 1.15, arp: 'motor', bass: 'galope', lead: 'sinte', con: 'cuerdaSola', dr: 'doble', rv: .24, vol: 0.80, plan: ['Apbd', 'Apabdm', 'Bpabdmc', 'Apabdmc', 'Bpbdc', 'Apabdmc'] },
  jardin: { n: 'Raíces', bpm: 70, k: 55, p: 'suena', pad: 'cuerdas', pv: .7, arp: 'guitarra', bass: 'larga', lead: 'flauta', con: 'chelo', dr: 'cepillo', rv: .42, sw: .08, vol: 1.12, plan: ['Aa', 'Apam', 'Apabdm', 'Bpabc', 'Apabdmc', 'Bpbdc', 'Aam', 'Bpabd'] },
  caida: { n: 'Caer sin chocar', bpm: 84, k: 62, p: 'dorica', pad: 'coro', pv: .6, arp: 'marimba', bass: 'paso', lead: 'electrico', con: 'cuerdaSola', dr: 'lofi', rv: .36, vol: 1.02, plan: ['Aa', 'Aabd', 'Apabdm', 'Bpabdc', 'Apabm', 'Bpabdmc', 'Apac', 'Bpabd'] },
  bucle: { n: 'Otra vez', bpm: 92, k: 58, p: 'suena', pad: 'cuerdas', pv: .5, arp: 'motor', bass: 'paso', lead: 'campana', con: 'electrico', dr: 'lofi', rv: .3, sw: .12, vol: .95, plan: ['Aa', 'Aabd', 'Aabdm', 'Aabdm', 'Apabdmc', 'Bpabd', 'Bpabdmc', 'Aam', 'Apabdc', 'Bpam'] },
  relato: { n: 'ÉTER habla', bpm: 58, k: 55, p: 'honda', pad: 'coro', pv: .85, arp: 'lento', bass: 'larga', lead: 'piano', con: 'chelo', rv: .6, vol: 1.48, plan: ['Ap', 'Apm', 'Bpac', 'Apamc', 'Bpambc', 'Apbc'] },
  final: { n: 'Disolución', bpm: 54, k: 62, p: 'mayor', pad: 'coro', pv: 1, arp: 'lento', bass: 'larga', lead: 'piano', con: 'chelo', rv: .7, vol: 1.32, plan: ['Am', 'Apm', 'Bpac', 'Apambc', 'Bpambc', 'Apamc', 'Bpc', 'Am'] }
};
/* la nave cambia con la temporada: [nombre, tónica, progresión, pulso, melodía, arpegio, colchón, contracanto, percusión] */
const SEAS = [['La Ouroboros', 57, 'serp', 78, 'electrico', 'suave', 'cuerdas', 'chelo', 'lofi'], ['Botica', 60, 'mayor', 82, 'campana', 'guitarra', 'cuerdas', 'chelo', 'cepillo'], ['Doble hélice', 62, 'dorica', 86, 'electrico', 'marimba', 'cuerdas', 'flauta', 'lofi'], ['Lo vivo', 55, 'suena', 76, 'flauta', 'guitarra', 'cuerdas', 'chelo', 'cepillo'], ['Tesis', 59, 'serp', 88, 'piano', 'suave', 'cuerdas', 'cuerdaSola', 'lofi'],
  ['Génesis', 53, 'suena', 70, 'piano', 'gotas', 'coro', 'chelo', 'cepillo'], ['Los huecos de la tabla', 57, 'dorica', 90, 'campana', 'guitarra', 'cuerdas', 'flauta', 'lofi'], ['La isla', 52, 'honda', 80, 'flauta', 'suave', 'coro', 'chelo', 'lofi'], ['Contacto', 61, 'luz', 74, 'campana', 'gotas', 'coro', 'flauta', 'cepillo'], ['Se van despidiendo', 55, 'honda', 62, 'piano', 'lento', 'cuerdas', 'chelo', '']];
/* arpegios: [cada cuántos pasos, orden de notas del acorde, octava, volumen, duración, instrumento] */
const ARP = { lento: [4, [0, 2, 1, 3], 12, .17, 7, 'piano'], suave: [2, [0, 2, 3, 1, 2, 0, 3, 2], 12, .14, 3, 'electrico'], guitarra: [2, [0, 2, 3, 2, 1, 2, 3, 2], 0, .26, 6, 'guitarra'], marimba: [2, [0, 1, 2, 3, 2, 1, 3, 2], 12, .3, 2, 'marimba'], gotas: [3, [3, 1, 2, 0, 3], 24, .13, 5, 'campana'], motor: [1, [0, 0, 2, 0, 3, 0, 2, 1], 12, .15, 1, 'guitarra'] };
const DR = { // [paso, pieza, volumen] en un compás: k bombo · s caja · r aro · h platillo · o platillo abierto · x maraca
  lofi: [[0, 'k', .75], [7, 'k', .35], [10, 'k', .55], [4, 'r', .3], [12, 's', .32], [2, 'x', .2], [4, 'h', .16], [6, 'x', .2], [8, 'h', .1], [10, 'x', .2], [11, 'h', .07], [12, 'h', .16], [14, 'o', .1]],
  cepillo: [[0, 'k', .5], [8, 'k', .36], [4, 'r', .24], [12, 'r', .28], [0, 'x', .12], [2, 'x', .2], [4, 'x', .13], [6, 'x', .22], [8, 'x', .12], [10, 'x', .2], [12, 'x', .13], [14, 'x', .24]],
  marcha: [[0, 'k', .95], [4, 'k', .6], [8, 'k', .95], [11, 'k', .5], [4, 's', .55], [12, 's', .6], [15, 's', .14], [0, 'h', .16], [2, 'h', .24], [4, 'h', .16], [6, 'h', .24], [8, 'h', .16], [10, 'h', .24], [12, 'h', .16], [14, 'o', .22]],
  doble: [[0, 'k', 1], [3, 'k', .6], [6, 'k', .7], [8, 'k', 1], [11, 'k', .6], [4, 's', .65], [12, 's', .7], [7, 's', .15], [15, 's', .22], [0, 't', .5], [0, 'h', .2], [2, 'h', .26], [4, 'h', .2], [6, 'h', .26], [8, 'h', .2], [10, 'h', .26], [12, 'h', .2], [14, 'o', .28]]
};
const FILL = [[8, 't', .5, 1.3], [10, 't', .5, 1.15], [12, 't', .6, 1], [13, 's', .3, 1], [14, 't', .7, .85], [15, 's', .45, 1]];
/* ---------- banco de sonidos: cada nota se calcula una vez (parciales que se apagan, como en el instrumento real) y luego solo se repite ---------- */
const BR = 32000, BANK = new Map(), TAU = Math.PI * 2; let sd = 7; const ran = () => (sd = sd * 16807 % 2147483647) / 1073741823.5 - 1;
/* suma un parcial con apagado propio: resonador de dos multiplicaciones por muestra */
function part(d, f, a, tau, ph) { if (f > BR * .42) return; const w = TAU * f / BR, r = tau ? Math.exp(-1 / (tau * BR)) : 1, c = 2 * r * Math.cos(w), q = r * r; let y2 = a * Math.sin(ph - w) / r, y1 = a * Math.sin(ph); for (let i = 0; i < d.length; i++) { d[i] += y1; const y = c * y1 - q * y2; y2 = y1; y1 = y; } }
function fin(d, atk, peak) { let p = 0; const n = d.length, A = Math.max(1, atk * BR | 0), Z = BR * .06 | 0; for (let i = 0; i < A; i++) d[i] *= i / A; for (let i = 0; i < Z; i++) d[n - 1 - i] *= i / Z; for (let i = 0; i < n; i++) p = Math.max(p, Math.abs(d[i])); if (p) for (let i = 0; i < n; i++) d[i] *= peak / p; return d; }
const knock = (d, ms, a, lp) => { let y = 0; const n = ms * BR / 1000 | 0; for (let i = 0; i < n; i++) { y += (ran() - y) * lp; d[i] += y * a * (1 - i / n) ** 2; } };
/* sonidos sostenidos: todas las frecuencias caben un número entero de veces en el bucle, así no se oye la costura */
const hold = (f, sec, nh, voces, ancho, amp) => { const d = new Float32Array(sec * BR), g = 1 / sec; for (let h = 1; h <= nh; h++) for (let v = 0; v < voces; v++) { const q = Math.round((h * f * (1 + ancho * (v - (voces - 1) / 2) * (1 + ran() * .3))) / g) * g; part(d, q, amp(h, h * f) * (.8 + .4 * Math.abs(ran())), 0, ran() * 3); } let p = 0; d.forEach(x => { p = Math.max(p, Math.abs(x)); }); return d.map(x => x * .8 / p); };
const form = (f, l) => l.reduce((s, [c, w, a]) => s + a * Math.exp(-(((f - c) / w) ** 2)), 0);
const MAKE = {
  piano(f) { const d = new Float32Array(BR * Math.min(3.6, 2.2 + 90 / f) | 0), T = Math.min(2.6, 1.5 * Math.pow(220 / f, .45)); for (let n = 1; n < 17; n++) { const q = n * f * Math.sqrt(1 + .00035 * n * n), a = Math.abs(Math.sin(n * Math.PI * .13)) / Math.pow(n, 1.05) * Math.exp(-n * f / 4200), t = T / (1 + .22 * (n - 1)); part(d, q * .9997, a, t, 0); part(d, q * 1.0004, a * .7, t * 1.5, 1); } knock(d, 14, .16, .16); return fin(d, .003, .9); },
  electrico(f) { const n = BR * 2.2 | 0, d = new Float32Array(n), w = TAU * f / BR; for (let i = 0; i < n; i++) { const t = i / BR; d[i] = Math.exp(-t / .9) * Math.sin(w * i + 1.25 * Math.exp(-t / .28) * Math.sin(w * i)) + .1 * Math.exp(-t / .07) * Math.sin(w * i * 7.02) + .06 * Math.exp(-t / .5) * Math.sin(w * i * 2.003); } return fin(d, .003, .9); },
  campana(f) { const d = new Float32Array(BR * 2.4 | 0); [[1, 1, .85], [2.001, .16, .6], [2.76, .24, .42], [5.4, .11, .2], [8.93, .05, .08]].forEach(([r, a, t]) => part(d, f * r, a, t, 0)); part(d, f * 1.0015, .5, .9, .5); return fin(d, .002, .9); },
  marimba(f) { const d = new Float32Array(BR * .9 | 0); [[1, 1, .24], [3.93, .3, .07], [9.4, .1, .03]].forEach(([r, a, t]) => part(d, f * r, a, t * Math.pow(330 / f, .3), 0)); knock(d, 6, .3, .4); return fin(d, .001, .9); },
  guitarra(f) { const d = new Float32Array(BR * 1.8 | 0); for (let n = 1; n < 19; n++) part(d, n * f * (1 + .00004 * n * n), Math.abs(Math.sin(n * Math.PI * .21)) / Math.pow(n, 1.2), .95 * Math.pow(200 / f, .4) / (1 + .02 * n * n), 0); knock(d, 5, .2, .3); return fin(d, .002, .9); },
  bajo(f) { const d = new Float32Array(BR * 2.4 | 0); for (let n = 1; n < 10; n++) part(d, n * f, (n === 1 ? .8 : Math.abs(Math.sin(n * Math.PI * .28)) / Math.pow(n, 1.15)), 1.3 / (1 + .3 * (n - 1)), 0); knock(d, 8, .14, .1); return fin(d, .005, .9); },
  cuerdas: f => hold(f, 2.5, Math.min(14, 5200 / f | 0), 3, .0036, (h, q) => Math.pow(h, -1.05) * (.35 + form(q, [[450, 350, .7], [1200, 500, .5], [2600, 700, .2]]))),
  coro: f => hold(f, 2.5, Math.min(14, 4200 / f | 0), 3, .0045, (h, q) => Math.pow(h, -.5) * (.05 + form(q, [[620, 190, 1], [1050, 190, .55], [2500, 320, .13]]) + (h === 1 ? .5 : 0))),
  chelo: f => hold(f, 2, Math.min(18, 5200 / f | 0), 2, .0008, (h, q) => Math.pow(h, -.8) * (.3 + form(q, [[260, 130, .8], [600, 200, .8], [1500, 450, .4]]))),
  cuerdaSola: f => hold(f, 2, Math.min(18, 7000 / f | 0), 2, .0013, (h, q) => Math.pow(h, -.75) * (.3 + form(q, [[500, 250, .6], [1100, 350, .7], [2800, 700, .5]]))),
  flauta: f => hold(f, 2, 6, 2, .0006, h => [0, 1, .42, .2, .07, .04, .02][h])
};
const LOOP = { cuerdas: 1, coro: 1, chelo: 1, cuerdaSola: 1, flauta: 1 };
const DRUM = { // cada golpe se dibuja muestra a muestra
  k: [.42, (t, u) => { u.p = (u.p || 0) + TAU * (46 + 130 * Math.exp(-t / .022)) / BR; return Math.sin(u.p) * Math.exp(-t / .13) + ran() * .25 * Math.exp(-t / .003); }],
  s: [.3, (t, u) => { const n = ran(); u.l = (u.l || 0) + (n - (u.l || 0)) * .5; u.h = (u.h || 0) + (u.l - (u.h || 0)) * .12; return (u.l - u.h) * 1.1 * Math.exp(-t / .07) + .55 * Math.sin(TAU * 188 * t) * Math.exp(-t / .045) + .3 * Math.sin(TAU * 331 * t) * Math.exp(-t / .03); }],
  r: [.12, t => Math.sin(TAU * 830 * t) * Math.exp(-t / .012) + .6 * Math.sin(TAU * 1710 * t) * Math.exp(-t / .008) + ran() * .2 * Math.exp(-t / .006)],
  h: [.09, (t, u) => { const n = ran(), y = n - (u.a || 0); u.a = n; const z = y - (u.b || 0) * .6; u.b = y; return z * Math.exp(-t / .016); }],
  o: [.4, (t, u) => { const n = ran(), y = n - (u.a || 0); u.a = n; return y * Math.exp(-t / .1); }],
  x: [.1, (t, u) => { const n = ran(), y = n - (u.a || 0); u.a = n; return y * Math.min(1, t / .02) * Math.exp(-Math.max(0, t - .02) / .018); }],
  t: [.5, (t, u) => { u.p = (u.p || 0) + TAU * (78 + 60 * Math.exp(-t / .05)) / BR; return Math.sin(u.p) * Math.exp(-t / .16) + ran() * .12 * Math.exp(-t / .02); }],
  c: [2.2, (t, u) => { const n = ran(), y = n - (u.a || 0) * .85; u.a = n; return y * (Math.exp(-t / .55) * .7 + Math.exp(-t / .05) * .3); }]
};
/* datos de una nota: se guardan las raíces cada 4 semitonos y se afinan al tocar */
function note(kind, md) { const r = Math.round(md / 4) * 4, k = kind + r; let d = BANK.get(k); if (!d) { d = MAKE[kind](hz(r)); BANK.set(k, d); } return [d, Math.pow(2, (md - r) / 12), k]; }
function hit(k) { let d = BANK.get('_' + k); if (!d) { const [s, fn] = DRUM[k], n = s * BR | 0, u = {}; d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = fn(i / BR, u); fin(d, .0005, .95); BANK.set('_' + k, d); } return d; }
/* ---------- instrumentos sobre un contexto cualquiera (también sirve para medir sin sonar) ---------- */
function rig(c, out) {
  const R = c.sampleRate, bufs = new Map(), noise = Float32Array.from({ length: R }, ran);
  const mk = (k, d) => { let b = bufs.get(k); if (!b) { b = c.createBuffer(1, d.length, BR); b.getChannelData(0).set(d); bufs.set(k, b); } return b; };
  /* sala: primeros rebotes sueltos y una cola que se oscurece, distinta en cada oído */
  const ir = c.createBuffer(2, R * 2.8 | 0, R); for (let q = 0; q < 2; q++) { const d = ir.getChannelData(q); let lp = 0; for (let i = 0; i < d.length; i++) { const k = i / d.length; lp += (noise[(i * (q + 1) + q * 991) % R] - lp) * (.6 - .5 * k); d[i] = i < R * .018 ? 0 : lp * Math.pow(1 - k, 3.2) * .8; } [[.013, .5], [.021, .4], [.034, .33], [.047, .25], [.061, .2]].forEach(([t, a], j) => { d[(t + q * .003 * (j % 2 ? 1 : -1)) * R | 0] += a; }); }
  const rev = c.createConvolver(), rh = c.createBiquadFilter(), rg = c.createGain(); rev.buffer = ir; rh.type = 'highpass'; rh.frequency.value = 210; rg.gain.value = 1; rh.connect(rev); rev.connect(rg).connect(out);
  const PN = new WeakMap(), pan = (to, p) => { const q = Math.round((p || 0) * 5) / 5; if (!q || !c.createStereoPanner) return to; let o = PN.get(to); if (!o) PN.set(to, o = {}); if (!o[q]) { o[q] = c.createStereoPanner(); o[q].pan.value = q; o[q].connect(to); } return o[q]; }; // una posición por capa y se comparte
  const env = (g, t, a, v, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  const osc = (f, type, t, end, to, det) => { const o = c.createOscillator(); o.type = type; o.frequency.value = f; if (det) o.detune.value = det; o.connect(to); o.start(t); o.stop(end); return o; };
  const md = f => 69 + 12 * Math.log2(f / 440);
  /* golpe (se apaga solo): el filtro abre con la fuerza, como un instrumento tocado más duro */
  const pluck = (kind, dur, br) => (f, t, d, v, to, p) => { const [da, rate, k] = note(kind, md(f)), s = c.createBufferSource(), g = c.createGain(), l = c.createBiquadFilter(), e = t + Math.max(dur, d * 1.5); s.buffer = mk(k, da); s.playbackRate.value = rate; l.type = 'lowpass'; l.frequency.value = Math.min(R * .45, br * (.55 + v * 2.2) + f * 1.5); g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, e - .25); g.gain.linearRampToValueAtTime(.0001, e); s.connect(l).connect(g).connect(pan(to, p)); s.start(t); s.stop(e + .02); };
  /* arco o voz (sostenido): entra suave, vibra cuando la nota dura y se apaga despacio */
  const bow = (kind, atk, rel, vib, cut) => (f, t, d, v, to, p) => { const [da, rate, k] = note(kind, md(f)), s = c.createBufferSource(), g = c.createGain(), l = c.createBiquadFilter(), a = Math.min(atk, d * .5), e = t + d + rel; s.buffer = mk(k, da); s.loop = true; s.playbackRate.value = rate; l.type = 'lowpass'; l.frequency.setValueAtTime(cut * .55, t); l.frequency.linearRampToValueAtTime(cut, t + a * 1.6); l.frequency.linearRampToValueAtTime(cut * .6, e); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, Math.max(t + a, t + d - .02)); g.gain.linearRampToValueAtTime(.0001, e); if (vib && d > .5) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = 5.1; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(rate * vib, t + Math.min(.9, d * .7)); o.connect(q).connect(s.playbackRate); o.start(t); o.stop(e); } s.connect(l).connect(g).connect(pan(to, p)); s.start(t, Math.abs(ran()) * 1.5); s.stop(e + .02); };
  const I = {
    piano: pluck('piano', 1.7, 5200), electrico: pluck('electrico', 1.2, 4200), campana: pluck('campana', 1.9, 7000), marimba: pluck('marimba', .7, 6500), guitarra: pluck('guitarra', .5, 4200), bajo: (f, t, d, v, to) => { const [da, rate, k] = note('bajo', md(f)), s = c.createBufferSource(), g = c.createGain(); s.buffer = mk(k, da); s.playbackRate.value = rate; g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + d * .85); g.gain.linearRampToValueAtTime(.0001, t + d + .05); s.connect(g).connect(to); s.start(t); s.stop(t + d + .08); },
    chelo: bow('chelo', .16, .35, .0045, 2600), cuerdaSola: bow('cuerdaSola', .09, .25, .005, 4200), flauta: bow('flauta', .07, .18, .004, 4500), cuerdas: bow('cuerdas', 1, 1.1, 0, 2300), coro: bow('coro', 1.1, 1.3, 0, 2600),
    /* solista eléctrico: dos sierras y un cuadrado, con vibrato al final */
    sinte(f, t, d, v, to) { const g = c.createGain(), l = c.createBiquadFilter(), e = t + d + .25, vb = c.createOscillator(), vg = c.createGain(); l.type = 'lowpass'; l.Q.value = 2.4; l.frequency.setValueAtTime(800, t); l.frequency.linearRampToValueAtTime(3400, t + .05); l.frequency.exponentialRampToValueAtTime(1500, t + d + .1); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .46, t + .015); g.gain.setValueAtTime(v * .36, t + d * .8); g.gain.linearRampToValueAtTime(.0001, t + d + .2); vb.frequency.value = 5.6; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(d > .35 ? f * .006 : 0, t + d); vb.connect(vg); vb.start(t); vb.stop(e); [[1, 'sawtooth', -7], [1, 'sawtooth', 8], [.5, 'square', 0]].forEach(([r, y, dt]) => vg.connect(osc(f * r, y, t, e, l, dt).frequency)); l.connect(g); g.connect(to); },
    /* bajo de batalla: sierra con filtro que muerde y una onda pura debajo */
    bajoS(f, t, d, v, to) { const g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.Q.value = 4; l.frequency.setValueAtTime(1100, t); l.frequency.exponentialRampToValueAtTime(190, t + Math.max(.1, d * .9)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .8, t + .008); g.gain.setValueAtTime(v * .65, t + d * .7); g.gain.linearRampToValueAtTime(.0001, t + d); osc(f, 'sawtooth', t, t + d + .03, l, -6); osc(f, 'square', t, t + d + .03, l, 6); osc(f, 'sine', t, t + d + .03, g); l.connect(g); g.connect(to); },
    toque(f, t, d, v, to) { const g = c.createGain(); env(g, t, .004, v, d); osc(f, 'triangle', t, t + d + .05, g); g.connect(to); },
    dr(k, t, v, to, rate, p) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = mk('_' + k, hit(k)); s.playbackRate.value = rate || 1; g.gain.value = v; s.connect(g).connect(pan(to, p)); s.start(t); }
  };
  return { I, rev: rh };
}
/* ---------- un tema en marcha: play(paso, tiempo) agenda un dieciseisavo ---------- */
function voice(c, rg, out, th) {
  const g = c.createGain(), I = rg.I, sp = 60 / th.bpm / 4, P = PR[th.p], A = ARP[th.arp], br = c.createBiquadFilter(); br.type = 'highshelf'; br.frequency.value = 2400; br.gain.value = 4.5; g.connect(br).connect(out);
  /* mesa: cada capa con su envío a la sala; el bombo baja un poco el colchón en los temas de acción */
  const bus = (wet, to) => { const b = c.createGain(), w = c.createGain(); b.connect(to || g); w.gain.value = lite() ? 0 : wet * th.rv; b.connect(w); w.connect(rg.rev); return b; };
  const act = /marcha|doble/.test(th.dr || ''), vca = (v, to) => { const q = c.createGain(); q.gain.value = v; q.connect(to || g); return q; };
  const pump = c.createGain(); pump.connect(g); const pads = bus(.8, pump), arps = bus(.8, vca(1.35, pump)), low = bus(.05, vca(.5)), lead = bus(1.1), con = bus(1), drum = bus(.22, vca(act ? 1.7 : 2.3));
  /* eco que rebota de un lado a otro */
  const e1 = c.createDelay(1), e2 = c.createDelay(1), fb = c.createGain(), sn = c.createGain(), el = c.createBiquadFilter(), side = p => { if (!c.createStereoPanner) return g; const s = c.createStereoPanner(); s.pan.value = p; s.connect(g); return s; };
  e1.delayTime.value = e2.delayTime.value = Math.min(.95, sp * 3); fb.gain.value = .32; sn.gain.value = act ? .16 : .24; el.type = 'lowpass'; el.frequency.value = 2600; lead.connect(sn); arps.connect(sn); sn.connect(el).connect(e1); e1.connect(side(-.6)); e1.connect(e2); e2.connect(side(.6)); e2.connect(fb).connect(e1);
  const rnd = n => { const q = Math.sin(n * 12.9898 + th.k) * 43758.5453; return q - Math.floor(q); };
  /* acordes ya repartidos: todos en el mismo registro (las voces casi no saltan) y con la segunda voz abierta hacia abajo */
  const lay = P.map(q => q.ch.map(([rt, no]) => { const lo = 53, v = [...new Set(no.map(n => (th.k + rt + n) % 12))].map(x => { let y = x; while (y < lo) y += 12; return y; }).sort((a, b) => a - b); if (v.length > 3) { v[v.length - 2] -= 12; v.sort((a, b) => a - b); } return v; }));
  /* contracanto: la tercera o la séptima de cada acorde, por el camino más corto */
  let last = th.k; const guide = P.map(q => q.ch.map(([rt, no]) => { let best = 0, bd = 99; [no[1], no[3] % 12, no[2]].forEach((n, i) => { let y = th.k + rt + n; while (y > last + 6) y -= 12; while (y < last - 6) y += 12; const d = Math.abs(y - last) + i * 1.5 + (y > th.k + 8 || y < th.k - 9 ? 12 : 0); if (d < bd) { bd = d; best = y; } }); return last = best; }));
  return { g, sp, play(s, t0) {
    const bar = Math.floor(s / 16), b4 = bar % 4, st = s % 16, st4 = s % 64, sec = Math.floor(bar / 4), turn = Math.floor(sec / th.plan.length), pl = th.plan[sec % th.plan.length], S = pl[0] === 'B' ? 1 : 0, on = pl.slice(1), has = k => on.includes(k) || (heat > .6 && act && (k === 'c' || k === 'm')), [rt, no] = P[S].ch[b4], fill = b4 === 3 && st >= 8;
    const t = t0 + (st % 4 === 2 && th.sw && th.dr ? sp * th.sw * 2 : 0), hum = Math.max(0, (rnd(s) - .35) * .016), arco = .82 + .18 * Math.sin((st4 / 64) * Math.PI); // la frase crece y se recoge
    if (has('p') && st === 0) { const v = lay[S][b4], q = I[th.pad], n = .17 * th.pv; v.forEach((x, i) => { const p = v.length < 2 ? 0 : -.55 + 1.1 * i / (v.length - 1); q(hz(x), t, sp * 16, n * arco, pads, p); if (i === v.length - 1 && sec % 2) q(hz(x + 12), t, sp * 16, n * .3, pads, -p); }); }
    if (has('b')) { let lo = th.k + rt; while (lo > 46) lo -= 12; while (lo < 33) lo += 12; const f = hz(lo), q = th.bass, B = act ? I.bajoS : I.bajo, nx = P[S].ch[(b4 + 1) % 4][0];
      if (q === 'larga') { if (st === 0) B(f, t, sp * 15, .42, low); else if (st === 10 && b4 % 2) B(f * 1.4983, t, sp * 6, .2, low); }
      else if (q === 'paso') { if (st === 0) B(f, t, sp * 6, .46, low); else if (st === 7) B(f, t, sp * 2, .26, low); else if (st === 10) B(f * 1.4983, t, sp * 3.5, .34, low); else if (st === 14) { let y = th.k + nx; while (y > lo + 6) y -= 12; while (y < lo - 6) y += 12; B(hz(y + (y > lo ? -2 : 2)), t, sp * 1.8, .24, low); } }
      else if (q === 'corcheas') { if (st % 2 === 0) B(st === 14 || st === 6 && b4 % 2 ? f * 2 : f, t, sp * 1.6, st % 4 ? .23 : .3, low); }
      else if (st % 4 !== 1) B(f, t, sp * .85, st % 4 ? .22 : .31, low); }
    if (has('a') && s % A[0] === 0) { const i = Math.floor(s / A[0]), n = no[A[1][(i + (S ? 1 : 0)) % A[1].length] % no.length], mot = th.arp === 'motor'; if (mot || rnd(s * 3) > .12) { let y = th.k + rt % 12 + n % 12 + A[2] - (mot ? 0 : 0); while (y > th.k + A[2] + 14) y -= 12; if (rnd(i) > .85 && !mot) y += 12; I[A[5]](hz(y), t + hum, sp * A[4] * 1.3, A[3] * arco * (.75 + rnd(s + 5) * .35) * (st % 4 ? .85 : 1.1), arps, Math.sin(i * .7) * .45); } }
    if (has('m')) { const Q = I[th.lead], sig = th.lead === 'sinte', b = sig ? .3 : LOOP[th.lead] ? .3 : .42; P[S].me.forEach(([p, n, d], j) => { if (p !== st4) return; const f = hz(th.k + n + 12), v = b * arco * (p % 16 ? .9 : 1.05); Q(f, t + hum, sp * d * .96, v, lead, -.06);
        if (turn % 2 && !sig && d > 5) { const nx = P[S].me[j + 1]; if (nx && Math.abs(nx[1] - n) > 2) Q(hz(th.k + Math.round((n + nx[1]) / 2) + 12 + (SCALE(th.p, Math.round((n + nx[1]) / 2)) ? 0 : 1)), t + sp * (d - 2), sp * 2, v * .55, lead, -.06); } // segunda vuelta: notas de paso
        if (sec % 4 === 3 && !sig) Q(f * 2, t + hum, sp * d, v * .22, lead, .3); }); }
    if (has('c') && st === 0) { const q = I[th.con]; q(hz(guide[S][b4] + (th.con === 'chelo' ? 0 : 12)), t, sp * 15, (th.con === 'flauta' ? .13 : .22) * (act ? 1.1 : 1) * arco, con, .32); }
    if (has('d') && th.dr) { if (st === 0 && b4 === 0 && sec && act) I.dr('c', t, .2, drum, 1, -.3); if (!(fill && act && sec % 2)) DR[th.dr].forEach(([p, k, v]) => { if (p === st) I.dr(k, t + (k === 'k' ? 0 : hum * .5), v * .5 * (.86 + rnd(s + p) * .22), drum, 1 + (rnd(s * 7) - .5) * .05, { h: .25, o: .3, x: -.35, r: .15 }[k] || 0); }); else FILL.forEach(([p, k, v, r]) => { if (p === st) I.dr(k, t, v * .5, drum, r, (r - 1) * 1.4); });
      if (act && DR[th.dr].some(q => q[0] === st && q[1] === 'k' && q[2] > .8)) { const G = pump.gain; G.setValueAtTime(.55, t); G.linearRampToValueAtTime(1, t + sp * 3.4); } }
  } };
}
/* ¿la nota cae en la escala del tema? (para las notas de paso) */
const SC = { serp: [0, 2, 3, 5, 7, 8, 10], honda: [0, 2, 3, 5, 7, 8, 10], guerra: [0, 2, 3, 5, 7, 8, 10], dorica: [0, 2, 3, 5, 7, 9, 10], mayor: [0, 2, 4, 5, 7, 9, 11], suena: [0, 2, 4, 5, 7, 9, 11], luz: [0, 2, 4, 6, 7, 9, 11] }, SCALE = (p, n) => SC[p].includes((n % 12 + 12) % 12);
let heat = 0;
const lite = () => !!set().f30; // con ahorro de batería, sin sala
const theme = name => { const q = /^nave(\d+)$/.exec(name); if (!q) return TH[name] || TH.nave; const s = SEAS[(+q[1] - 1) % 10] || SEAS[0]; return Object.assign({}, TH.nave, { n: s[0], k: s[1], p: s[2], bpm: s[3], lead: s[4], arp: s[5], pad: s[6], con: s[7], dr: s[8], bass: s[8] ? 'paso' : 'larga', rv: s[6] === 'coro' ? .42 : .32, vol: SV[(+q[1] - 1) % 10] }); };
const SV = [0.78, 0.85, 0.79, 0.91, 0.85, 1.27, 0.72, 0.91, 1.1, 1.38]; // volumen de cada variante, ajustado con tools/musica.mjs
/* ---------- salida: música y efectos por separado, con limitador ---------- */
let C = null, MF = null, MB = null, SB = null, RG = null, SR = null, cur = null, name = '', want = 'portada', step = 0, next = 0, timer = 0, set = () => ({}), allow = () => false, solo = '';
const lvl = v => Math.pow(Math.max(0, Math.min(10, v == null ? 7 : v)) / 10, 1.6);
function open() {
  if (C) return C; const X = window.AudioContext || window.webkitAudioContext; if (!X) return null; C = new X({ latencyHint: 'balanced' });
  const lim = C.createDynamicsCompressor(); lim.threshold.value = -10; lim.knee.value = 8; lim.ratio.value = 12; lim.attack.value = .002; lim.release.value = .18; lim.connect(C.destination);
  MB = C.createGain(); SB = C.createGain(); MF = C.createBiquadFilter(); MF.type = 'lowpass'; MF.frequency.value = 18000; MB.connect(MF).connect(lim); SB.connect(lim); RG = rig(C, MB); volume(); return C;
}
function volume() { if (!C) return; const s = set(); MB.gain.setTargetAtTime(s.mus ? lvl(s.vm) * 1.35 : 0, C.currentTime, .05); SB.gain.setTargetAtTime(s.snd ? lvl(s.vs) * 1.5 : 0, C.currentTime, .03); }
function sched() {
  if (!C || C.state !== 'running') return; const w = solo || want;
  if (w !== name || !cur) { const t = C.currentTime; if (cur) { const o = cur; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, .45); setTimeout(() => { try { o.g.disconnect(); } catch (e) { } }, 2600); } name = w; cur = voice(C, RG, MB, theme(w)); cur.g.gain.setValueAtTime(0, t); cur.g.gain.linearRampToValueAtTime(theme(w).vol, t + (/batalla|jefe|vuelo/.test(w) ? .3 : 1.8)); step = 0; next = t + .12; }
  if (next < C.currentTime - .3) next = C.currentTime + .05; // volvió de una pausa: no se amontonan notas
  while (next < C.currentTime + .42) { cur.play(step++, next); next += cur.sp; }
}
/* detrás de una ventana la música suena como en el cuarto de al lado */
let dimd = false; function dim(on) { if (!C || on === dimd) return; dimd = on; MF.frequency.setTargetAtTime(on ? 900 : 18000, C.currentTime, .18); }
function start() { if (!allow() || !set().mus && !set().snd) return; try { if (!open()) return; if (C.state !== 'running') C.resume(); if (set().mus && !timer) timer = setInterval(sched, 130); } catch (e) { } }
function stop() { clearInterval(timer); timer = 0; if (cur) { try { cur.g.gain.setTargetAtTime(0, C.currentTime, .15); const o = cur; setTimeout(() => { try { o.g.disconnect(); } catch (e) { } }, 900); } catch (e) { } } cur = null; name = ''; }
function sleep() { clearInterval(timer); timer = 0; if (C && C.state === 'running') C.suspend().catch(() => { }); }
/* ---------- efectos: [notas MIDI, separación, instrumento, duración, volumen] ---------- */
const FX = { tap: [[84], 0, 'toque', .06, .1], bond: [[79, 86], .045, 'campana', .2, .2], ok: [[72, 76, 79], .07, 'electrico', .3, .24], bad: [[52, 46], .1, 'sinte', .12, .26], hit: [[64, 57], .035, 'toque', .09, .3], crit: [[88, 93, 100], .045, 'campana', .2, .26], heal: [[67, 74, 79], .08, 'electrico', .4, .2], pour: [[74, 79, 77], .05, 'toque', .12, .14], win: [[69, 76, 74, 72, 76, 81], .1, 'campana', .5, .3], lose: [[69, 65, 62, 57], .16, 'electrico', .6, .26], boom: [[], 0, '', 0, 0], fuse: [[45, 57, 69, 81, 88], .06, 'electrico', .5, .26] };
function sfx(k) {
  const q = FX[k]; if (!q || !allow() || !set().snd) return;
  try { if (!open()) return; if (C.state !== 'running') C.resume(); const t = C.currentTime + .005; if (k === 'boom' || k === 'fuse') { RG.I.dr('k', t, k === 'boom' ? .9 : .5, SB); RG.I.dr('s', t, k === 'boom' ? .55 : .2, SB); } q[0].forEach((n, i) => RG.I[q[2]](hz(n), t + i * q[1], q[3], q[4], SB)); } catch (e) { }
}
/* mide un tema sin sonar: pico, volumen medio y equilibrio (lo usa tools/musica.mjs) */
async function measure(nm, sec, solo1) { const O = new OfflineAudioContext(2, 32000 * sec, 32000), bus = O.createGain(); bus.gain.value = lvl(7) * 1.35; const lim = O.createDynamicsCompressor(); lim.threshold.value = -10; lim.knee.value = 8; lim.ratio.value = 12; lim.attack.value = .002; lim.release.value = .18; bus.connect(lim).connect(O.destination); const r = rig(O, bus), th = theme(nm), v = voice(O, r, bus, solo1 ? Object.assign({}, th, { plan: th.plan.map(p => p[0] + solo1) }) : th); v.g.gain.value = th.vol; for (let s = 0, t = .05; t < sec - 1; s++, t += v.sp) v.play(s, t); return O.startRendering(); }
/* mezcla sin sonar para el tráiler: segs = [tema, desde, hasta], fxs = [segundo, efecto] */
async function mix(sec, segs, fxs) { const O = new OfflineAudioContext(2, 32000 * sec, 32000), bus = O.createGain(), sb = O.createGain(), lim = O.createDynamicsCompressor(); bus.gain.value = lvl(7) * 1.25; sb.gain.value = .5; lim.threshold.value = -9; lim.ratio.value = 12; lim.attack.value = .002; lim.release.value = .18; bus.connect(lim); sb.connect(lim); lim.connect(O.destination); const r = rig(O, bus), q = rig(O, sb); segs.forEach(([n, a, b, skip]) => { const th = theme(n), v = voice(O, r, bus, th), g = v.g.gain; g.setValueAtTime(a ? .0001 : th.vol, a); g.linearRampToValueAtTime(th.vol, a + .25); g.setValueAtTime(th.vol, Math.max(a + .3, b - .8)); g.linearRampToValueAtTime(.0001, b); for (let i = 0, t = a + .03; t < b; i++, t += v.sp) v.play(i + (skip || 0) * 64, t); }); fxs.forEach(([t, k]) => { const f = FX[k]; if (!f) return; if (k === 'boom' || k === 'fuse') { q.I.dr('k', t, k === 'boom' ? .9 : .5, sb); q.I.dr('s', t, k === 'boom' ? .55 : .2, sb); } f[0].forEach((n, i) => q.I[f[2]](hz(n), t + i * f[1], f[3], f[4], sb)); }); return O.startRendering(); }
return { mix, init: (s, a) => { set = s; allow = a; }, start, stop, sleep, sfx, volume, measure, dim, heat: x => { heat = x || 0; }, PR, SC, go: n => { want = n; }, solo: n => { solo = n || ''; start(); }, now: () => name, solo_: () => solo, TH, SEAS, title: n => theme(n).n, get on() { return !!timer; } };
})();
