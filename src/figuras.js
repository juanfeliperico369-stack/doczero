/* ============================================================
   DOC ELEMENT · FIGURAS (v4): todo lo que se dibuja dentro de la nave
   Vector 2D en canvas, vista cenital 3/4: contorno de tinta grueso, dos tonos y una luz arriba a la izquierda.
   Arte original por código: personajes con cara, pelo y matraz (no son «tripulantes» de otros juegos).
   ============================================================ */
'use strict';
(function () {
const INK = '#12121f', PI = Math.PI, TAU = PI * 2;
const mix = (h, k) => { const n = parseInt(h.slice(1), 16), t = k < 0 ? 0 : 255, a = Math.abs(k); return '#' + [16, 8, 0].map(s => Math.round(((n >> s) & 255) + (t - ((n >> s) & 255)) * a).toString(16).padStart(2, '0')).join(''); };
const rr = (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
/* plumilla: la línea engorda en una diagonal y adelgaza en la otra; con «Tinta viva» cambia un poco cinco veces por segundo */
let BEAT = 0, NK = .4, NI = [1, 0]; const nib = b => { BEAT = b; NK = .4 + (b ? Math.sin(b * 2.3) * .1 : 0); const d = 1 - NK * NK; NI = [1 / d, -NK / d]; }; nib(0);
const fs = (c, f, lw, s) => { if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.lineWidth = lw * 1.06; c.strokeStyle = s || INK; if (lw > 1.6) { c.transform(1, NK, NK, 1, 0, 0); c.stroke(); c.transform(NI[0], NI[1], NI[1], NI[0], 0, 0); } else c.stroke(); } };
const box = (c, x, y, w, h, r, f, lw = 3, s) => { rr(c, x, y, w, h, r); fs(c, f, lw, s); };
const circ = (c, x, y, r, f, lw = 3, s) => { c.beginPath(); c.arc(x, y, r, 0, TAU); fs(c, f, lw, s); };
const ell = (c, x, y, a, b, f, lw = 3, s, rot = 0) => { c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); fs(c, f, lw, s); };
const poly = (c, p, f, lw = 3, s, open) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (!open) c.closePath(); fs(c, f, lw, s); };
const line = (c, p, s, lw) => { c.lineCap = c.lineJoin = 'round'; poly(c, p, null, lw, s, 1); };
const txt = (c, s, x, y, z, f, al = 'center') => { c.font = z + 'px Titulos,Signos,"Arial Narrow",sans-serif'; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = f; c.fillText(DE.i18n.t(s), x, y); };
const glow = (c, x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha *= a; c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
/* mueble básico: cara de arriba + frente; (x, y) = esquina inferior izquierda de la base, w ancho, d fondo, h alto */
function crate(c, x, y, w, d, h, col, r = 5) {
  box(c, x, y - h - d, w, h + d, r, mix(col, -.28)); box(c, x, y - h - d, w, d, r, col); rr(c, x + 4, y - h - d + 4, w - 8, 4, 2); fs(c, mix(col, .35)); }
const screen = (c, x, y, w, h, col) => { box(c, x, y, w, h, 4, '#0b1626'); c.save(); c.globalAlpha = .9; line(c, [[x + 5, y + h * .65], [x + w * .3, y + h * .65], [x + w * .42, y + h * .25], [x + w * .55, y + h * .8], [x + w * .68, y + h * .5], [x + w - 5, y + h * .5]], col, 2); c.restore(); };
const bottle = (c, x, y, s, col) => { box(c, x - 2.5 * s, y - 15 * s, 5 * s, 7 * s, 1.5, '#dff3ff', 2); c.beginPath(); c.moveTo(x - 2.5 * s, y - 9 * s); c.lineTo(x - 7 * s, y - 2 * s); c.quadraticCurveTo(x - 8 * s, y, x - 5 * s, y); c.lineTo(x + 5 * s, y); c.quadraticCurveTo(x + 8 * s, y, x + 7 * s, y - 2 * s); c.lineTo(x + 2.5 * s, y - 9 * s); c.closePath(); fs(c, col, 2); };
const jar = (c, x, y, col) => { box(c, x, y - 16, 12, 16, 3, col, 2); box(c, x + 1, y - 19, 10, 4, 1, '#e8eef6', 1.5); rr(c, x + 2.5, y - 13, 2.5, 9, 1); fs(c, 'rgba(255,255,255,.6)'); };
const COLS = ['#ff5d8f', '#47e0ff', '#5ef2a2', '#f0b435', '#b388ff', '#ff8a4c'];
/* ---------- muebles: s = parte fija (se guarda en caché) · a = parte animada · (0,0) = base inferior izquierda ---------- */
const P = {
  consola: { w: 96, d: 26, h: 26, s(c, p) { crate(c, 0, 0, 96, 26, 26, p.c || '#5b6a94'); screen(c, 10, -72, 34, 26, p.a || '#5ef2a2'); screen(c, 50, -72, 36, 26, '#f0b435'); for (let i = 0; i < 6; i++) circ(c, 14 + i * 14, -14, 4, COLS[i], 2); } },
  mesa: { w: 150, d: 34, h: 22, s(c, p) { crate(c, 0, 0, 150, 34, 22, '#f4f8fc'); bottle(c, 24, -36, 1.3, '#ff5d8f'); bottle(c, 50, -32, 1, '#47e0ff'); [78, 90, 102].forEach((x, i) => { box(c, x, -60, 7, 26, 3, COLS[i + 2], 2); }); box(c, 73, -46, 42, 6, 2, '#8d99b5', 2); circ(c, 132, -40, 9, '#5ef2a2', 2); circ(c, 132, -40, 4, '#e9fff4', 0); } },
  estante: { w: 110, d: 20, h: 74, s(c, p) { box(c, 0, -94, 110, 94, 5, p.c || '#7d5a35'); [-64, -34, -6].forEach((y, k) => { box(c, 6, y - 24, 98, 24, 2, '#241a2c', 2); for (let i = 0; i < 7; i++) if ((i * 7 + k * 3 + (p.k || 0)) % 5) jar(c, 10 + i * 13.4, y, COLS[(i + k * 2 + (p.k || 0)) % 6]); }); } },
  cajas: { w: 74, d: 40, h: 30, s(c, p) { crate(c, 0, 0, 44, 30, 30, '#c98a3f'); line(c, [[6, -26], [38, -4]], '#8a5a22', 3); line(c, [[38, -26], [6, -4]], '#8a5a22', 3); crate(c, 34, 0, 40, 26, 24, '#b5763a'); crate(c, 12, -40, 38, 22, 24, '#d99b4c'); txt(c, p.t || 'O₂', 54, -12, 15, INK); } },
  anillo: { w: 210, d: 118, h: 26, round: 1, s(c) { ell(c, 105, -46, 104, 58, '#2a2430', 4); ell(c, 105, -72, 104, 58, '#d9743a', 4); ell(c, 105, -72, 92, 49, '#f2a154', 3); ell(c, 105, -72, 62, 31, '#3b2430', 3); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, x = 105 + 78 * Math.cos(a), y = -72 + 40 * Math.sin(a); box(c, x - 9, y - 7, 18, 14, 4, i % 2 ? '#5b6a94' : '#8d99b5', 2.5); } ell(c, 105, -72, 40, 20, '#1b1020', 3); },
    a(c, p, t) { for (let i = 0; i < 2; i++) { const a = t * 3.2 + i * PI; circ(c, 105 + 78 * Math.cos(a), -72 + 40 * Math.sin(a), 7, i ? '#ff5d8f' : '#47e0ff', 2); } const s = 1 + Math.sin(t * 5) * .12; glow(c, 105, -84, 74 * s, '#ffb02e', .75); circ(c, 105, -84, 15 * s, '#ffd86b', 3); circ(c, 101, -88, 5 * s, '#fff', 0); } },
  tanque: { w: 120, d: 60, h: 90, round: 1, s(c) { ell(c, 60, -22, 60, 26, '#3b4656', 4); box(c, 2, -118, 116, 98, 20, '#7f9aa6', 4); box(c, 14, -106, 92, 74, 14, '#27323f', 3); ell(c, 60, -118, 58, 22, '#a9c3cc', 4); ell(c, 60, -120, 26, 10, '#5a6f79', 3); box(c, 44, -164, 32, 44, 6, '#8ea9b3', 3); box(c, 40, -142, 40, 8, 3, '#f0b435', 2.5); },
    a(c, p, t) { c.save(); rr(c, 16, -104, 88, 70, 12); c.clip(); c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(10, -30); for (let x = 10; x <= 110; x += 10) c.lineTo(x, -78 + Math.sin(x * .09 + t * 3) * 4); c.lineTo(110, -30); c.fill(); for (let i = 0; i < 7; i++) { const y = -34 - ((t * 26 + i * 13) % 46); circ(c, 24 + (i * 29) % 74, y, 2.5 + i % 3, 'rgba(255,255,255,.65)', 0); } c.restore(); c.save(); c.globalAlpha = .35; rr(c, 24, -100, 9, 56, 5); fs(c, '#fff'); c.restore(); } },
  holo: { w: 90, d: 44, h: 14, round: 1, s(c) { ell(c, 45, -18, 45, 21, '#33406b', 4); ell(c, 45, -28, 45, 21, '#6d83c9', 4); ell(c, 45, -28, 30, 13, '#1a2350', 3); },
    a(c, p, t) { c.save(); c.globalAlpha = .28; poly(c, [[17, -30], [73, -30], [90, -120], [0, -120]], '#47e0ff', 0); c.restore(); const b = Math.sin(t * 2) * 4, w = Math.cos(t * 1.2); line(c, [[45 - 28 * w, -74 + b], [45, -92 + b], [45 + 28 * w, -74 + b]], '#dff6ff', 5); circ(c, 45 - 28 * w, -72 + b, 9, '#f4f8fc', 3); circ(c, 45 + 28 * w, -72 + b, 9, '#f4f8fc', 3); circ(c, 45, -93 + b, 15, '#ff5d6e', 3); circ(c, 40, -98 + b, 4, 'rgba(255,255,255,.7)', 0); } },
  adn: { w: 80, d: 44, h: 120, round: 1, s(c) { ell(c, 40, -18, 40, 19, '#55386f', 4); box(c, 4, -148, 72, 128, 24, '#2a1b40', 4); ell(c, 40, -24, 34, 13, '#8f63bb', 3); ell(c, 40, -146, 34, 13, '#c39be6', 4); },
    a(c, p, t) { for (let i = 0; i < 12; i++) { const y = -36 - i * 8.6, a = t * 1.6 + i * .55, x = Math.sin(a) * 21; line(c, [[40 - x, y], [40 + x, y]], COLS[i % 4], 2.5); circ(c, 40 - x, y, 4.4, '#ff8ad1', 1.5); circ(c, 40 + x, y, 4.4, '#47e0ff', 1.5); } c.save(); c.globalAlpha = .25; rr(c, 12, -140, 9, 104, 5); fs(c, '#fff'); c.restore(); } },
  micro: { w: 100, d: 28, h: 24, s(c) { crate(c, 0, 0, 100, 28, 24, '#a488c9'); box(c, 16, -56, 34, 7, 3, '#2b2440', 2.5); poly(c, [[24, -56], [24, -84], [34, -92], [40, -86], [32, -78], [32, -56]], '#e8eef6', 3); box(c, 30, -100, 12, 20, 4, '#5b6a94', 2.5); [66, 80].forEach((x, i) => jar(c, x, -38, COLS[i + 3])); } },
  telescopio: { w: 110, d: 50, h: 40, round: 1, s(c) { ell(c, 55, -20, 44, 21, '#33406b', 4); poly(c, [[36, -26], [74, -26], [62, -64], [48, -64]], '#8d99b5', 4); c.save(); c.translate(55, -72); c.rotate(-.62); box(c, -26, -19, 96, 38, 9, '#e8eef6', 4); box(c, 58, -24, 18, 48, 6, '#f0b435', 4); box(c, -46, -12, 24, 24, 5, '#5b6a94', 4); rr(c, -18, -13, 70, 7, 3); fs(c, '#fff'); c.restore(); circ(c, 55, -66, 9, '#ff5d6e', 3); } },
  asiento: { w: 46, d: 30, h: 20, s(c) { box(c, 4, -26, 38, 26, 8, '#2b3350'); box(c, 0, -62, 20, 48, 9, '#e24f5f', 3.5); box(c, 14, -36, 30, 16, 7, '#ff7482', 3); } },
  timon: { w: 40, d: 210, h: 22, s(c) { box(c, 0, -232, 40, 232, 12, '#33406b', 4); box(c, 0, -232, 40, 212, 12, '#5b6fae', 4); for (let i = 0; i < 6; i++) { box(c, 7, -222 + i * 33, 26, 18, 4, '#0b1626', 2.5); line(c, [[11, -211 + i * 33], [18, -216 + i * 33], [28, -209 + i * 33]], COLS[i], 2); circ(c, 13, -198 + i * 33, 3.4, COLS[(i + 2) % 6], 1.5); circ(c, 25, -198 + i * 33, 3.4, COLS[(i + 4) % 6], 1.5); } } },
  capsula: { w: 58, d: 34, h: 74, s(c, p) { box(c, 0, -108, 58, 108, 24, '#7fa3ba', 4); box(c, 7, -100, 44, 84, 19, p.open ? '#16283a' : '#8fdcf5', 3); if (!p.open) { c.save(); c.globalAlpha = .55; circ(c, 29, -74, 10, '#3c6e8c', 0); box(c, 17, -64, 24, 38, 9, '#3c6e8c', 0); c.restore(); } line(c, [[14, -84], [14, -40]], 'rgba(255,255,255,.75)', 4); box(c, 18, -13, 22, 8, 3, p.open ? '#5ef2a2' : '#f0b435', 2.5); } },
  planta: { w: 120, d: 34, h: 16, s(c, p) { crate(c, 0, 0, 120, 34, 16, '#8a5a3a'); box(c, 6, -46, 108, 24, 4, '#3c2a22', 2.5); for (let i = 0; i < 5; i++) { const x = 18 + i * 21, h = 20 + (i * 13 + (p.k || 0) * 7) % 16; line(c, [[x, -34], [x, -34 - h]], '#3f7d34', 4); ell(c, x - 8, -34 - h * .6, 9, 5, '#7bd34f', 2.5, INK, .5); ell(c, x + 8, -34 - h * .75, 9, 5, '#9be86a', 2.5, INK, -.5); if ((i + (p.k || 0)) % 2) circ(c, x, -36 - h, 6, COLS[(i + 3) % 6], 2.5); } } },
  domo: { w: 110, d: 54, h: 50, round: 1, s(c) { ell(c, 55, -26, 55, 26, '#5b4030', 4); ell(c, 55, -32, 47, 20, '#4b7a34', 3); [[36, -40, 13], [62, -52, 18], [80, -38, 11]].forEach(q => { circ(c, q[0], q[1], q[2], '#7bd34f', 3); circ(c, q[0] - 4, q[1] - 4, q[2] * .35, '#c4f59b', 0); }); c.beginPath(); c.ellipse(55, -30, 52, 58, 0, PI, TAU); c.closePath(); c.globalAlpha = .28; fs(c, '#c9f5ff'); c.globalAlpha = 1; c.lineWidth = 3; c.strokeStyle = '#e8fbff'; c.stroke(); } },
  columna: { w: 64, d: 30, h: 100, s(c, p) { box(c, 0, -130, 64, 130, 10, '#4f8794', 4); [0, 1, 2].forEach(i => { box(c, 9, -120 + i * 36, 46, 28, 5, '#12303a', 2.5); rr(c, 11, -106 + i * 36, 42, 12, 3); fs(c, COLS[(i + (p.k || 0)) % 6]); }); line(c, [[64, -112], [80, -112], [80, -40], [64, -40]], INK, 11); line(c, [[64, -112], [80, -112], [80, -40], [64, -40]], '#c6e6ec', 5); } },
  cama: { w: 130, d: 60, h: 12, s(c) { box(c, 0, -76, 130, 76, 10, '#6b4430', 4); box(c, 6, -72, 118, 60, 9, '#f4f8fc', 3); box(c, 12, -66, 32, 46, 9, '#cfe3f2', 3); box(c, 46, -72, 78, 62, 9, '#ff7482', 3); for (let i = 0; i < 3; i++) circ(c, 64 + i * 22, -50 + (i % 2) * 18, 5, '#ffd0d6', 0); } },
  ropero: { w: 92, d: 26, h: 80, s(c) { box(c, 0, -110, 92, 110, 7, '#8a5638', 4); box(c, 6, -102, 38, 92, 4, '#a96c48', 2.5); box(c, 48, -102, 38, 92, 4, '#bfe9ff', 3); line(c, [[56, -94], [70, -70]], '#fff', 4); line(c, [[58, -76], [66, -62]], '#fff', 3); circ(c, 38, -54, 3, '#f0b435', 2); } },
  radar: { w: 110, d: 48, h: 20, round: 1, s(c) { ell(c, 55, -20, 40, 19, '#2f5a53', 4); box(c, 48, -70, 14, 50, 5, '#8fb8b0', 3); },
    a(c, p, t) { c.save(); c.translate(55, -82); c.scale(Math.cos(t * .7) * .55 + .6, 1); c.rotate(-.35); ell(c, 0, 0, 46, 30, '#d9efe9', 4); ell(c, 4, -4, 32, 19, '#a6cfc6', 3); line(c, [[0, 0], [24, -30]], INK, 6); circ(c, 25, -32, 6, '#ff5d6e', 3); c.restore(); for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.beginPath(); c.arc(84, -112, 8 + q * 32, -1.3, .2); c.lineWidth = 3; c.strokeStyle = '#7fd3a8'; c.stroke(); c.restore(); } } },
  camara: { w: 60, d: 26, h: 50, s(c) { line(c, [[30, -44], [10, -2]], INK, 8); line(c, [[30, -44], [50, -2]], INK, 8); line(c, [[30, -44], [10, -2]], '#8d99b5', 3.5); line(c, [[30, -44], [50, -2]], '#8d99b5', 3.5); box(c, 6, -76, 44, 30, 6, '#33406b', 3.5); circ(c, 52, -61, 11, '#0b1626', 3.5); circ(c, 54, -63, 4, '#47e0ff', 0); circ(c, 14, -84, 9, '#5b6a94', 3); circ(c, 34, -85, 9, '#5b6a94', 3); } },
  tele: { w: 130, d: 18, h: 72, s(c) { box(c, 0, -90, 130, 78, 8, '#2a1a2e', 4); box(c, 30, -14, 70, 14, 4, '#5a3a58', 3); },
    a(c, p, t) { box(c, 8, -82, 114, 62, 5, '#ff8a4c', 0); c.save(); rr(c, 8, -82, 114, 62, 5); c.clip(); for (let i = 0; i < 6; i++) { c.fillStyle = COLS[i]; c.fillRect(8 + ((i * 24 + t * 18) % 144) - 16, -82, 13, 62); } circ(c, 65, -50, 19, '#fff', 3); poly(c, [[59, -60], [59, -40], [76, -50]], '#ff5d6e', 2.5); c.restore(); } },
  sofa: { w: 120, d: 40, h: 16, s(c) { box(c, 0, -58, 120, 58, 14, '#7a3f6e', 4); box(c, 12, -36, 46, 30, 8, '#b4649f', 3); box(c, 62, -36, 46, 30, 8, '#b4649f', 3); } },
  eter: { w: 116, d: 66, h: 12, round: 1, s(c) { ell(c, 58, -30, 58, 31, '#2c2350', 4); ell(c, 58, -42, 58, 31, '#7a5fd0', 4); ell(c, 58, -42, 42, 21, '#1c1440', 3); },
    a(c, p, t) { const y = -116 + Math.sin(t * 1.4) * 6, mood = p.mood === 'enojado' ? '#ff5d6e' : '#7ff0ff'; c.save(); c.globalAlpha = .24; poly(c, [[20, -44], [96, -44], [112, -150], [4, -150]], mood, 0); c.restore(); glow(c, 58, y, 90, mood, .35); c.save(); c.translate(58, y); c.rotate(t * .5); c.beginPath(); [[.42, -.76], [1, 0], [.5, .87], [-.5, .87], [-1, 0], [-.5, -.87], [.12, -.87]].forEach((v, i) => i ? c.lineTo(v[0] * 40, v[1] * 40) : c.moveTo(v[0] * 40, v[1] * 40)); c.lineJoin = 'round'; c.lineCap = 'butt'; c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = '#8d76c4'; c.stroke(); c.setLineDash([4, 7]); c.strokeStyle = '#bba8e6'; c.stroke(); c.setLineDash([]); poly(c, [[2, -44], [18, -47], [32, -38], [30, -24], [16, -24], [4, -29]], '#8d76c4', 3); circ(c, 19, -38, 3.4, '#f0b435', 1.5); c.restore(); c.beginPath(); c.moveTo(36, y); c.quadraticCurveTo(58, y - 22, 80, y); c.quadraticCurveTo(58, y + 22, 36, y); fs(c, '#0f0a22', 3.5); const k = Math.sin(t * .37) > .985 ? .1 : 1; ell(c, 58 + Math.sin(t * .8) * 4, y, 8, 8 * k, mood, 0); circ(c, 56 + Math.sin(t * .8) * 4, y - 3 * k, 2.4, '#fff', 0); } },
  mapa: { w: 130, d: 56, h: 22, round: 1, s(c) { ell(c, 65, -28, 65, 28, '#1f2744', 4); ell(c, 65, -46, 65, 28, '#4a5c9c', 4); ell(c, 65, -46, 54, 21, '#0b1230', 3); },
    a(c, p, t) { c.save(); c.beginPath(); c.ellipse(65, -46, 52, 19, 0, 0, TAU); c.clip(); for (let i = 0; i < 14; i++) circ(c, 15 + (i * 37) % 100, -62 + (i * 13) % 32, 1.4, '#fff', 0); c.restore(); ell(c, 65, -46, 38, 13, null, 1.5, '#47e0ff'); const a = t * .8; circ(c, 65 + 38 * Math.cos(a), -46 + 13 * Math.sin(a), 5, '#5ef2a2', 2); circ(c, 65, -48, 9, '#f0b435', 2.5); if (p.alert) { const q = (t * 1.5) % 1; ell(c, 100, -52, 6 + q * 12, 3 + q * 6, null, 2.5, '#ff5d6e'); circ(c, 100, -52, 4, '#ff5d6e', 2); } } },
  ceiba: { w: 100, d: 26, h: 90, s(c) { box(c, 6, -20, 88, 20, 8, '#8a5a34', 3.5); c.save(); c.translate(-20, -146); c.scale(1.45, 1.62); DE.VA.A.arbol(c, '#5aae6a', '#9a7a5a'); c.restore(); [[14, -110], [82, -118], [50, -134]].forEach(q => circ(c, q[0], q[1], 5, '#ffb0d8', 2)); circ(c, 43, -44, 2.6, INK, 0); circ(c, 56, -44, 2.6, INK, 0); } },
  telar: { w: 170, d: 30, h: 96, s(c) { box(c, 2, -12, 166, 12, 4, '#7a4a2e', 3.5); [6, 150].forEach(x => box(c, x, -94, 14, 92, 4, '#b5764a', 3.5)); box(c, 0, -96, 170, 14, 5, '#d99a62', 3.5); for (let i = 0; i < 16; i++) line(c, [[26 + i * 8, -82], [26 + i * 8, -14]], i % 4 === 1 ? '#ffcf8a' : '#f4e6da', 2); [['#ff7f6b', -22], ['#7ad0c0', -30], ['#ff7f6b', -38], ['#ffcf4a', -46]].forEach(([k, y], j) => box(c, 22, y - 6, 128 - j * 14, 8, 2, k, 2)); box(c, 14, -62, 142, 8, 3, '#8a5a3a', 3); poly(c, [[118, -50], [140, -56], [146, -48], [126, -42]], '#5fe0ff', 3); } },
  brujula: { w: 92, d: 26, h: 60, s(c) { box(c, 28, -34, 36, 34, 5, '#5a4f94', 3.5); circ(c, 46, -62, 34, '#d9a04a', 4); circ(c, 46, -62, 26, '#f4ead0', 3); poly(c, [[46, -84], [51, -62], [41, -62]], '#e24f5f', 2); poly(c, [[46, -42], [51, -62], [41, -62]], '#5a7ac0', 2); circ(c, 46, -62, 4, INK, 0); } },
  maceta: { w: 34, d: 20, h: 14, s(c) { [[-9, -44, .5], [9, -46, -.5], [0, -54, 0]].forEach(q => ell(c, 17 + q[0], q[1], 7, 15, '#6fc94a', 2.5, INK, -q[2])); poly(c, [[3, -26], [31, -26], [27, 0], [7, 0]], '#e2734a', 3); } },
  tubo: { w: 40, d: 26, h: 40, s(c, p) { box(c, 0, -66, 40, 66, 9, '#6b7694', 3.5); box(c, 6, -58, 28, 36, 5, '#0b1626', 2.5); rr(c, 9, -44, 22, 20, 3); fs(c, COLS[p.k || 0]); box(c, 10, -15, 20, 7, 3, '#f0b435', 2); } }
};
/* ---------- personajes: origen en los pies; dir d (frente) u (espalda) l r ---------- */
function hat(c, k, up, t) {
  if (k === 'casco') { c.beginPath(); c.arc(0, -56, 20, PI, TAU); c.closePath(); fs(c, '#f0b435', 3); box(c, -23, -59, 46, 7, 3, '#f0a81c', 3); }
  else if (k === 'audifonos') { c.beginPath(); c.arc(0, -52, 21, PI, TAU); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); box(c, -25, -56, 9, 15, 4, '#ff5d8f', 2.5); box(c, 16, -56, 9, 15, 4, '#ff5d8f', 2.5); }
  else if (k === 'corona') { poly(c, [[-16, -66], [-18, -84], [-8, -75], [0, -88], [8, -75], [18, -84], [16, -66]], '#ffd23f', 3); circ(c, 0, -73, 3, '#ff5d6e', 1.5); }
  else if (k === 'sombrero') { ell(c, 0, -65, 32, 9, '#f3e3bd', 3); for (let i = -2; i < 3; i++) line(c, [[i * 11 - 3, -66], [i * 11 + 3, -62]], INK, 2.5); c.beginPath(); c.ellipse(0, -67, 16, 16, 0, PI, TAU); c.closePath(); fs(c, '#f3e3bd', 3); box(c, -16, -73, 32, 6, 1, INK, 0); }
  else if (k === 'antenas') { [-1, 1].forEach(s => { line(c, [[s * 7, -68], [s * 13, -84]], INK, 4); circ(c, s * 13, -86 + Math.sin(t * 5 + s) * 1.5, 5, '#5ef2a2', 2.5); }); }
  else if (k === 'flor') { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; circ(c, 14 + 6 * Math.cos(a), -68 + 6 * Math.sin(a), 4.6, '#ff8ad1', 2); } circ(c, 14, -68, 3.6, '#f0b435', 2); }
  else if (k === 'halo') { ell(c, 0, -84 + Math.sin(t * 2) * 2, 18, 6, null, 7, INK); ell(c, 0, -84 + Math.sin(t * 2) * 2, 18, 6, null, 3.5, '#ffe98a'); }
  else if (k === 'gorro') { c.beginPath(); c.arc(0, -58, 20, PI, TAU); c.closePath(); fs(c, '#e24f5f', 3); box(c, -21, -62, 42, 8, 4, '#fff', 3); circ(c, 0, -80, 6, '#fff', 3); }
  else if (k === 'orbitas') { c.save(); c.translate(0, -56); [-.4, .4].forEach((r, i) => { ell(c, 0, 0, 32, 9, null, 2.5, '#47e0ff', r); const a = t * 3 + i * 2; const x = 32 * Math.cos(a), y = 9 * Math.sin(a); circ(c, x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r), 4, i ? '#ff5d8f' : '#5ef2a2', 2); }); c.restore(); }
}
function hair(c, st, col, up) {
  const hi = mix(col, .28);
  if (st === 'calvo') { ell(c, -6, -66, 6, 3, 'rgba(255,255,255,.35)', 0); return; }
  if (up) { box(c, -19, -72, 38, st === 'largo' ? 44 : 30, 15, col, 3); if (st === 'mono') circ(c, 0, -76, 9, col, 3); if (st === 'tupe' || st === 'cresta') poly(c, [[-8, -70], [-2, -88], [12, -84], [10, -68]], col, 3); if (st === 'rizos') [-15, -5, 5, 15].forEach(x => circ(c, x, -70, 8, col, 3)); if (st === 'trenzas') [-16, 16].forEach(x => { for (let i = 0; i < 3; i++) circ(c, x, -46 + i * 8, 5.5, col, 2.5); }); return; }
  const cap = () => { c.beginPath(); c.moveTo(-19, -50); c.quadraticCurveTo(-22, -75, 0, -75); c.quadraticCurveTo(22, -75, 19, -50); c.quadraticCurveTo(14, -62, 2, -62); c.quadraticCurveTo(-12, -63, -19, -50); c.closePath(); fs(c, col, 3); };
  if (st === 'tupe') { c.beginPath(); c.moveTo(-19, -52); c.quadraticCurveTo(-22, -76, -2, -78); c.quadraticCurveTo(10, -92, 24, -86); c.quadraticCurveTo(18, -80, 20, -68); c.quadraticCurveTo(21, -58, 18, -53); c.quadraticCurveTo(12, -64, 0, -63); c.quadraticCurveTo(-13, -62, -19, -52); c.closePath(); fs(c, col, 3); line(c, [[2, -74], [14, -82]], hi, 3); }
  else if (st === 'corto') { cap(); line(c, [[-9, -70], [2, -72]], hi, 3); }
  else if (st === 'rizos') { [-16, -8, 0, 8, 16].forEach((x, i) => circ(c, x, -68 - (i % 2) * 4, 8.5, col, 3)); [-12, -3, 6].forEach(x => circ(c, x, -72, 2.4, hi, 0)); }
  else if (st === 'largo') cap();
  else if (st === 'mono') { circ(c, 0, -80, 9, col, 3); cap(); }
  else if (st === 'trenzas') { cap(); [-19, 19].forEach(x => { for (let i = 0; i < 3; i++) circ(c, x, -46 + i * 8, 5, col, 2.5); }); }
  else if (st === 'llama') { poly(c, [[-18, -54], [-20, -74], [-11, -70], [-7, -90], [1, -76], [9, -94], [13, -74], [21, -76], [18, -54], [8, -63], [-8, -63]], col, 3); line(c, [[-4, -80], [-1, -70]], hi, 3); }
  else if (st === 'cresta') { poly(c, [[-5, -64], [-8, -90], [0, -84], [7, -92], [6, -64]], col, 3); }
}
function person(c, L, dir, ph, mov, o) {
  o = o || {}; const O = DE.CH.OPT, skin = O.skin.c[L.skin], hc = O.hc.c[L.hc], suit = O.suit.w[L.suit], sl = mix(suit, .22), t = o.t || 0, fl = O.fl.c[L.fl], WH = '#f4f7ff';
  const s = mov ? Math.sin(ph) : 0, bob = mov ? -Math.abs(Math.cos(ph)) * 3 : Math.sin(t * 2.2 + (o.k || 0)) * .9, side = dir === 'l' || dir === 'r', up = dir === 'u';
  c.save(); if (o.alpha != null) c.globalAlpha = o.alpha; ell(c, 0, 0, 20, 8, 'rgba(8,8,20,.35)', 0);
  if (dir === 'l') c.scale(-1, 1);
  const leg = (x, dy, dx) => box(c, x - 6 + dx, -25 + dy, 12, 25, 5, mix(suit, -.25), 3);
  if (side) { leg(-3, -Math.max(0, s) * 4, s * 8); leg(4, -Math.max(0, -s) * 4, -s * 8); } else { leg(-8, -Math.max(0, s) * 6, 0); leg(8, -Math.max(0, -s) * 6, 0); }
  c.translate(0, bob - 8); // proporciones de adulto: piernas largas y cabeza más pequeña que el cuerpo
  const arm = (x, r) => { c.save(); c.translate(x, -35); c.rotate(r); box(c, -5, -3, 10, 23, 5, o.coat ? WH : sl, 3); circ(c, 0, 20, 4.6, skin, 2.5); c.restore(); };
  if (side) arm(-2, s * .8 + .1); else if (up) { arm(-16, .22 + s * .25); arm(16, -.22 + s * .25); }
  if (side) box(c, -21, -41, 13, 24, 5, mix(suit, -.4), 3);
  const hd = f => { c.save(); c.translate(0, -39); c.scale(.84, .84); c.translate(0, 38); f(); c.restore(); };
  if (L.hair === 'largo' && !up) hd(() => box(c, -20, -66, 40, 38, 13, hc, 3));
  box(c, side ? -13 : -15, -41, side ? 26 : 30, 29, 10, suit, 3); rr(c, side ? -8 : -10, -38, 8, 20, 4); fs(c, sl);
  if (up) { box(c, -11, -40, 22, 24, 6, mix(suit, -.4), 3); box(c, -6, -35, 12, 5, 2, '#5ef2a2', 2); } else if (!side) { c.beginPath(); c.arc(0, -29, 5, .5, TAU - .2); c.lineWidth = 2.5; c.strokeStyle = '#7fd3a8'; c.stroke(); }
  rr(c, side ? -13 : -15, -21, side ? 26 : 30, 5, 2); fs(c, INK);
  if (o.coat) { // bata de laboratorio, abierta
    if (up) { box(c, -17, -42, 34, 44, 8, WH, 3); line(c, [[0, -20], [0, 0]], '#b9c4dd', 2.5); line(c, [[-9, -24], [9, -24]], '#b9c4dd', 2.5); }
    else if (side) { box(c, -15, -42, 19, 44, 7, WH, 3); line(c, [[-8, -16], [-1, -16]], '#b9c4dd', 2.5); }
    else { poly(c, [[-6, -42], [-16, -39], [-18, 1], [-6, 2], [-5, -24]], WH, 3); poly(c, [[6, -42], [16, -39], [18, 1], [6, 2], [5, -24]], WH, 3); line(c, [[9, -13], [14, -13]], '#b9c4dd', 2.5); line(c, [[-14, -13], [-9, -13]], '#b9c4dd', 2.5); }
  }
  if (!up) { c.save(); c.globalAlpha = .5; const q = side ? 0 : 3; [0, 1, 2, 3].forEach(i => line(c, [[q + 11, -36 + i * 5], [q + 5 + i, -31 + i * 5]], INK, 1.5)); c.restore(); }
  if (L.acc === 'bufanda') { box(c, -15, -43, 30, 9, 4, '#f0b435', 3); if (!up) box(c, 3, -37, 8, 17, 3, '#f0b435', 3); }
  // cabeza
  hd(() => {
  box(c, -18, -72, 36, 34, 15, skin, 3);
  if (!up) { const fx = side ? 6 : 0, blink = Math.sin(t * 1.7 + (o.k || 0) * 3) > .985;
    const eye = x => blink ? line(c, [[x - 3, -53], [x + 3, -53]], INK, 2.5) : (ell(c, x, -53, 3.4, 5, INK, 0), circ(c, x + 1, -55, 1.4, '#fff', 0));
    if (side) { eye(5); eye(14); } else { eye(-7); eye(7); }
    if (L.eyes === 'visor') { rr(c, fx + 1, -59, side ? 13 : 16, 12, 5); fs(c, 'rgba(71,224,255,.75)', 2.5); line(c, [[fx + 5, -56], [fx + 9, -56]], '#fff', 2); }
    else if (L.eyes === 'gafas') { circ(c, fx - 7 + (side ? 5 : 0), -53, 7, 'rgba(255,255,255,.18)', 2.5); circ(c, fx + 7, -53, 7, 'rgba(255,255,255,.18)', 2.5); }
    else if (L.eyes === 'antiparras') { rr(c, -15 + fx, -60, 30, 14, 6); fs(c, 'rgba(94,242,162,.42)', 3); }
    else if (L.eyes === 'estrella') { [-7, 7].forEach(x => { const q = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - PI / 2, r = i % 2 ? 4 : 8.5; q.push([fx + x + r * Math.cos(a), -53 + r * Math.sin(a)]); } poly(c, q, '#f0b435', 2.5); }); }
    const bw = mix(L.hair === 'calvo' ? skin : hc, -.35); (side ? [5, 14] : [-7, 7]).forEach((x, i) => line(c, [[x - 4, -61 + (i ? 0 : .8)], [x + 4, -61 + (i ? .8 : 0)]], bw, 3));
    line(c, side ? [[11, -50], [13, -47], [10, -46]] : [[0, -50], [1.5, -46], [-1, -46]], mix(skin, -.35), 2);
    line(c, [[fx - 3, -42.6], [fx + 1, -41.8], [fx + 5, -43]], INK, 2.2); }
  if (L.acc !== 'casco' && L.acc !== 'gorro' || up && L.hair === 'largo') hair(c, L.hair, hc, up);
  hat(c, L.acc, up, t);
  });
  if (side) { arm(3, -s * .8 - .1); if (!o.nof) { c.save(); c.translate(3 + Math.sin(s * .8) * 17, -18); bottle(c, 6, 8, .85, fl); c.restore(); } }
  else if (!up) { arm(-16, .22 + s * .3); arm(16, -.22 + s * .3); if (!o.nof) bottle(c, 21, -10, .9, fl); if (L.acc === 'insignia') circ(c, 8, -33, 4, '#f0b435', 2); if (L.acc === 'medalla') { line(c, [[-5, -40], [0, -28], [5, -40]], '#ff5d6e', 3); circ(c, 0, -25, 5, '#f0b435', 2.5); } }
  c.restore();
}
/* ---------- mascotas ---------- */
const PET = {
  gato(c, t, m) { const s = Math.sin(t * 10) * (m ? 1 : 0); line(c, [[-13, -10], [-22, -20 + Math.sin(t * 3) * 4]], INK, 7); line(c, [[-13, -10], [-22, -20 + Math.sin(t * 3) * 4]], '#ff9f4a', 3.5); [-8, 6].forEach((x, i) => box(c, x + (i ? s : -s) * 2, -7, 5, 8, 2, '#e8853a', 2)); box(c, -14, -18, 27, 14, 7, '#ff9f4a', 3); poly(c, [[4, -24], [6, -36], [12, -29], [18, -36], [20, -24]], '#ff9f4a', 3); box(c, 2, -30, 20, 17, 8, '#ffb469', 3); circ(c, 9, -22, 2, INK, 0); circ(c, 17, -22, 2, INK, 0); },
  dron(c, t) { const y = -30 + Math.sin(t * 4) * 3; line(c, [[-16, y - 10], [16, y - 10]], INK, 4); c.globalAlpha *= .5; ell(c, -16, y - 13, 11 * Math.abs(Math.sin(t * 40)) + 3, 2.5, '#fff', 0); ell(c, 16, y - 13, 11 * Math.abs(Math.cos(t * 40)) + 3, 2.5, '#fff', 0); c.globalAlpha *= 2; box(c, -12, y - 9, 24, 18, 8, '#e8eef6', 3); circ(c, 0, y, 6, '#0b1626', 2.5); circ(c, 1, y - 1, 2.6, '#47e0ff', 0); },
  abejita(c, t) { c.translate(-19, -46 + Math.sin(t * 6) * 4); c.scale(.4, .4); DE.VA.A.vuela(c, '#ffcb3a', '#3a2410'); },
  ranita(c, t, m) { c.translate(-20, -33 - (m ? Math.abs(Math.sin(t * 8)) * 9 : 0)); c.scale(.44, .44); DE.VA.A.anfibio(c, '#4fc04a', '#eaff9a'); },
  brujulita(c, t) { c.translate(0, -26 + Math.sin(t * 2) * 3); circ(c, 0, 0, 17, '#d9a04a', 3); circ(c, 0, 0, 12, '#f4ead0', 2); c.save(); c.rotate(Math.sin(t * 1.7) * .6); poly(c, [[0, -10], [3, 0], [-3, 0]], '#e24f5f', 1); poly(c, [[0, 10], [3, 0], [-3, 0]], '#5a7ac0', 1); c.restore(); },
  carrete(c, t, m) { const s = Math.sin(t * (m ? 10 : 2)) * (m ? .16 : .05); c.translate(0, -2); c.rotate(s); line(c, [[12, -14], [24, -20], [22, -6], [31, -2]], INK, 5); line(c, [[12, -14], [24, -20], [22, -6], [31, -2]], '#ff7f6b', 2.4); ell(c, 0, -3, 16, 5, '#c98a4f', 3); box(c, -12, -27, 24, 24, 4, '#ff7f6b', 3); line(c, [[-11, -11], [11, -14]], '#c9493c', 2); ell(c, 0, -28, 16, 5, '#f2c68a', 3); circ(c, -4, -18, 2, INK, 0); circ(c, 5, -18, 2, INK, 0); },
  puertita(c, t, m) { const s = Math.abs(Math.sin(t * 8)) * (m ? 5 : 0), a = .55 + Math.sin(t * 1.4) * .12; c.translate(0, -s); c.beginPath(); c.moveTo(-15, 0); c.lineTo(-15, -28); c.arc(0, -28, 15, Math.PI, 0); c.lineTo(15, 0); c.closePath(); fs(c, '#fff3c4', 3.5); poly(c, [[-13, -1], [-13, -32], [-13 + 24 * a, -36], [-13 + 24 * a, 4]], '#c26a4a', 3); circ(c, -13 + 19 * a, -16, 1.9, '#ffcf4a', 1.4); [-8, 8].forEach((x, i) => box(c, x - 3, -1, 6, 5 + (i ? s : 0) * .6, 2, '#7a4a2e', 2)); },
  luna(c, t) { c.translate(0, -30); circ(c, 0, 0, 14, '#7a6ac0', 3); circ(c, -4, -3, 3, '#a99ae0', 0); circ(c, 5, 5, 2.4, '#5a4a9a', 0); ell(c, 0, 0, 24, 8, null, 1.6, '#ffcf4a'); circ(c, 24 * Math.cos(t * 2), 8 * Math.sin(t * 2), 3.6, '#8ce08a', 1.6); },
  gota(c, t, m) { const q = 1 + Math.sin(t * (m ? 9 : 3)) * .1; c.scale(1 / q, q); c.beginPath(); c.moveTo(-15, -1); c.quadraticCurveTo(-17, -22, 0, -26); c.quadraticCurveTo(17, -22, 15, -1); c.closePath(); fs(c, '#5ef2a2', 3); circ(c, -5, -11, 2.4, INK, 0); circ(c, 6, -11, 2.4, INK, 0); ell(c, -6, -18, 4, 2.4, '#dcffee', 0); },
  ajolote(c, t, m) { const s = Math.sin(t * 6) * 2; poly(c, [[-12, -10], [-27, -14 + s], [-25, -3 + s]], '#ff8ab0', 3); box(c, -14, -15, 26, 12, 6, '#ffb3cd', 3); [-1, 0, 1].forEach(i => { line(c, [[6, -20], [2 + i * 2, -31 + Math.abs(i) * 3]], '#e24f7f', 4); }); box(c, 1, -23, 23, 18, 8, '#ffc6da', 3); circ(c, 9, -14, 1.9, INK, 0); circ(c, 19, -14, 1.9, INK, 0); line(c, [[12, -10], [16, -10]], INK, 1.8); },
  atomito(c, t) { const y = -28 + Math.sin(t * 3) * 3; [0, 1.05, 2.1].forEach((r, i) => { ell(c, 0, y, 19, 7, null, 2.5, COLS[i + 1], r); const a = t * 4 + i * 2, x = 19 * Math.cos(a), z = 7 * Math.sin(a); circ(c, x * Math.cos(r) - z * Math.sin(r), y + x * Math.sin(r) + z * Math.cos(r), 3.2, '#fff', 1.5); }); circ(c, 0, y, 8, '#ff5d6e', 3); circ(c, -2.5, y - 1, 1.5, INK, 0); circ(c, 3, y - 1, 1.5, INK, 0); },
  colibri(c, t) { const y = -34 + Math.sin(t * 5) * 3, w = Math.sin(t * 45); poly(c, [[-8, y + 3], [-22, y + 11], [-19, y + 3]], '#1f7d6b', 2.5); c.globalAlpha *= .75; ell(c, -5, y - 8 * w, 6, 13 * Math.abs(w) + 3, '#a6f5dd', 2, INK, .4); c.globalAlpha *= 1 / .75; ell(c, 0, y, 11, 7, '#2fc48d', 3, INK, .3); circ(c, 9, y - 6, 6.5, '#36e0a0', 3); line(c, [[14, y - 7], [28, y - 9]], INK, 3); ell(c, 8, y - 1, 4, 3, '#ff5d8f', 0); circ(c, 11, y - 7, 1.7, INK, 0); }
};
/* ---------- invasores: cuatro familias; cada una se neutraliza con su opuesto ---------- */
const FOE = {
  acido: { n: 'Ácido', s: 'H⁺', c: '#9be83a', by: 'base', msg: 'Ácido + base → sal + agua' }, base: { n: 'Base', s: 'OH⁻', c: '#6f8dff', by: 'acido', msg: 'Base + ácido → sal + agua' },
  oxi: { n: 'Oxidante', s: '⊕', c: '#ff8a3c', by: 'red', msg: 'El reductor le entrega electrones' }, red: { n: 'Reductor', s: 'e⁻', c: '#c7a6dc', by: 'oxi', msg: 'El oxidante le quita electrones' }
};
function foe(c, k, t, o) {
  o = o || {}; const f = FOE[k], z = o.boss ? 2 : 1, w = Math.sin(t * 6 + (o.k || 0)); c.save(); ell(c, 0, 0, 19 * z, 7 * z, 'rgba(8,8,20,.35)', 0); c.scale(z, z); if (o.hit > 0) c.translate(Math.sin(t * 60) * 3, 0);
  if (k === 'acido') { c.beginPath(); c.moveTo(-17, -2 + w); c.quadraticCurveTo(-20, -26, -3, -38 - w * 2); c.quadraticCurveTo(20, -26, 17, -2 - w); c.quadraticCurveTo(8, 3, 0, -1); c.quadraticCurveTo(-8, 3, -17, -2 + w); fs(c, f.c, 3); }
  else if (k === 'base') { for (let i = 0; i < 3; i++) line(c, [[-10 + i * 10, -8], [-12 + i * 12 + w * 3, 0]], INK, 5); poly(c, [[-16, -28], [-8, -38], [8, -38], [16, -28], [16, -12], [8, -4], [-8, -4], [-16, -12]], f.c, 3); }
  else if (k === 'oxi') { poly(c, [[-15, -3], [-19, -20], [-10, -17], [-9, -37 - w * 3], [0, -25], [8, -41 + w * 3], [11, -19], [19, -23], [15, -3]], f.c, 3); ell(c, 0, -11, 9, 7, '#ffd86b', 0); }
  else { const q = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t, r = i % 2 ? 12 : 20; q.push([r * Math.cos(a), -20 + r * Math.sin(a)]); } poly(c, q, f.c, 3); }
  [-6, 6].forEach(x => { circ(c, x, -20, 5, '#fff', 2); circ(c, x + (o.dx || 0) * 2, -20 + (o.dy || 0) * 2, 2.3, INK, 0); }); line(c, [[-11, -28], [-3, -25]], INK, 3); line(c, [[11, -28], [3, -25]], INK, 3);
  c.restore(); box(c, -17, -62 * (o.boss ? 1.55 : 1), 34, 17, 7, INK, 0); txt(c, f.s, 0, -53 * (o.boss ? 1.62 : 1), 14, f.c);
}
DE.fig = { nib, beat: () => BEAT, INK, mix, rr, fs, box, circ, ell, poly, line, txt, glow, bottle, P, person, PET, FOE, foe, COLS };
})();
