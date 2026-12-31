/* ============================================================
   DOC ELEMENT · LA ÓRBITA (7.2)
   Un juego pequeño que vive en el borde de la pantalla mientras haces otra cosa.
   - PC (programa): ventana delgada encima de la barra de tareas (tools/pc.mjs abre ?barra=1).
   - Navegador de escritorio: ventana flotante siempre visible (Document Picture-in-Picture); si no existe, franja abajo.
   - Celular: franja abajo y, en el APK, expediciones que se deciden desde la barra de notificaciones.
   Átomos pasan hacia la sonda; atrapas los que sirven y la carga se vuelve molécula. Nada de esto abre niveles:
   da monedas, energía y experiencia en poca cantidad, y la ayuda de la tripulación crece con la historia.
   ============================================================ */
'use strict';
DE.orbita = (function () {
const K = () => DE.k, S = () => DE.k.S(), t = s => (DE.i18n ? DE.i18n.t(s) : s), Q = new URLSearchParams(location.search);
const SOLO = Q.has('barra'), MAXC = 4;
// moléculas que se arman en la órbita: fórmula visible, átomos (orden libre)
const REC = [['H₂', 'H H'], ['O₂', 'O O'], ['N₂', 'N N'], ['H₂O', 'H H O'], ['CO', 'C O'], ['CO₂', 'C O O'], ['HF', 'H F'], ['HCl', 'H Cl'], ['NaCl', 'Na Cl'], ['LiH', 'Li H'], ['MgO', 'Mg O'], ['CaO', 'Ca O'], ['NO', 'N O'], ['NO₂', 'N O O'], ['SO₂', 'S O O'], ['NH₃', 'N H H H'], ['H₂O₂', 'H H O O'], ['NaOH', 'Na O H'], ['HCN', 'H C N'], ['H₂S', 'H H S'], ['SiO₂', 'Si O O'], ['FeO', 'Fe O'], ['CuO', 'Cu O'], ['Cl₂', 'Cl Cl'], ['F₂', 'F F']].map(([f, a]) => ({ f, a: a.split(' ') }));
const key = a => a.slice().sort().join(',');
const RK = new Map(REC.map(r => [key(r.a), r]));
let G = null; // partida de la órbita en curso
const known = () => Object.keys(S().el || {}).filter(e => S().el[e] === 1);
const doable = () => { const k = new Set(known()); const r = REC.filter(x => x.a.every(e => k.has(e))); return r.length ? r : REC.slice(0, 4); };
const crew = () => { try { return DE.ui.crewAwake().length; } catch (e) { return 0; } };
const col = e => { try { return DE.k.colOf ? DE.k.colOf(e) : '#9fd'; } catch (x) { return '#9fd'; } };
const st = () => { const s = S(); s.orb = s.orb || { b: 0, m: 0, t: 0 }; return s.orb; };

/* ---------- sonido mínimo propio (la música del juego no suena en la barra) ---------- */
let AC = null;
function blip(f, d, v) { if (!S().set.snd) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.value = (v || .05) * (S().set.vs / 10); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + (d || .12)); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + (d || .12)); } catch (e) { } }

/* ---------- interfaz (estilos en línea: funciona igual dentro de la ventana flotante) ---------- */
const CSS = {
  box: 'position:fixed;left:0;right:0;bottom:0;height:92px;z-index:9000;display:flex;align-items:stretch;background:#0b0f2a;border-top:2px solid #f2c14e;font-family:Cuerpo,system-ui,sans-serif;color:#f4efe1;user-select:none;touch-action:manipulation',
  cv: 'flex:1;min-width:0;height:100%;display:block;cursor:crosshair',
  hud: 'width:208px;flex:none;display:flex;flex-direction:column;justify-content:center;gap:3px;padding:4px 8px;border-left:2px solid #263063;font-size:12px;line-height:1.25',
  row: 'display:flex;gap:4px;align-items:center',
  btn: 'min-width:34px;height:30px;border:2px solid #f4efe1;border-radius:8px;background:#141a3d;color:#f4efe1;font:700 14px Cuerpo,system-ui,sans-serif;cursor:pointer;padding:0 6px'
};
function mount(host) {
  const d = host.ownerDocument, box = d.createElement('div'); box.id = 'orbita'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', t('La Órbita'));
  box.style.cssText = CSS.box + (SOLO || host !== d.body ? ';position:absolute;inset:0;height:auto;border-top:0' : '');
  box.innerHTML = `<canvas aria-label="${t('Átomos que pasan junto a la sonda. Tócalos o pulsa Espacio cuando estén en la red.')}" role="img"></canvas><div data-h></div>`;
  const cv = box.querySelector('canvas'), hd = box.querySelector('[data-h]'); cv.style.cssText = CSS.cv; hd.style.cssText = CSS.hud;
  if (SOLO) cv.style.cssText += ';-webkit-app-region:no-drag';
  host.appendChild(box); return { box, cv, hd, doc: d, win: d.defaultView };
}
function hudHTML() {
  const o = G.ord, s = st(), pip = 'documentPictureInPicture' in window && !G.pip && !SOLO && !window.Capacitor;
  return `<div style="${CSS.row}"><b style="color:#f2c14e">${t('Pedido')}:</b> <span style="font-size:15px;font-weight:800">${o.f}</span> <span style="opacity:.75">×3</span></div>
   <div style="${CSS.row}"><span>⚗ ${G.mol}</span><span>🔗 ×${G.combo + 1}</span><span>🪙 +${G.co}</span><span title="${t('Mejor cadena')}">★ ${s.b}</span></div>
   <div style="${CSS.row}">${pip ? `<button data-o="pip" style="${CSS.btn}" aria-label="${t('Llevar a una ventana flotante')}" title="${t('Ventana flotante')}">⧉</button>` : ''}<button data-o="foco" style="${CSS.btn}${G.foco ? ';background:#7bd389;color:#0b0f2a' : ''}" aria-pressed="${!!G.foco}" aria-label="${t('Modo concentración: todo va más lento y el dron trabaja más')}" title="${t('Concentración (F)')}">🐢</button><button data-o="vent" style="${CSS.btn}" aria-label="${t('Vaciar la carga')}" title="${t('Vaciar (X)')}">⌫</button><button data-o="help" style="${CSS.btn}" aria-label="${t('Cómo se juega')}">?</button><button data-o="x" style="${CSS.btn}" aria-label="${t('Cerrar La Órbita')}">✕</button></div>`;
}
function renderHud() { if (G) G.ui.hd.innerHTML = hudHTML(); }

/* ---------- juego ---------- */
function newOrder() { const r = doable(); let o; do o = r[Math.floor(Math.random() * r.length)]; while (r.length > 1 && G && G.ord && o === G.ord); return o; }
function spawn() {
  const W = G.w, need = G.ord.a.filter((e, i) => { const c = G.cargo.filter(x => x === e).length; return c < G.ord.a.filter(x => x === e).length; });
  const r = Math.random(); let e, k = 'a';
  if (r < .05 + Math.min(.05, G.time / 3000)) k = 'rad'; else if (r < .08) k = 'cometa';
  else e = need.length && Math.random() < .55 ? need[Math.floor(Math.random() * need.length)] : (a => a[Math.floor(Math.random() * a.length)])(doable().flatMap(x => x.a));
  G.at.push({ e, k, x: W + 20, y: 18 + Math.random() * (G.h - 36), v: 105 + Math.random() * 55 + Math.min(70, G.time * .4), r: k === 'a' ? (e.length > 1 ? 17 : 15) : 13, ph: Math.random() * 6 });
}
const NET = () => [70, 132];
function catchAt(a, auto) {
  G.at.splice(G.at.indexOf(a), 1);
  if (a.k === 'rad') { G.cargo = []; G.combo = 0; flash('#e4572e', t('¡Radical libre! Se perdió la carga')); blip(140, .25, .07); return; }
  if (a.k === 'cometa') { G.co += 3; S().co += 3; flash('#f2c14e', t('Cometa: +3 🪙')); blip(880, .2); renderHud(); return; }
  G.cargo.push(a.e); blip(auto ? 520 : 620, .08); if (navigator.vibrate && S().set.vib && !auto) try { navigator.vibrate(8); } catch (e) { }
  const m = RK.get(key(G.cargo));
  if (m) {
    const ord = m === G.ord, s = S(), co = (ord ? 3 : 1) * (1 + Math.min(4, Math.floor(G.combo / 3)));
    s.co += co; G.co += co; s.xp += ord ? 3 : 1; s.en = Math.min(CFG.MAX_ENERGY, s.en + 1); G.mol++; st().m++; G.combo++; st().b = Math.max(st().b, G.combo);
    G.cargo = []; flash(ord ? '#7bd389' : '#9ecbff', m.f + (ord ? ' · ' + t('¡pedido!') : '') + ' +' + co + ' 🪙'); blip(ord ? 990 : 760, .18);
    if (ord && ++G.ok >= 3) { G.ok = 0; G.ord = newOrder(); s.co += 5; G.co += 5; flash('#f2c14e', t('Pedido completo: +5 🪙')); }
    K().save(); K().hud && K().hud();
  } else if (G.cargo.length >= MAXC || !REC.some(r => { const c = r.a.slice(); return G.cargo.every(e => { const i = c.indexOf(e); if (i < 0) return false; c.splice(i, 1); return true; }); })) {
    G.cargo = []; G.combo = 0; flash('#e4572e', t('Esa mezcla no forma nada: carga vaciada')); blip(180, .2, .06);
  }
  renderHud();
}
function flash(c, s) { G.msg = { c, s, t: 1.6 }; }
function tick(dt) {
  if (G.foco) dt *= .5; G.time += dt; G.sp -= dt; if (G.sp <= 0) { spawn(); G.sp = Math.max(.55, 1.5 - G.time / 400) * (.7 + Math.random() * .6); }
  for (const a of G.at.slice()) { a.x -= a.v * dt; a.ph += dt * 3; if (a.x < -20) G.at.splice(G.at.indexOf(a), 1); }
  // dron de la tripulación: atrapa solo lo que sirve para el pedido; más tripulantes despiertos, más seguido
  G.dr -= dt; if (G.dr <= 0) { G.dr = Math.max(2.5, 9 - crew()) * (G.foco ? .45 : 1); const [a0, a1] = NET(), need = G.ord.a.slice(); G.cargo.forEach(e => { const i = need.indexOf(e); if (i >= 0) need.splice(i, 1); }); const a = G.at.find(a => a.k === 'a' && a.x > a0 && a.x < a1 + 60 && need.includes(a.e)); if (a) { G.drone = { x: a.x, y: a.y, t: .4 }; catchAt(a, true); } }
  if (G.msg) G.msg.t -= dt; if (G.drone) G.drone.t -= dt;
}
function draw() {
  const { cv } = G.ui, c = cv.getContext('2d'), w = G.w, h = G.h, [n0, n1] = NET(), dpr = G.dpr;
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#0b0f2a'; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(244,239,225,.35)'; for (let i = 0; i < 40; i++) { const x = (i * 97 + G.time * (6 + i % 5 * 4)) % (w + 10); c.fillRect(w - x, (i * 53) % h, 1.5, 1.5); }
  // red de captura
  c.strokeStyle = '#f2c14e'; c.setLineDash([4, 4]); c.lineWidth = 2; c.strokeRect(n0, 6, n1 - n0, h - 12); c.setLineDash([]);
  // sonda (dibujo plano de tinta)
  const sy = h / 2 + Math.sin(G.time * 2) * 3; c.fillStyle = '#f4efe1'; c.strokeStyle = '#0b0f2a'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(14, sy - 14); c.lineTo(52, sy); c.lineTo(14, sy + 14); c.lineTo(22, sy); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#e4572e'; c.beginPath(); c.arc(8 + Math.random() * 2, sy, 4, 0, 7); c.fill();
  // carga: casillas junto a la sonda
  for (let i = 0; i < MAXC; i++) { const x = 140 + i * 30, y = h - 16; c.strokeStyle = '#263063'; c.lineWidth = 2; c.strokeRect(x, y - 11, 24, 22); const e = G.cargo[i]; if (e) { c.fillStyle = col(e); c.fillRect(x + 2, y - 9, 20, 18); c.fillStyle = '#0b0f2a'; c.font = '800 11px Cuerpo,system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e, x + 12, y + 1); } }
  // átomos
  for (const a of G.at) {
    const y = a.y + Math.sin(a.ph) * 3; c.lineWidth = 2.5; c.strokeStyle = '#0b0f2a';
    if (a.k === 'rad') { c.fillStyle = '#e4572e'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : a.r, q = i / 10 * Math.PI * 2 + a.ph; c.lineTo(a.x + Math.cos(q) * r, y + Math.sin(q) * r); } c.closePath(); c.fill(); c.stroke(); continue; }
    if (a.k === 'cometa') { c.fillStyle = 'rgba(242,193,78,.35)'; c.beginPath(); c.moveTo(a.x, y - 5); c.lineTo(a.x + 34, y); c.lineTo(a.x, y + 5); c.fill(); c.fillStyle = '#f2c14e'; c.beginPath(); c.arc(a.x, y, 8, 0, 7); c.fill(); c.stroke(); continue; }
    const inNet = a.x > n0 && a.x < n1; c.fillStyle = col(a.e); c.beginPath(); c.arc(a.x, y, a.r, 0, 7); c.fill(); c.stroke();
    if (inNet) { c.strokeStyle = '#f4efe1'; c.lineWidth = 2; c.beginPath(); c.arc(a.x, y, a.r + 4, 0, 7); c.stroke(); }
    c.fillStyle = '#0b0f2a'; c.font = '800 13px Cuerpo,system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(a.e, a.x, y + 1);
  }
  if (G.drone && G.drone.t > 0) { c.strokeStyle = '#7bd389'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 10); c.lineTo(G.drone.x, G.drone.y); c.stroke(); }
  if (G.msg && G.msg.t > 0) { c.globalAlpha = Math.min(1, G.msg.t); c.fillStyle = G.msg.c; c.font = '800 14px Cuerpo,system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(G.msg.s, 140, 8); c.globalAlpha = 1; }
  if (G.help) { c.fillStyle = 'rgba(11,15,42,.92)'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4efe1'; c.font = '600 12px Cuerpo,system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    [t('Toca un átomo o pulsa Espacio cuando cruce la red amarilla. Junta los que forman el pedido.'), t('Una mezcla que no forma nada se vacía. Evita las estrellas rojas: son radicales libres.'), t('El dron verde de tu tripulación ayuda solo. 🐢 Concentración: todo va lento mientras trabajas.')].forEach((s, i) => c.fillText(s, 12, 10 + i * 22)); }
}
function loop(ts) {
  if (!G) return; const dt = Math.min(.1, (ts - (G.last || ts)) / 1000); G.last = ts;
  if (!G.help && !G.pause) tick(dt); draw(); G.raf = G.ui.win.requestAnimationFrame(loop);
}
function size() { const { cv, win } = G.ui, r = cv.getBoundingClientRect(); G.dpr = Math.min(2, win.devicePixelRatio || 1); G.w = Math.max(200, r.width); G.h = Math.max(60, r.height); cv.width = G.w * G.dpr; cv.height = G.h * G.dpr; }
function bind() {
  const { cv, hd, win } = G.ui;
  cv.addEventListener('pointerdown', e => {
    e.stopPropagation(); if (G.help) { G.help = false; return; }
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = null, bd = 1e9; for (const a of G.at) { const d = Math.hypot(a.x - x, a.y - y); if (d < a.r + 14 && d < bd) { bd = d; best = a; } }
    if (best) catchAt(best);
  });
  hd.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-o]'); if (!b) return; const o = b.dataset.o; if (o === 'x') close(); else if (o === 'vent') { G.cargo = []; renderHud(); } else if (o === 'help') G.help = !G.help; else if (o === 'pip') toPip(); else if (o === 'foco') { G.foco = !G.foco; renderHud(); } });
  G.key = e => {
    if (!G || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return; const k = e.key.toLowerCase();
    if (k === ' ' || k === 'enter') { if (G.help) G.help = false; else { const [n0, n1] = NET(), a = G.at.filter(a => a.x > n0 - 6 && a.x < n1 + 6).sort((p, q) => p.x - q.x)[0]; if (a) catchAt(a); } }
    else if (k === 'x' || k === 'backspace') { G.cargo = []; renderHud(); } else if (k === 'escape' || k === 'b') { if (SOLO && k === 'b') return; close(); } else if (k === 'p') G.pause = !G.pause; else if (k === 'f') { G.foco = !G.foco; renderHud(); } else if (k === '?' || k === 'h') G.help = !G.help; else return;
    e.preventDefault(); e.stopPropagation();
  };
  win.addEventListener('keydown', G.key, true); G.rs = () => size(); win.addEventListener('resize', G.rs);
}
function unbind() { if (!G) return; G.ui.win.removeEventListener('keydown', G.key, true); G.ui.win.removeEventListener('resize', G.rs); G.ui.win.cancelAnimationFrame(G.raf); }
function start(host, pip) {
  if (G) close(true);
  G = { at: [], cargo: [], mol: 0, co: 0, combo: 0, ok: 0, time: 0, sp: .4, dr: 6, ord: null, pip: !!pip, help: !st().m };
  G.ord = newOrder(); G.ui = mount(host); size(); bind(); renderHud(); G.raf = G.ui.win.requestAnimationFrame(loop);
  try { G.ui.box.querySelector('canvas').focus(); } catch (e) { }
}
function close(silent) {
  if (!G) return; const g = G; unbind(); G = null; st().t = Date.now(); K().save(true);
  if (g.pip && g.ui.win && !g.ui.win.closed) try { g.ui.win.close(); } catch (e) { }
  g.ui.box.remove();
  if (!silent && g.mol) K().toast(t('La Órbita') + ': ' + g.mol + ' ' + t('moléculas') + ' · 🪙 +' + g.co);
  if (SOLO) { if (window.docPC) window.docPC.cerrar(); else window.close(); }
}
async function toPip() {
  try {
    const w = await window.documentPictureInPicture.requestWindow({ width: Math.min(820, screen.availWidth - 40), height: 96 });
    w.document.body.style.cssText = 'margin:0;background:#0b0f2a;overflow:hidden'; w.document.title = 'Doc Element · ' + t('La Órbita');
    start(w.document.body, true); w.addEventListener('pagehide', () => { if (G && G.pip) close(); });
  } catch (e) { if (!G) start(document.body); }
}
/* abrir: programa de PC → ventana sobre la barra de tareas; navegador → ventana flotante; si no, franja abajo */
function open() {
  if (window.docPC && window.docPC.barra && !SOLO) { K().save(true); window.docPC.barra(); return; }
  if ('documentPictureInPicture' in window && !window.Capacitor && matchMedia('(pointer:fine)').matches && !G) return toPip();
  if (G) return close(); start(document.body);
}
/* lo que la sonda juntó mientras no estabas (máximo 8 horas, poco a poco) */
function away() {
  const o = st(); if (!o.m || !o.t) return; const min = Math.min(480, (Date.now() - o.t) / 60000); if (min < 15) return;
  const s = S(), co = Math.min(40, Math.floor(min / 12)), en = Math.min(30, Math.floor(min / 6)); if (!co && !en) return;
  s.co += co; s.en = Math.min(CFG.MAX_ENERGY, s.en + en); o.t = Date.now(); K().save(); K().hud && K().hud();
  K().toast('🛰 ' + t('La sonda siguió en órbita') + ' ' + Math.round(min) + ' min: 🪙 +' + co + ' · ⚡ +' + en);
}
/* el programa de PC devuelve la partida al cerrar la barra */
function sync() { try { const r = localStorage.getItem(CFG.SAVE_KEY); if (r) DE.ui.setState(JSON.parse(r)); DE.ui.refresh(); } catch (e) { } }

/* ---------- expediciones por notificación (APK con @capacitor/local-notifications) ---------- */
const LN = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
const EV = {
  cometa: ['Un cometa de hielo cruza la ruta de la sonda.', 'Atrapar hielo (H₂O)', 'Seguir rumbo'],
  nube: ['Nube de hidrógeno en el radar.', 'Llenar tanques (H₂)', 'Rodearla'],
  chatarra: ['Restos de una sonda vieja flotan cerca.', 'Rescatar el hierro', 'Dejarlos'],
  tormenta: ['Tormenta solar a la vista.', 'Escudos arriba', 'Acelerar y arriesgar']
};
async function permiso() {
  const L = LN(); if (!L) { S().set.ntf = 0; K().save(); K().toast(t('Las expediciones por notificación funcionan en la app de Android.')); return false; }
  try { const p = await L.requestPermissions(); if (p.display !== 'granted') { S().set.ntf = 0; K().save(); K().toast(t('Sin permiso de notificaciones: actívalo en los ajustes del teléfono.')); return false; } } catch (e) { return false; }
  return true;
}
async function programar() {
  const L = LN(); if (!L || !S().set.ntf || !st().m) return;
  try {
    await L.cancel({ notifications: [1, 2, 3].map(i => ({ id: 7100 + i })) });
    const ks = Object.keys(EV), now = Date.now();
    await L.schedule({ notifications: [20, 90, 240].map((m, i) => { const k = ks[Math.floor(Math.random() * ks.length)]; return { id: 7101 + i, title: 'Doc Element · ' + t('Expedición'), body: t(EV[k][0]), actionTypeId: 'orb_' + k, extra: { ev: k }, schedule: { at: new Date(now + m * 60000), allowWhileIdle: true } }; }) });
  } catch (e) { }
}
function resultado(k, act) {
  const s = S(), r = Math.random(); let co = 0, en = 0, msg;
  if (act === 'b') { if (k === 'tormenta') { if (r < .5) { co = 12; msg = 'Aceleraste a tiempo: botín doble.'; } else msg = 'La tormenta te alcanzó. Sin botín, pero la sonda está bien.'; } else { co = 2; msg = 'La sonda siguió su ruta sin riesgos.'; } }
  else if (act === 'a') { co = k === 'chatarra' ? 8 : 5; en = k === 'tormenta' ? 0 : 6; msg = k === 'tormenta' ? 'Los escudos aguantaron.' : 'Carga recogida y guardada en la nave.'; }
  else return open();
  s.co += co; s.en = Math.min(CFG.MAX_ENERGY, s.en + en); K().save(); K().hud && K().hud();
  K().toast('🛰 ' + t(msg) + (co ? ' 🪙 +' + co : '') + (en ? ' ⚡ +' + en : ''));
}
function nativo() {
  const L = LN(); if (!L) return;
  try {
    L.registerActionTypes({ types: Object.entries(EV).map(([k, v]) => ({ id: 'orb_' + k, actions: [{ id: 'a', title: t(v[1]) }, { id: 'b', title: t(v[2]) }] })) });
    L.addListener('localNotificationActionPerformed', a => { const k = a && a.notification && a.notification.extra && a.notification.extra.ev; if (EV[k]) setTimeout(() => resultado(k, a.actionId), 600); });
  } catch (e) { }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { st().t = Date.now(); K().save(true); programar(); } else { const L2 = LN(); try { L2.cancel({ notifications: [1, 2, 3].map(i => ({ id: 7100 + i })) }); } catch (e) { } away(); } });
}

/* ---------- arranque ---------- */
function boot() {
  if (SOLO) { // ventana delgada del programa de PC: solo la órbita
    const s = document.createElement('style'); s.textContent = 'body.orb-solo>*:not(#orbita){display:none!important}body.orb-solo{background:#0b0f2a;overflow:hidden}'; document.head.appendChild(s);
    document.body.classList.add('orb-solo'); start(document.body);
    const grip = document.createElement('div'); grip.style.cssText = 'position:absolute;left:0;top:0;width:64px;height:100%;-webkit-app-region:drag;z-index:2;cursor:move'; grip.title = t('Arrastra para mover'); G.ui.box.appendChild(grip);
    return;
  }
  nativo(); setTimeout(away, 2500);
}
let tries = 0; (function wait() { if (DE.k && DE.k.S && DE.ui) boot(); else if (tries++ < 200) setTimeout(wait, 50); })();
return { open, close, sync, permiso, away, REC, activa: () => !!G };
})();
