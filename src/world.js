/* ============================================================
   DOC ELEMENT · LA OUROBOROS POR DENTRO (v4)
   La nave es el juego: vista cenital 3/4, cámara que se acerca o se aleja hasta ver el espacio, cuartos que se abren
   al avanzar, tripulación, átomos sueltos e invasiones a bordo.
   Palanca flotante, seguimiento de cámara y mando: ideas tomadas de Motor City (js/33-controles, js/34-camara y
   motor-v6/entrada), reescritas aquí en pequeño para que el juego siga siendo un solo archivo.
   ============================================================ */
'use strict';
(function () {
const F = DE.fig, Z = DE.tinta, { INK, mix, box, circ, ell, poly, line, txt, glow, P, FOE, COLS } = F;
const TAU = Math.PI * 2, WALL = 62, clamp = DE.clamp, W = 3300, H = 1500;
/* ---------- plano ---------- r = [x, y, ancho, alto] del piso; st = estación (donde se usa el cuarto) */
const ROOMS = {
  obs: { r: [330, 230, 310, 300], f: '#34487d', w: '#5a75bd', a: '#7fd4ff', st: [470, 440], door: 592 },
  forge: { r: [710, 230, 400, 300], f: '#5d4540', w: '#b86a45', a: '#ffb02e', st: [910, 462], door: 910 },
  react: { r: [1180, 230, 350, 300], f: '#46545f', w: '#7898a3', a: '#ff5d8f', st: [1330, 432], door: 1355 },
  lab: { r: [1600, 230, 460, 300], f: '#c3d3e3', w: '#eef5fb', a: '#29b6f6', st: [1830, 440], door: 1830 },
  gen: { r: [2130, 230, 310, 300], f: '#54406f', w: '#8f63bb', a: '#ff8ad1', st: [2230, 440], door: 2285 },
  tx: { r: [180, 620, 300, 260], f: '#573651', w: '#9c5689', a: '#ff8a4c', st: [330, 775] },
  eter: { r: [1290, 640, 280, 220], f: '#453c78', w: '#6d5cb8', a: '#b388ff', st: [1430, 812] },
  puente: { r: [2580, 560, 480, 380], f: '#303a60', w: '#5b6fae', a: '#ffd23f', st: [2790, 790] },
  antena: { r: [330, 970, 310, 300], f: '#3b5d58', w: '#659c92', a: '#7fd3a8', st: [470, 1180], door: 592 },
  bodega: { r: [710, 970, 350, 300], f: '#66553a', w: '#ad8c50', a: '#f0b435', st: [885, 1130], door: 885 },
  destil: { r: [1130, 970, 320, 300], f: '#36616d', w: '#55a3b3', a: '#47e0ff', st: [1290, 1120], door: 1290 },
  cryo: { r: [1520, 970, 420, 300], f: '#a4c2d6', w: '#d5e9f4', a: '#4fc3f7', st: [1730, 1130], door: 1730 },
  cult: { r: [2010, 970, 320, 300], f: '#4f6b43', w: '#79b062', a: '#b6f25c', st: [2170, 1140], door: 2170 },
  camarote: { r: [2400, 970, 270, 270], f: '#8a5b43', w: '#cb966b', a: '#ffd9a0', st: [2500, 1120], door: 2460 },
  jardin: { r: [2600, 200, 420, 280], f: '#4a6b3a', w: '#6fae7a', a: '#8ce08a', st: [2790, 400], hall: [2760, 470, 96, 100] },
  grav: { r: [2740, 1030, 340, 270], f: '#3b3560', w: '#7a6ac0', a: '#ffc75a', st: [2908, 1180], hall: [2860, 930, 96, 110] },
  telar: { r: [52, 1010, 226, 236], f: '#4b3350', w: '#a5606a', a: '#ff9a7a', st: [165, 1178], hall: [196, 870, 76, 150] }
};
const IDS = Object.keys(ROOMS), COR = [540, 690, 1980, 120], CF = '#77819d', CW = '#a3aecb';
const HALL = [[COR, CF, CW], [[480, 700, 60, 100], CF, CW], [[2520, 700, 60, 100], CF, CW]];
const DOORS = []; IDS.forEach(id => { const q = ROOMS[id]; if (q.hall) HALL.push([q.hall, CF, CW]); if (q.door) { const top = q.r[1] < 600; HALL.push([top ? [q.door - 48, 520, 96, 180] : [q.door - 48, 800, 96, 180], CF, CW]); DOORS.push({ id, x: q.door, y: top ? 628 : 908, o: 0 }); } });
const FLOORS = [...HALL, ...IDS.map(id => [ROOMS[id].r, ROOMS[id].f, ROOMS[id].w, id])];
/* muebles: [tipo, x, y de la base, opciones] */
const PROPS = [
  ['telescopio', 350, 380], ['mapa', 480, 340], ['maceta', 598, 292], ['consola', 340, 512, { a: '#7fd4ff' }],
  ['anillo', 805, 428], ['tubo', 722, 300, { k: 3 }], ['tubo', 722, 420, { k: 0 }], ['consola', 1005, 300, { c: '#a5644a', a: '#f0b435' }], ['cajas', 1026, 500, { t: 'He' }],
  ['tanque', 1200, 390], ['tanque', 1385, 390], ['consola', 1192, 512, { c: '#6b8792', a: '#ff5d8f' }], ['maceta', 1488, 510],
  ['holo', 1785, 392], ['mesa', 1618, 350], ['mesa', 1890, 350], ['mesa', 1618, 500], ['mesa', 1890, 500], ['estante', 1636, 262, { c: '#9db4cc', k: 2 }], ['estante', 1908, 262, { c: '#9db4cc', k: 5 }],
  ['adn', 2150, 380], ['adn', 2340, 380], ['micro', 2146, 510], ['micro', 2332, 510],
  ['tele', 262, 662], ['camara', 200, 770], ['sofa', 268, 862], ['maceta', 432, 672],
  ['eter', 1372, 770],
  ['timon', 2985, 880], ['asiento', 2905, 700], ['asiento', 2905, 850], ['mapa', 2725, 730, { brid: 1 }], ['consola', 2600, 610, { a: '#ffd23f' }], ['consola', 2720, 610, { a: '#47e0ff' }], ['consola', 2600, 924, { a: '#ff5d8f' }], ['consola', 2730, 924],
  ['radar', 416, 1130], ['consola', 340, 1252, { c: '#4e8379', a: '#7fd3a8' }], ['cajas', 556, 1258, { t: 'TV' }], ['consola', 346, 1010, { c: '#4e8379', a: '#f0b435' }],
  ['estante', 720, 1004, { k: 1 }], ['estante', 940, 1004, { k: 3 }], ['cajas', 722, 1256, { t: 'Fe' }], ['cajas', 976, 1256, { t: 'Au' }], ['estante', 830, 1262, { k: 4 }],
  ['columna', 1146, 1090, { k: 0 }], ['columna', 1350, 1090, { k: 3 }], ['mesa', 1146, 1250], ['tubo', 1392, 1252, { k: 1 }],
  ['capsula', 1540, 1080], ['capsula', 1612, 1080], ['capsula', 1790, 1080], ['capsula', 1862, 1080], ['capsula', 1540, 1256], ['capsula', 1612, 1256], ['capsula', 1862, 1256], ['capsula', 1786, 1256, { open: 1 }],
  ['planta', 2024, 1050], ['planta', 2196, 1050, { k: 1 }], ['domo', 2028, 1230], ['planta', 2200, 1254, { k: 3 }],
  ['ceiba', 2740, 330], ['planta', 2620, 270], ['planta', 2900, 270, { k: 2 }], ['planta', 2620, 460, { k: 3 }], ['maceta', 2975, 330], ['maceta', 2975, 460],
  ['brujula', 2862, 1130], ['mapa', 2756, 1090], ['consola', 2752, 1284, { c: '#5a4f94', a: '#ffc75a' }], ['consola', 2965, 1284, { c: '#5a4f94', a: '#7af0ff' }], ['cajas', 3010, 1090, { t: '10' }],
  ['telar', 58, 1118], ['consola', 62, 1236, { c: '#7a4a5a', a: '#ff9a7a' }], ['cajas', 226, 1236, { t: 'n+1' }],
  ['cama', 2412, 1226], ['ropero', 2562, 1004], ['maceta', 2628, 1226], ['maceta', 2408, 1006],
  ['maceta', 700, 716], ['maceta', 1660, 716], ['cajas', 2330, 806, { t: 'N₂' }], ['maceta', 1110, 806]
].map(([t, x, y, p]) => ({ t, x, y, p: p || {}, m: P[t] }));
/* ---------- terreno ---------- */
const G = 20, GW = Math.ceil(W / G), GH = Math.ceil(H / G), grid = new Uint8Array(GW * GH);
const inFloor = (x, y) => FLOORS.some(([r]) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]);
const roomAt = (x, y) => IDS.find(id => { const r = ROOMS[id].r; return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; });
const hitProp = (x, y, m) => PROPS.some(q => x > q.x - m && x < q.x + q.m.w + m && y > q.y - q.m.d - m * .5 && y < q.y + m * .8);
let LOCK = {};
const shut = (x, y) => DOORS.some(d => LOCK[d.id] && Math.abs(x - d.x) < 60 && Math.abs(y - d.y) < 24);
const free = (x, y, r) => inFloor(x - r, y - 4) && inFloor(x + r, y - 4) && inFloor(x, y + 6) && inFloor(x, y - 8) && inFloor(x - r, y + 5) && inFloor(x + r, y + 5) && !hitProp(x, y, r) && !shut(x, y);
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) grid[j * GW + i] = free(i * G + 10, j * G + 10, 15) ? 1 : 0;
const cell = (x, y) => clamp(y / G | 0, 0, GH - 1) * GW + clamp(x / G | 0, 0, GW - 1), cx = k => (k % GW) * G + 10, cy = k => (k / GW | 0) * G + 10;
const open = k => grid[k] && !shut(cx(k), cy(k));
const near = (x, y) => { let b = -1, bd = 1e9; for (let r = 0; r < 9 && b < 0; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const a = (x / G | 0) + i, c = (y / G | 0) + j; if (a < 0 || c < 0 || a >= GW || c >= GH) continue; const k = c * GW + a; if (open(k)) { const d = Math.hypot(cx(k) - x, cy(k) - y); if (d < bd) { bd = d; b = k; } } } return b; };
/* distancias desde un punto (una sola ola sirve para caminar solo y para que los invasores te sigan) */
function flood(x, y) {
  const D = new Int32Array(GW * GH).fill(-1), s = near(x, y); if (s < 0) return D; const q = new Int32Array(GW * GH); let a = 0, b = 0; q[b++] = s; D[s] = 0;
  while (a < b) { const k = q[a++], i = k % GW; for (const n of [i > 0 ? k - 1 : -1, i < GW - 1 ? k + 1 : -1, k - GW, k + GW]) if (n >= 0 && n < D.length && D[n] < 0 && open(n)) { D[n] = D[k] + 1; q[b++] = n; } }
  return D;
}
function path(x0, y0, x1, y1) {
  const D = flood(x1, y1); let k = near(x0, y0); if (k < 0 || D[k] < 0) return null; const out = [];
  while (D[k] > 0) { const i = k % GW; let b = k; for (const n of [k - GW - 1, k - GW + 1, k + GW - 1, k + GW + 1, k - 1, k + 1, k - GW, k + GW]) { if (n < 0 || n >= D.length || D[n] < 0 || Math.abs(n % GW - i) > 1) continue; const dg = (n % GW !== i) && ((n / GW | 0) !== (k / GW | 0)); if (dg && !(open(k + (n % GW - i)) && open(((n / GW | 0)) * GW + i))) continue; if (D[n] < D[b]) b = n; } if (b === k) break; k = b; out.push([cx(k), cy(k)]); }
  out.push([x1, y1]); return out;
}
/* ---------- estado ---------- */
const me = { x: 1730, y: 1130, vx: 0, vy: 0, dir: 'd', ph: 0, mov: 0, path: null, then: null };
const pet = { x: 1780, y: 1210, dir: 1, m: 0 };
const cam = { x: 1815, y: 1150, z: 1, tz: 1, mode: 1 };
let VM = { locks: {}, crew: [], next: null }, cv = null, c = null, mini = null, VW = 800, VH = 450, DPR = 1, T = 0, acts = {}, NEAR = null, FXS = [], TX = [], ORBS = [], INV = null, SHAKE = 0, FADE = 0;
const look = () => DE.CH.look(), eq = () => (DE.k.S().eq || {});
/* ---------- fondo: espacio ---------- */
const SKY = (() => { const r = DE.mulberry(11), a = []; for (let i = 0; i < 230; i++) a.push([r(), r(), .5 + r() * 1.9, .12 + r() * .5, r()]); return a; })();
function sky(x) {
  x.fillStyle = '#111d30'; x.fillRect(0, 0, VW, VH); const px = -cam.x * cam.z * .05, py = -cam.y * cam.z * .05;
  [[.8, .95, .8, '#27325c'], [.24, .12, .62, '#1c4a58']].forEach(q => { x.fillStyle = Z.tone(x, 'punto', q[3], .62); x.beginPath(); x.arc(VW * q[0] + px, VH * q[1] + py, VH * q[2], 0, TAU); x.fill(); }); // nebulosas de trama
  const R = VH * .3, X = VW * .92 + px * 1.6, Y = VH * .3 + py * 1.4; circ(x, X, Y, R, '#ef8a5a', 0); x.save(); x.beginPath(); x.arc(X, Y, R, 0, TAU); x.clip(); [[-.5, '#f6ab74'], [-.1, '#d9703f'], [.35, '#f3a066']].forEach(([k, q]) => { x.fillStyle = q; x.fillRect(X - R, Y + R * k, 2 * R, R * .2); }); x.save(); x.translate(X, Y); x.fillStyle = Z.tone(x, 'punto', 'rgba(18,18,31,.5)', .5); x.beginPath(); x.arc(R * .35, R * .2, R, 0, TAU); x.fill(); x.restore(); circ(x, X + R * .5, Y + R * .3, R * 1.15, null, R * .62, 'rgba(14,12,46,.55)'); x.restore(); ell(x, X, Y, R * 1.65, R * .3, null, R * .07, 'rgba(255,226,190,.55)', -.25);
  SKY.forEach(s => { const X1 = ((s[0] * VW * 1.2 - T * 14 * s[3] - cam.x * cam.z * s[3] * .3) % (VW + 20) + VW + 20) % (VW + 20) - 10, Y1 = ((s[1] * VH - cam.y * cam.z * s[3] * .3) % VH + VH) % VH; x.globalAlpha = s[4] > .85 ? .5 + .5 * Math.sin(T * 3 + s[0] * 40) : .75; x.fillStyle = s[4] > .7 ? '#a8e6ff' : s[4] < .12 ? '#ffc9a0' : '#fff'; x.fillRect(X1, Y1, s[2], s[2]); }); x.globalAlpha = 1;
}
/* ---------- nave fija (en caché por cuadros) ---------- */
const HULLS = { titan: ['#8fa0c4', '#5d6c94', '#f0b435'], coral: ['#ff8b74', '#c2503f', '#fff0d8'], selva: ['#6fc08a', '#3d7f5a', '#ffe14f'], noche: ['#4a4f86', '#2b2f5a', '#47e0ff'], cafe: ['#c99a6b', '#8a5f3c', '#fff3dc'], oro: ['#ffd564', '#c98f1c', '#e24f5f'], eterna: ['#eef3ff', '#a9b6dc', '#b388ff'], corteza: ['#a87c55', '#6a4a30', '#7ac95a'], nadir: ['#6a5ab0', '#3a2f70', '#7af0ff'], remiendo: ['#d98a72', '#8a4a4a', '#ffe0a8'], primas: ['#5aa868', '#2f6a44', '#e8505f'], faro: ['#f4ead0', '#c23b4a', '#ffe14f'], manana: ['#ffc7a0', '#c9788a', '#fff3c4'] };
function hullPath(x, k) { x.beginPath(); x.moveTo(170 - k, 580 - k); x.quadraticCurveTo(180, 170 - k, 330, 140 - k); x.lineTo(2440, 140 - k); x.quadraticCurveTo(2500, 88 - k, 2600, 86 - k); x.lineTo(2990, 86 - k); x.quadraticCurveTo(3100 + k, 100 - k, 3108 + k, 330); x.quadraticCurveTo(3120 + k, 470, 3190 + k, 750); x.quadraticCurveTo(3150 + k, 960, 3150 + k, 1100); x.lineTo(3146 + k, 1290); x.quadraticCurveTo(3130 + k, 1384 + k, 3030, 1386 + k); x.lineTo(2740, 1386 + k); x.quadraticCurveTo(2660, 1380 + k, 2600, 1345 + k); x.lineTo(330, 1350 + k); x.quadraticCurveTo(180, 1330 + k, 170 - k, 920 + k); x.closePath(); }
function drawStatic(x, X, Y, Wd, Hd) {
  const vis = r => r[0] - 90 < X + Wd && r[0] + r[2] + 90 > X && r[1] - 150 < Y + Hd && r[1] + r[3] + 90 > Y, h = HULLS[eq().hull] || HULLS.titan;
  [[70, 620], [70, 800]].forEach(([a, b]) => { poly(x, [[a + 110, b - 20], [a, b - 46], [a, b + 106], [a + 110, b + 80]], '#5b6688', 6); poly(x, [[a + 28, b - 38], [a + 48, b - 34], [a + 48, b + 94], [a + 28, b + 98]], h[2], 4); });
  [[1, 150], [-1, 1342]].forEach(([s, b]) => { poly(x, [[420, b], [560, b - 92 * s], [980, b - 92 * s], [1150, b]], h[1], 7); poly(x, [[600, b - 74 * s], [940, b - 74 * s], [985, b - 50 * s], [565, b - 50 * s]], h[2], 4); });
  box(x, 20, 900, 300, 384, 34, h[1], 9); line(x, [[34, 960], [34, 1230]], h[2], 8); [930, 1262].forEach(b => circ(x, 48, b, 5, h[2], 2.5)); // el Telar va acoplado por fuera
  hullPath(x, 0); F.fs(x, h[0], 9); x.save(); hullPath(x, 0); x.clip();
  x.fillStyle = h[1]; x.fillRect(0, 1290, 3300, 90); x.globalAlpha = .4; x.fillStyle = '#fff'; x.fillRect(150, 140, 2400, 14); x.globalAlpha = .5; x.strokeStyle = h[1]; x.lineWidth = 3; for (let i = 260; i < 3200; i += 230) { x.beginPath(); x.moveTo(i, 100); x.lineTo(i, 1400); x.stroke(); } x.globalAlpha = 1;
  for (let i = 0; i < 11; i++) if (i !== 5) { circ(x, 430 + i * 200, 174, 5, h[1], 2.5); circ(x, 430 + i * 200, 1316, 5, h[2], 2.5); } x.restore();
  txt(x, 'OUROBOROS', 1400, 1322, 46, h[0]); txt(x, 'N° 118', 1660, 1324, 28, h[2]);
  x.beginPath(); x.moveTo(3078, 610); x.quadraticCurveTo(3168, 700, 3168, 750); x.quadraticCurveTo(3168, 800, 3078, 890); x.closePath(); F.fs(x, '#a5dcd6', 7); line(x, [[3096, 660], [3130, 712]], '#fff', 9);
  const FL = FLOORS.filter(q => vis(q[0]));
  FL.forEach(([r]) => box(x, r[0] - 22, r[1] - WALL - 22, r[2] + 44, r[3] + WALL + 44, 14, INK, 0));
  FL.forEach(([r, , w]) => box(x, r[0] - 16, r[1] - WALL - 16, r[2] + 32, r[3] + WALL + 32, 10, mix(w, .22), 0));
  FL.forEach(([r, , w, id]) => { x.fillStyle = INK; x.fillRect(r[0] - 3, r[1] - WALL - 3, r[2] + 6, r[3] + WALL + 6); x.fillStyle = w; x.fillRect(r[0], r[1] - WALL, r[2], WALL); x.fillStyle = mix(w, .2); x.fillRect(r[0], r[1] - WALL, r[2], 9); x.fillStyle = mix(w, -.3); x.fillRect(r[0], r[1] - 13, r[2], 13); x.strokeStyle = mix(w, -.18); x.lineWidth = 2; for (let i = r[0] + 60; i < r[0] + r[2] - 20; i += 60) { x.beginPath(); x.moveTo(i, r[1] - WALL + 9); x.lineTo(i, r[1] - 13); x.stroke(); }
    if (id) wallArt(x, id, r); });
  FL.forEach(([r, f, , id], n) => {
    x.fillStyle = f; x.fillRect(r[0], r[1], r[2], r[3]); x.save(); x.beginPath(); x.rect(r[0], r[1], r[2], r[3]); x.clip();
    const s = id === 'camarote' ? 22 : id ? 52 : 60; x.strokeStyle = mix(f, -.14); x.lineWidth = 2;
    if (id === 'camarote') for (let j = 0, i = r[1]; i < r[1] + r[3]; i += s, j++) { x.beginPath(); x.moveTo(r[0], i); x.lineTo(r[0] + r[2], i); x.stroke(); for (let k = r[0] + (j % 3) * 40; k < r[0] + r[2]; k += 120) { x.beginPath(); x.moveTo(k, i); x.lineTo(k, i + s); x.stroke(); } }
    else { for (let i = 0; i * s < r[2]; i++) for (let j = 0; j * s < r[3]; j++) if ((i * 7 + j * 11 + i * j) % 5 === 0) { x.fillStyle = mix(f, (i + j) % 2 ? .06 : -.05); x.fillRect(r[0] + i * s, r[1] + j * s, s, s); } x.beginPath(); for (let i = r[0] + s; i < r[0] + r[2]; i += s) { x.moveTo(i, r[1]); x.lineTo(i, r[1] + r[3]); } for (let i = r[1] + s; i < r[1] + r[3]; i += s) { x.moveTo(r[0], i); x.lineTo(r[0] + r[2], i); } x.stroke(); }
    x.globalAlpha = .34; x.fillStyle = Z.tone(x, 'raya', INK, .36); if (id) { x.beginPath(); x.moveTo(r[0], r[1]); x.lineTo(r[0] + r[2], r[1]); x.lineTo(r[0] + r[2], r[1] + 13); x.lineTo(r[0] + 40, r[1] + 26); x.lineTo(r[0] + 15, r[1] + r[3]); x.lineTo(r[0], r[1] + r[3]); x.fill(); }
    x.globalAlpha = .1; x.fillStyle = Z.tone(x, Z.PRINT[Z.season() - 1][3], INK, .5); x.beginPath(); x.moveTo(r[0] + r[2], r[1] + r[3] * .25); x.lineTo(r[0] + r[2], r[1] + r[3]); x.lineTo(r[0] + r[2] * .2, r[1] + r[3]); x.fill(); x.globalAlpha = 1;
    if (n === 0 || r === COR) { for (let i = COR[0] + 20; i < COR[0] + COR[2]; i += 88) { x.fillStyle = '#ffd23f'; x.fillRect(i, 746, 46, 7); } } x.restore();
    if (id) floorArt(x, id, r); if (id) Z.frame(x, [[r[0] - 2, r[1] - WALL - 2], [r[0] + r[2] + 2, r[1] - WALL - 2], [r[0] + r[2] + 2, r[1] + r[3] + 2], [r[0] - 2, r[1] + r[3] + 2]], 8, INK, n);
  });
}
function wallArt(x, id, r) {
  const a = ROOMS[id].a, y = r[1] - WALL, nm = DE.i18n.t(DE.ship.ROOM[id].n).toUpperCase(); x.font = '25px Titulos,Signos,"Arial Narrow",sans-serif'; const w = x.measureText(nm).width + 26, q = ROOMS[id].door && r[1] > 900 ? r[0] + (ROOMS[id].door - r[0] > r[2] / 2 ? 18 : r[2] - w - 18) : r[0] + r[2] / 2 - w / 2;
  box(x, q, y + 14, w, 32, 6, INK, 0); box(x, q + 3, y + 17, w - 6, 26, 4, a, 0); txt(x, nm, q + w / 2, y + 31, 23, INK);
  const win = (X, W1) => { box(x, X, y + 11, W1, 36, 9, '#0d1438', 3.5); for (let i = 0; i < 7; i++) { x.fillStyle = '#fff'; x.fillRect(X + 8 + (i * 29) % (W1 - 16), y + 17 + (i * 11) % 24, 2.2, 2.2); } line(x, [[X + 9, y + 18], [X + 16, y + 18]], '#a5dcd6', 3); };
  if (id === 'obs') { win(r[0] + 14, 66); win(r[0] + 226, 66); } if (id === 'puente') { win(r[0] + 20, 110); win(r[0] + 340, 110); } if (id === 'jardin') { win(r[0] + 14, 90); win(r[0] + 316, 90); } if (id === 'grav') win(r[0] + 240, 86); if (id === 'camarote') win(r[0] + 14, 56); if (id === 'antena') win(r[0] + 14, 60);
  if (id === 'lab') [[24, 'H₂O'], [386, 'CO₂']].forEach(([d, s]) => { box(x, r[0] + d, y + 14, 52, 30, 5, '#fff', 2.5); txt(x, s, r[0] + d + 26, y + 30, 17, '#2b6cb0'); });
  if (id === 'forge') [30, 316].forEach(d => { for (let i = 0; i < 4; i++) poly(x, [[r[0] + d + i * 14, y + 42], [r[0] + d + 8 + i * 14, y + 42], [r[0] + d + 16 + i * 14, y + 18], [r[0] + d + 8 + i * 14, y + 18]], i % 2 ? '#f0b435' : INK, 0); });
  if (id === 'gen') { txt(x, 'A·T', r[0] + 44, y + 31, 22, '#ffd0ee'); txt(x, 'G·C', r[0] + 268, y + 31, 22, '#c9f4ff'); }
}
function floorArt(x, id, r) {
  const a = ROOMS[id].a, [sx, sy] = ROOMS[id].st; x.save(); x.globalAlpha = .9; ell(x, sx, sy, 38, 19, null, 5, a); x.globalAlpha = .25; ell(x, sx, sy, 38, 19, a, 0); x.restore();
  if (id === 'cryo') { x.save(); x.globalAlpha = .5; box(x, 1690, 1000, 80, 190, 10, '#7fb0cc', 0); x.restore(); }
  if (id === 'camarote') { ell(x, 2510, 1120, 96, 46, '#c2503f', 3); ell(x, 2510, 1120, 74, 33, null, 4, '#ffd9a0'); ell(x, sx, sy, 38, 19, null, 5, a); }
  if (id === 'eter') { x.save(); x.globalAlpha = .55; ell(x, 1430, 748, 116, 62, null, 4, a); for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; circ(x, 1430 + 116 * Math.cos(q), 748 + 62 * Math.sin(q), 5, a, 0); } x.restore(); }
  if (id === 'jardin') { x.save(); x.globalAlpha = .5; for (let i = 0; i < 26; i++) ell(x, r[0] + 20 + i * 97 % (r[2] - 40), r[1] + 24 + i * 61 % (r[3] - 40), 15, 5, i % 2 ? '#6fae4a' : '#3a5a2e', 0); x.restore(); }
  if (id === 'grav') { x.save(); x.globalAlpha = .5; [70, 105, 140].forEach((q, i) => { ell(x, 2908, 1165, q, q * .5, null, 3, a); circ(x, 2908 + q * Math.cos(i * 2 + 1), 1165 + q * .5 * Math.sin(i * 2 + 1), 7, ['#e2703a', '#7af0ff', '#8ce08a'][i], 2); }); x.restore(); }
  if (id === 'puente') { x.save(); x.globalAlpha = .4; for (let i = 0; i < 5; i++) poly(x, [[2640 + i * 50, 690], [2660 + i * 50, 710], [2640 + i * 50, 730]], a, 0); x.restore(); }
}
const CH = 420, chunks = new Map(), sprites = new Map(); let KS = 1, KT = 0;
const flush = () => { chunks.clear(); sprites.clear(); };
function canvas(w, h) { const q = document.createElement('canvas'); q.width = Math.max(1, Math.ceil(w)); q.height = Math.max(1, Math.ceil(h)); return q; }
function chunk(i, j) {
  const k = i + ',' + j; let q = chunks.get(k); if (q && q.s === KS) { q.t = T; return q; }
  if (q && KT > 0) return q; // mientras se hace zoom se usa la versión anterior
  if (budget-- <= 0 && q) return q; const cn = canvas((CH + 2) * KS, (CH + 2) * KS), x = cn.getContext('2d'); x.scale(KS, KS); x.translate(-i * CH + 1, -j * CH + 1); drawStatic(x, i * CH - 1, j * CH - 1, CH + 2, CH + 2); q = { cn, s: KS, t: T }; chunks.set(k, q);
  if (chunks.size > 60) { let o = null, ot = 1e9; chunks.forEach((v, n) => { if (v.t < ot) { ot = v.t; o = n; } }); chunks.delete(o); } return q;
}
let budget = 3;
function sprite(q, id) { const k = q.t + JSON.stringify(q.p); let s = sprites.get(k); if (s && (s.s === KS || KT > 0)) return s; const w = q.m.w + 60, h = q.m.d + q.m.h + 110, cn = canvas(w * KS, h * KS), x = cn.getContext('2d'); x.scale(KS, KS); x.translate(30, h - 14); q.m.s(x, q.p); x.setTransform(1, 0, 0, 1, 0, 0); x.scale(KS, KS); Z.shade(x, w, h); s = { cn, s: KS, w, h }; sprites.set(k, s); return s; }
/* ---------- invasión: neutraliza cada familia con su opuesto ---------- */
const AMMO = [['base', 'Base', 'OH⁻', '#6f8dff'], ['acido', 'Ácido', 'H⁺', '#9be83a'], ['red', 'Reductor', 'e⁻', '#c7a6dc'], ['oxi', 'Oxidante', '⊕', '#ff8a3c']];
function defend(o) { INV = { n: o.n || 8, types: o.types || ['acido', 'base'], boss: o.boss || 0, born: 0, dead: 0, foes: [], shots: [], hp: 5, inm: 1.5, wait: 1.2, am: 0, cd: 0, cb: o.cb, D: null, dt: 0, t: 0, speed: o.speed || 88 }; me.path = null; me.then = null; acts.invUI && acts.invUI(INV); }
function endInv(ok) { const v = INV; if (!v) return; INV = null; acts.invUI && acts.invUI(null); v.cb && v.cb(ok, v); }
function spawnFoe(boss) { const v = INV; for (let q = 0; q < 60; q++) { const r = FLOORS[Math.random() * FLOORS.length | 0], x = r[0][0] + 30 + Math.random() * (r[0][2] - 60), y = r[0][1] + 30 + Math.random() * (r[0][3] - 60), d = Math.hypot(x - me.x, y - me.y); if (d < 300 || d > 900 || !free(x, y, 18) || (r[3] && LOCK[r[3]])) continue; const k = v.types[Math.random() * v.types.length | 0]; v.foes.push({ x, y, k, hp: boss ? 10 : 1, boss, sp: v.speed * (boss ? .75 : .85 + Math.random() * .4), hit: 0, dx: 0, dy: 0, r: Math.random() * 9 }); v.born++; burst(x, y - 20, FOE[k].c, 14); return; } v.born++; v.foes.push({ x: 1430, y: 830, k: v.types[0], hp: 1, sp: v.speed, hit: 0, dx: 0, dy: 0, r: 0 }); }
function shoot() {
  const v = INV; if (!v || v.cd > 0) return; let b = null, bd = 560; const need = AMMO[v.am][0]; v.foes.forEach(f => { const d = Math.hypot(f.x - me.x, f.y - me.y) - (FOE[f.k].by === need ? 160 : 0); if (d < bd) { bd = d; b = f; } });
  let ax = { l: -1, r: 1 }[me.dir] || 0, ay = { u: -1, d: 1 }[me.dir] || 0; if (b) { const d = Math.hypot(b.x - me.x, b.y - me.y) || 1; ax = (b.x - me.x) / d; ay = (b.y - me.y) / d; me.dir = Math.abs(ax) > Math.abs(ay) ? (ax < 0 ? 'l' : 'r') : ay < 0 ? 'u' : 'd'; }
  v.cd = .28; v.shots.push({ x: me.x + ax * 20, y: me.y - 22 + ay * 10, vx: ax * 640, vy: ay * 640, k: need, c: AMMO[v.am][3], t: .95 }); DE.k.sfx('tap');
}
function stepInv(dt) {
  const v = INV; v.t += dt; v.cd -= dt; v.inm -= dt; v.wait -= dt; v.dt -= dt; if (v.dt <= 0) { v.dt = .35; v.D = flood(me.x, me.y); }
  if (fire) shoot();
  const total = v.n + (v.boss ? 1 : 0); if (v.wait <= 0 && v.born < total && v.foes.length < 6) { spawnFoe(v.boss && v.born === total - 1); v.wait = Math.max(.7, 1.7 - v.born * .05); }
  v.foes.forEach(f => { f.hit -= dt; const k = near(f.x, f.y), D = v.D; let tx = me.x, ty = me.y; if (k >= 0 && D && D[k] > 1) { let b = k; const i = k % GW; for (const n of [k - 1, k + 1, k - GW, k + GW]) if (n >= 0 && n < D.length && D[n] >= 0 && Math.abs(n % GW - i) < 2 && D[n] < D[b]) b = n; tx = cx(b); ty = cy(b); } const d = Math.hypot(tx - f.x, ty - f.y) || 1; f.dx = (me.x - f.x) / 200; f.dy = (me.y - f.y) / 200; f.dx = clamp(f.dx, -1, 1); f.dy = clamp(f.dy, -1, 1); let mx = (tx - f.x) / d, my = (ty - f.y) / d; v.foes.forEach(g => { if (g !== f) { const q = Math.hypot(f.x - g.x, f.y - g.y); if (q < 36 && q > 0) { mx += (f.x - g.x) / q * .7; my += (f.y - g.y) / q * .7; } } }); const sp = f.sp * (f.mad ? 1.35 : 1) * dt, nx = f.x + mx * sp, ny = f.y + my * sp; if (inFloor(nx, f.y)) f.x = nx; if (inFloor(f.x, ny)) f.y = ny;
    if (Math.hypot(f.x - me.x, f.y - me.y) < (f.boss ? 42 : 27) && v.inm <= 0) { v.hp--; v.inm = 1.3; SHAKE = .4; DE.k.sfx('boom'); DE.k.vib(60); burst(me.x, me.y - 30, '#ff5d6e', 16); acts.invUI && acts.invUI(v); } });
  v.shots.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.t -= dt; if (!inFloor(s.x, s.y + 22)) { s.t = 0; burst(s.x, s.y, s.c, 5); } v.foes.forEach(f => { if (s.t <= 0 || f.hp <= 0 || Math.hypot(f.x - s.x, f.y - 20 - s.y) > (f.boss ? 44 : 25)) return; s.t = 0; const q = FOE[f.k];
      if (q.by === s.k) { f.hp--; f.hit = .2; burst(f.x, f.y - 20, q.c, 12); DE.k.sfx('hit'); if (f.hp <= 0) { v.dead++; burst(f.x, f.y - 20, '#fff', 22); TX.push({ x: f.x, y: f.y - 58, t: .55, s: Z.word(v.dead % 3), c: '#fff', pow: q.c }, { x: f.x, y: f.y - 104, t: 1.5, s: q.msg, c: '#fff' }); DE.k.sfx('ok'); acts.invUI && acts.invUI(v); } else if (f.boss && f.hp % 3 === 0) { f.k = v.types[(v.types.indexOf(f.k) + 1) % v.types.length]; TX.push({ x: f.x, y: f.y - 90, t: 1.4, s: '¡Cambió a ' + FOE[f.k].n + '!', c: FOE[f.k].c }); } }
      else { f.mad = 1; TX.push({ x: f.x, y: f.y - 50, t: 1, s: 'No reacciona', c: '#ffb0b8' }); DE.k.sfx('bad'); } }); });
  v.shots = v.shots.filter(s => s.t > 0); v.foes = v.foes.filter(f => f.hp > 0);
  if (v.hp <= 0) return endInv(false); if (v.dead >= total) endInv(true);
}
const burst = (x, y, col, n) => { for (let i = 0; i < n && FXS.length < 260; i++) { const a = Math.random() * TAU, s = 40 + Math.random() * 170; FXS.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: .35 + Math.random() * .45, c: col, r: 2 + Math.random() * 4 }); } };
const TRAIL = { letras: ['#7bd34f', '#ff8a4c', '#47b0e0', '#ffcf4a'], espuma: ['#e8fbff', '#9fe0ea', '#5ab0d8'], tinta: ['#3a3a7a', '#7a62d0', '#c9b8ff'], hebra: ['#ff7f6b', '#ffb09a', '#ffd6a8'], polen: ['#ffe14f', '#ffc02e', '#fff6b0'], tiza: ['#ffffff', '#c9d8e8', '#ffd0d8'], chispas: ['#f0b435', '#ff8a4c'], burbujas: ['#a5dcd6', '#dff6ff'], hojas: ['#7bd34f', '#b6f25c'], electrones: ['#47e0ff', '#fff'], petalos: ['#ff8ad1', '#ffd0ee'], cosmos: ['#b388ff', '#47e0ff', '#ff5d8f', '#f0b435'] };
/* ---------- entrada ---------- */
const keys = new Set(), stick = { id: null, x: 0, y: 0, ox: 0, oy: 0, px: 0, py: 0, on: 0, t: 0 }, pts = new Map(); let pinch = 0, fire = false, padA = false;
const s2w = (x, y) => [(x - VW / 2) / cam.z + cam.x, (y - VH / 2) / cam.z + cam.y];
function bind() {
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { const [x, y] = pos(e); pts.set(e.pointerId, [x, y]); try { cv.setPointerCapture(e.pointerId); } catch (q) { } if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; stick.id = null; stick.on = 0; } else if (stick.id === null) Object.assign(stick, { id: e.pointerId, ox: x, oy: y, px: x, py: y, x: 0, y: 0, on: 0, t: performance.now() }); });
  cv.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; const [x, y] = pos(e); pts.set(e.pointerId, [x, y]); if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; setZoom(cam.tz * d / pinch); pinch = d; return; } if (e.pointerId !== stick.id) return; const R = 52; let dx = x - stick.ox, dy = y - stick.oy; const d = Math.hypot(dx, dy); if (!stick.on && d < 12) return; stick.on = 1; me.path = null; if (d > R) { stick.ox += dx * (1 - R / d); stick.oy += dy * (1 - R / d); dx = x - stick.ox; dy = y - stick.oy; } stick.px = x; stick.py = y; stick.x = dx / R; stick.y = dy / R; });
  const up = e => { if (!pts.delete(e.pointerId)) return; if (e.pointerId !== stick.id) return; const tap = !stick.on && performance.now() - stick.t < 450 && e.type === 'pointerup'; stick.id = null; stick.on = 0; stick.x = stick.y = 0; if (tap) tapAt(...pos(e)); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); setZoom(cam.tz * Math.exp(-e.deltaY * .0012)); }, { passive: false });
}
document.addEventListener('keydown', e => { if (!running() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (/^(arrow|[wasd]$)/.test(k)) { keys.add(k); me.path = null; e.preventDefault(); } else if (!e.repeat && (k === 'e' || k === ' ' || k === 'enter') && !(k !== 'e' && e.target.tagName === 'BUTTON')) { e.preventDefault(); if (INV) fire = true; else use(); } else if (INV && /^[1-4]$/.test(k)) ammo(+k - 1); else if (k === '+') setZoom(cam.tz * 1.2); else if (k === '-') setZoom(cam.tz / 1.2); });
document.addEventListener('keyup', e => { keys.delete(e.key.toLowerCase()); if (/^( |e|enter)$/i.test(e.key)) fire = false; }); window.addEventListener('blur', () => { keys.clear(); fire = false; });
const ammo = i => { if (INV) { INV.am = i; acts.invUI && acts.invUI(INV); } };
const zs = () => { const b = VH / 620; return [Math.min(VW / 3350, VH / 1500), Math.max(.34, b * .95), Math.max(.6, b * 1.75)]; };
const setZoom = z => { const q = zs(); cam.tz = clamp(z, q[0], q[2] * 1.35); };
const zoomNext = () => { const q = zs(); let i = q.findIndex(z => Math.abs(z - cam.tz) < .06 * z); i = (i + 1) % 3; cam.tz = q[i]; return i; };
function tapAt(x, y) { if (INV) return shoot(); const [X, Y] = s2w(x, y); const cw = CREW().find(q => Math.abs(q.x - X) < 30 && Y > q.y - 90 && Y < q.y + 14); if (cw) return walk(cw.x + 30, cw.y + 14, () => acts.crew(cw.i)); const id = roomAt(X, Y); if (id && Math.hypot(ROOMS[id].st[0] - X, ROOMS[id].st[1] - Y) < 95) return go(id, 1); const d = DOORS.find(q => LOCK[q.id] && Math.abs(q.x - X) < 60 && Math.abs(q.y - Y) < 60) || (id && LOCK[id] && { id }); if (d) return acts.locked(d.id); if (inFloor(X, Y)) walk(X, Y); }
function walk(x, y, then) { me.path = path(me.x, me.y, x, y); me.then = then || null; if (!me.path) { me.then = null; return false; } return true; }
function go(id, openIt) { if (LOCK[id]) { acts.locked(id); return false; } const [x, y] = ROOMS[id].st; if (roomAt(me.x, me.y) === id && Math.hypot(me.x - x, me.y - y) < 50) { if (openIt) acts.use(id); return true; } return walk(x, y, openIt ? () => acts.use(id) : null); }
function use() { if (!NEAR) return false; if (NEAR.crew != null) acts.crew(NEAR.crew); else acts.use(NEAR.id); return true; }
/* ---------- tripulación ---------- */
const SPOT = [['forge', 760, 500], ['bodega', 790, 1090], ['gen', 2300, 470], ['cult', 2290, 1160], ['obs', 610, 470], ['puente', 2690, 830], ['antena', 610, 1070]];
const CREW = () => (VM.crew || []).map(q => { const s = SPOT[q.i] || SPOT[0]; return Object.assign({}, q, { x: s[1] + Math.sin(T * .35 + q.i * 2) * 14, y: s[2] }); });
/* ---------- paso ---------- */
function step(dt) {
  T += dt; if (KT > 0) KT -= dt; let mx = 0, my = 0;
  if (keys.has('arrowleft') || keys.has('a')) mx--; if (keys.has('arrowright') || keys.has('d')) mx++; if (keys.has('arrowup') || keys.has('w')) my--; if (keys.has('arrowdown') || keys.has('s')) my++;
  if (stick.on) { mx = stick.x; my = stick.y; }
  try { const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (g) { const z = v => Math.abs(v) < .16 ? 0 : v, a = g.buttons[0] && g.buttons[0].pressed; if (z(g.axes[0]) || z(g.axes[1])) { mx = z(g.axes[0]); my = z(g.axes[1]); me.path = null; } if (INV) fire = a; else if (a && !padA) use(); padA = a; } } catch (e) { }
  let m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; m = 1; }
  if (!m && me.path) { const p = me.path[0], d = Math.hypot(p[0] - me.x, p[1] - me.y); if (d < 9 || (me.path.length > 1 && d < 16)) { me.path.shift(); if (!me.path.length) { me.path = null; const f = me.then; me.then = null; f && f(); } } else { mx = (p[0] - me.x) / d; my = (p[1] - me.y) / d; m = 1; } me.stk = (me.stk || 0) + dt; if (Math.hypot(me.x - (me.lx || 0), me.y - (me.ly || 0)) > 6) { me.stk = 0; me.lx = me.x; me.ly = me.y; } else if (me.stk > .7 && me.path) { const q = me.path[0]; if (q) { me.x = q[0]; me.y = q[1]; } me.stk = 0; } }
  const sp = 235, k = 1 - Math.exp(-dt * 14); me.vx += (mx * sp - me.vx) * k; me.vy += (my * sp * .9 - me.vy) * k; const nx = me.x + me.vx * dt, ny = me.y + me.vy * dt; if (free(nx, me.y, 12)) me.x = nx; else me.vx = 0; if (free(me.x, ny, 12)) me.y = ny; else me.vy = 0; if (!free(me.x, me.y, 8)) { const q = near(me.x, me.y); if (q >= 0) { me.x += (cx(q) - me.x) * .2; me.y += (cy(q) - me.y) * .2; } }
  me.mov = Math.hypot(me.vx, me.vy) > 24; if (me.mov) { me.ph += dt * 11; if (m) me.dir = Math.abs(mx) > Math.abs(my) * .9 ? (mx < 0 ? 'l' : 'r') : my < 0 ? 'u' : 'd'; const tr = TRAIL[eq().trail]; if (tr && Math.random() < dt * 26) FXS.push({ x: me.x + (Math.random() - .5) * 18, y: me.y - Math.random() * 14, vx: (Math.random() - .5) * 20, vy: -18 - Math.random() * 20, t: .5 + Math.random() * .5, c: tr[Math.random() * tr.length | 0], r: 2.5 + Math.random() * 3.5, soft: 1 }); }
  const pd = Math.hypot(me.x - pet.x, me.y - pet.y); pet.m = pd > 52; if (pd > 300) { pet.x = me.x - 30; pet.y = me.y; } else if (pet.m) { const s = Math.min(1, dt * 3.4); pet.dir = me.x < pet.x ? -1 : 1; pet.x += (me.x - pet.x) * s; pet.y += (me.y + 4 - pet.y) * s; }
  DOORS.forEach(d => { const n = !LOCK[d.id] && Math.hypot(me.x - d.x, me.y - d.y) < 105; d.o += ((n ? 1 : 0) - d.o) * (1 - Math.exp(-dt * 11)); });
  if (!INV) { while (ORBS.length < 7) { const r = FLOORS[Math.random() * FLOORS.length | 0], x = r[0][0] + 26 + Math.random() * (r[0][2] - 52), y = r[0][1] + 26 + Math.random() * (r[0][3] - 52); if ((r[3] && LOCK[r[3]]) || !free(x, y, 16)) { if (Math.random() < .02) break; continue; } ORBS.push({ x, y, c: COLS[Math.random() * 6 | 0], w: ORBS.w ? T + 14 + Math.random() * 25 : 0 }); } ORBS.w = 1; ORBS = Object.assign(ORBS.filter(o => { if (T > o.w && Math.hypot(o.x - me.x, o.y - me.y) < 30) { burst(o.x, o.y - 12, o.c, 10); acts.orb && acts.orb(); return false; } return true; }), { w: 1 }); }
  if (INV) stepInv(dt);
  FXS.forEach(f => { f.t -= dt; f.x += f.vx * dt; f.y += f.vy * dt; if (!f.soft) { f.vx *= .94; f.vy *= .94; } }); FXS = FXS.filter(f => f.t > 0); TX.forEach(f => { f.t -= dt; f.y -= 26 * dt; }); TX = TX.filter(f => f.t > 0); SHAKE = Math.max(0, SHAKE - dt);
  const far = cam.tz < zs()[1] * .72, ck = 1 - Math.exp(-dt * 6), tx = far ? cam.x + (clamp(me.x, VW / 2 / cam.z - 20, W - VW / 2 / cam.z + 20) - cam.x) : me.x + me.vx * .28, ty = far ? me.y : me.y - 34 + me.vy * .2; cam.x += (tx - cam.x) * ck; cam.y += (ty - cam.y) * ck; const oz = cam.z; cam.z += (cam.tz - cam.z) * (1 - Math.exp(-dt * 7)); if (VW / cam.z > W) cam.x += (W / 2 - 20 - cam.x) * ck; if (VH / cam.z > H) cam.y += (750 - cam.y) * ck; if (Math.abs(cam.z - oz) > .0015 * cam.z) KT = .15;
  if (KT <= 0) KS = Math.min(2.4, Math.max(.5, Math.round(cam.z * DPR * 8) / 8 || .5));
  let b = null, bd = 74; if (!INV) { IDS.forEach(id => { const s = ROOMS[id].st, d = Math.hypot(me.x - s[0], me.y - s[1]); if (d < bd) { bd = d; b = { id }; } }); CREW().forEach(q => { const d = Math.hypot(me.x - q.x, me.y - q.y); if (d < Math.min(bd, 58)) { bd = d; b = { crew: q.i, n: q.n }; } }); }
  const kk = b ? (b.id || 'c' + b.crew) : ''; if (kk !== (NEAR ? NEAR.k : '')) { NEAR = b ? Object.assign(b, { k: kk }) : null; acts.near && acts.near(NEAR); }
}
/* ---------- dibujo ---------- */
function door(x, d) { const L = LOCK[d.id], o = d.o, y = d.y; x.save(); x.beginPath(); x.rect(d.x - 48, y - 66, 96, 74); x.clip(); [-1, 1].forEach(s => { const X = d.x + (s < 0 ? -48 : 0) + s * o * 46; box(x, X, y - 60, 48, 64, 4, L ? '#56607e' : '#dfe6f4', 3.5); box(x, X + (s < 0 ? 33 : 5), y - 40, 10, 24, 3, L ? '#ff5d6e' : ROOMS[d.id].a, 2.5); }); x.restore(); box(x, d.x - 54, y - 74, 108, 14, 5, mix(CW, -.35), 3.5); circ(x, d.x, y - 67, 4.5, L ? '#ff5d6e' : '#5ef2a2', 2); if (L) { box(x, d.x - 17, y - 42, 34, 28, 6, '#f0b435', 3.5); x.beginPath(); x.arc(d.x, y - 43, 10, Math.PI, 0); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(); circ(x, d.x, y - 29, 4, INK, 0); } }
function draw() {
  const x = c, LZ = !plano && DE.luz.nivel() > 0; Z.live(T); x.setTransform(DPR, 0, 0, DPR, 0, 0); if (LZ) x.clearRect(0, 0, VW, VH); else sky(x); const sh = SHAKE > 0 && DE.k.S().set.shk ? SHAKE * 14 : 0; x.translate(VW / 2 + (Math.random() - .5) * sh, VH / 2 + (Math.random() - .5) * sh); x.scale(cam.z, cam.z); x.translate(-cam.x, -cam.y);
  const X0 = cam.x - VW / 2 / cam.z, Y0 = cam.y - VH / 2 / cam.z, X1 = X0 + VW / cam.z, Y1 = Y0 + VH / cam.z, on = (a, b, m) => a > X0 - m && a < X1 + m && b > Y0 - m && b < Y1 + m * 1.6;
  if (X0 < 120) [650, 830].forEach((y, i) => { const f = 1 + Math.sin(T * 30 + i) * .12; glow(x, 30, y, 150, '#47b6ff', .5); poly(x, [[72, y - 52], [-120 * f, y], [72, y + 52]], '#3d8bff', 0); poly(x, [[72, y - 34], [-60 * f, y], [72, y + 34]], '#a5dcd6', 0); poly(x, [[72, y - 16], [-10 * f, y], [72, y + 16]], '#fff', 0); });
  budget = 3; for (let j = Math.max(0, Math.floor(Y0 / CH)); j <= Math.min(3, Math.floor(Y1 / CH)); j++) for (let i = Math.max(0, Math.floor(X0 / CH)); i <= Math.min(7, Math.floor(X1 / CH)); i++) { const q = chunk(i, j); x.drawImage(q.cn, i * CH - 1, j * CH - 1, CH + 2, CH + 2); }
  // baliza de la próxima misión
  const n = VM.next && !LOCK[VM.next] && ROOMS[VM.next]; if (n && !INV) { const [a, b] = n.st, q = (T * .9) % 1; ell(x, a, b, 40 + q * 26, 20 + q * 13, null, 5 * (1 - q) + .5, '#ffd23f'); }
  if (me.path && me.path.length > 2) { x.save(); x.globalAlpha = .75; x.setLineDash([3, 15]); x.lineDashOffset = -T * 40; line(x, [[me.x, me.y], ...me.path], '#ffd23f', 6); x.restore(); }
  ORBS.forEach(o => { if (T < o.w || !on(o.x, o.y, 40)) return; const y = o.y - 14 + Math.sin(T * 3 + o.x) * 4; ell(x, o.x, o.y, 9, 4, 'rgba(8,8,20,.3)', 0); ell(x, o.x, y, 15, 5, null, 2, '#fff', T % TAU); circ(x, o.x, y, 7, o.c, 2.5); circ(x, o.x - 2, y - 2, 2, '#fff', 0); });
  const L = []; PROPS.forEach(q => { if (!on(q.x + q.m.w / 2, q.y - 40, 190)) return; L.push([q.y, () => { const s = sprite(q); x.save(); x.translate(q.x, q.y); Z.wob(x, q.x); x.drawImage(s.cn, -30, 14 - s.h, s.w, s.h); x.restore(); if (q.m.a) { x.save(); x.translate(q.x, q.y); Z.wob(x, q.x); q.m.a(x, q.t === 'eter' ? { mood: VM.eter } : q.p.brid ? { alert: VM.threat || INV } : q.p, T); x.restore(); } }]); });
  DOORS.forEach(d => { if (on(d.x, d.y, 90)) L.push([d.y + 2, () => door(x, d)]); });
  CREW().forEach(q => { if (on(q.x, q.y, 90)) L.push([q.y, () => { x.save(); x.translate(q.x, q.y); F.person(x, DE.CH.clean(q.look), Math.cos(T * .35 + q.i * 2) > 0 ? 'r' : 'l', T * 6, 0, { t: T, k: q.i, alpha: q.ghost ? .45 + .15 * Math.sin(T * 3 + q.i) : 1, nof: 1 }); if (NEAR && NEAR.crew === q.i) txt(x, q.n, 0, -96, 19, '#fff'); x.restore(); }]); });
  if (eq().pet && F.PET[eq().pet]) L.push([pet.y, () => { x.save(); x.translate(pet.x, pet.y); ell(x, 0, 0, 13, 5, 'rgba(8,8,20,.3)', 0); x.scale(pet.dir, 1); F.PET[eq().pet](x, T, pet.m); x.restore(); }]);
  L.push([me.y, () => { if (INV && INV.inm > 0 && Math.sin(T * 40) > .2) return; x.save(); x.translate(me.x, me.y); x.scale(1.06, 1.06); F.person(x, look(), me.dir, me.ph, me.mov, { t: T, k: 7, coat: 1, alpha: VM.fade ? .55 + .2 * Math.sin(T * 2) : 1 }); x.restore(); }]);
  if (INV) INV.foes.forEach(f => L.push([f.y, () => { x.save(); x.translate(f.x, f.y); F.foe(x, f.k, T + f.r, f); x.restore(); }]));
  L.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
  IDS.forEach(id => { if (!LOCK[id]) return; const r = ROOMS[id].r; x.fillStyle = 'rgba(9,10,32,.72)'; x.fillRect(r[0], r[1] - WALL, r[2], r[3] + WALL); box(x, r[0] + r[2] / 2 - 90, r[1] + 92, 180, 74, 12, 'rgba(18,18,31,.92)', 3, '#f0b435'); txt(x, DE.ship.ROOM[id].n, r[0] + r[2] / 2, r[1] + 116, 26, '#fff'); txt(x, LOCK[id], r[0] + r[2] / 2, r[1] + 145, 17, '#f0b435'); });
  if (INV) INV.shots.forEach(s => { circ(x, s.x, s.y, 9, s.c, 3); circ(x, s.x - 2, s.y - 3, 3, '#fff', 0); });
  FXS.forEach(f => { x.globalAlpha = Math.min(1, f.t * 3); circ(x, f.x, f.y, f.r * Math.min(1, f.t * 2.5), f.c, 0); }); x.globalAlpha = 1;
  if (n && !INV) { const [a, b] = n.st, y = b - 118 + Math.sin(T * 4) * 7; if (Math.hypot(me.x - a, me.y - b) > 60) { poly(x, [[a - 17, y - 14], [a + 17, y - 14], [a, y + 11]], '#ffd23f', 4); box(x, a - 13, y - 48, 26, 28, 7, '#ffd23f', 4); txt(x, '!', a, y - 33, 24, INK); } }
  TX.forEach(f => { x.globalAlpha = Math.min(1, f.t * 2); if (f.pow) { Z.star(x, f.x, f.y, 46, f.pow, F.beat() + 1, 5); } x.font = '22px Titulos,Signos,sans-serif'; x.textAlign = 'center'; x.lineWidth = 6; x.strokeStyle = INK; const s = DE.i18n.t(f.s); x.strokeText(s, f.x, f.y); x.fillStyle = f.c; x.fillText(s, f.x, f.y); }); x.globalAlpha = 1;
  x.setTransform(DPR, 0, 0, DPR, 0, 0);
  // flecha hacia la misión si está fuera de la pantalla
  const arrow = (wx, wy, col) => { const a = (wx - cam.x) * cam.z + VW / 2, b = (wy - 30 - cam.y) * cam.z + VH / 2; if (a > 30 && a < VW - 30 && b > 40 && b < VH - 40) return; const g = Math.atan2(b - VH / 2, a - VW / 2), R = Math.min(VW / 2 - 60, 230), Q = Math.min(VH / 2 - 60, 170); x.save(); x.translate(VW / 2 + Math.cos(g) * R, VH / 2 + Math.sin(g) * Q); x.rotate(g); poly(x, [[-9, -13], [15, 0], [-9, 13], [-4, 0]], col, 3.5); x.restore(); };
  if (n && !INV) arrow(n.st[0], n.st[1], '#ffd23f'); if (INV) { INV.foes.forEach(f => arrow(f.x, f.y, FOE[f.k].c)); const a = .16 + .1 * Math.sin(T * 5), g = x.createRadialGradient(VW / 2, VH / 2, VH * .35, VW / 2, VH / 2, VW * .62); g.addColorStop(0, 'rgba(255,60,80,0)'); g.addColorStop(1, `rgba(255,60,80,${a})`); x.fillStyle = g; x.fillRect(0, 0, VW, VH); }
  if (stick.on) { x.globalAlpha = .55; circ(x, stick.ox, stick.oy, 52, 'rgba(255,255,255,.12)', 3, '#fff'); circ(x, stick.px, stick.py, 24, '#fff', 0); x.globalAlpha = 1; }
  if (LZ && !luzNave(on)) { plano = 1; draw(); plano = 0; }
}
/* lo que la luz necesita saber del cuadro: quién está de pie y qué alumbra */
let plano = 0;
function luzNave(on) {
  const g = [[me.x, me.y, 24]]; if (eq().pet) g.push([pet.x, pet.y, 14]); CREW().forEach(q => on(q.x, q.y, 100) && g.push([q.x, q.y, 24])); if (INV) INV.foes.forEach(f => on(f.x, f.y, 60) && g.push([f.x, f.y, f.boss ? 40 : 22]));
  const l = INV ? INV.shots.map(s => [s.x, s.y, s.c, 1.5]) : []; l.push([me.x, me.y - 30, '#ffd9a0', .34]); ORBS.forEach(o => T >= o.w && on(o.x, o.y, 60) && l.push([o.x, o.y - 14, o.c, .7]));
  return DE.luz.nave(cv, { W, H, WALL, FLOORS, PROPS, ROOMS, sprite, mix }, { cx: cam.x, cy: cam.y, z: cam.z, dpr: DPR, T, gente: g, luces: l, rojo: !!INV });
}
/* minimapa: colores y letrero de cada cuarto; sirve también de mapa grande */
function drawMini(cn, big) {
  const w = cn.clientWidth || 180, h = cn.clientHeight || 84, d = Math.min(2, window.devicePixelRatio || 1); if (cn.width !== Math.round(w * d)) { cn.width = Math.round(w * d); cn.height = Math.round(h * d); } const x = cn.getContext('2d'), s = Math.min(w / 3200, h / 1400); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.translate((w - 3200 * s) / 2, (h - 1400 * s) / 2); x.scale(s, s); x.translate(-60, -40); const hu = HULLS[eq().hull] || HULLS.titan;
  hullPath(x, 0); F.fs(x, mix(hu[1], -.45), 5 / s, hu[0]); HALL.forEach(([r]) => { x.fillStyle = '#98a3c4'; x.fillRect(...r); });
  IDS.forEach(id => { const r = ROOMS[id].r, k = LOCK[id], nx = VM.next === id; x.fillStyle = k ? '#33385a' : nx && Math.sin(T * 6) > 0 ? '#fff' : ROOMS[id].a; F.rr(x, r[0], r[1] - 40, r[2], r[3] + 40, 24); x.fill(); if (big) { txt(x, DE.ship.ROOM[id].n, r[0] + r[2] / 2, r[1] + r[3] / 2 - 46, 62, k ? '#8f97c2' : INK); x.font = '40px Signos,Cuerpo,sans-serif'; x.fillText(k ? '🔒' : DE.ship.ROOM[id].ic, r[0] + r[2] / 2, r[1] + r[3] / 2 + 34); } else { x.font = '120px Signos,Cuerpo,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = k ? '#6a7099' : INK; x.fillText(k ? '·' : DE.ship.ROOM[id].ic, r[0] + r[2] / 2, r[1] + r[3] / 2 - 10); } });
  if (INV) INV.foes.forEach(f => circ(x, f.x, f.y, 34, '#ff3d55', 0)); circ(x, me.x, me.y, 7 / s, INK, 0); circ(x, me.x, me.y, 4.6 / s, '#ff3d7a', 0);
}
let mt = 0; const running = () => !!cv && document.body.classList.contains('hub') && !document.getElementById('cover') && !document.getElementById('story') && document.getElementById('ov').hidden && !document.querySelector('.fullov:not([hidden])');
function size() { if (!cv) return; const r = cv.parentNode.getBoundingClientRect(); if (!r.width) return; const w = Math.round(r.width), h = Math.round(r.height), d = DE.set.dpr(); if (w === VW && h === VH && d === DPR && cv.width === Math.round(w * d)) return; const oh = VH, k = zs().findIndex(z => Math.abs(z - cam.tz) < .06 * z); VW = w; VH = h; DPR = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.width = w + 'px'; cv.style.height = h + 'px'; if (first || k >= 0) cam.tz = zs()[first ? 1 : k]; else setZoom(cam.tz * h / (oh || h)); /* un zoom hecho con los dedos se conserva */ if (first) { cam.z = cam.tz; first = 0; } KT = 0; }
let first = 1;
DE.world = {
  ROOMS, AMMO, HULLS, TRAIL, IDS,
  mount(el, a) { cv = el; c = cv.getContext('2d'); acts = a; bind(); size(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(flush); },
  set(vm) { VM = vm; LOCK = vm.locks || {}; }, flush, size, go, use, walk, ammo, shoot, zoomNext, setZoom, defend, endInv, burst, me, cam,
  fire: v => { fire = v; }, inv: () => INV, near: () => NEAR, room: () => roomAt(me.x, me.y), path, free, tele: id => { const s = ROOMS[id].st; me.x = s[0]; me.y = s[1]; cam.x = me.x; cam.y = me.y; me.path = null; me.then = null; }, step, drawMini,
  frame(dt) { if (!cv || !document.body.classList.contains('hub')) return; size(); if (running()) step(dt); else { keys.clear(); fire = false; } if (document.getElementById('story')) return; if (document.getElementById('cover')) { T += dt; draw(); return; } draw(); mt -= dt; const m = document.getElementById('mini'); if (mt <= 0 && m) { mt = .12; drawMini(m); } }
};
})();
