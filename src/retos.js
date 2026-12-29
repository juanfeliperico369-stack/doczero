/* ============================================================
   DOC ELEMENT · RETOS DEL PUENTE (v4)
   k:'d' → mode 'quiz' (lógica y ciencia) · 'sim' (señales: memoria y agilidad) · 'dil' (decisión sin respuesta correcta)
   k:'v' → vuelo: pilotas la Ouroboros, esquivas rocas y recoges protones y neutrones para armar un núcleo
   k:'n' → defensa a bordo (la dibuja world.js); aquí solo se abre y se cierra
   ============================================================ */
'use strict';
(function () {
const $ = s => document.querySelector(s), K = () => DE.k, esc = DE.esc, TAU = Math.PI * 2;
let R = null, FL = null, DF = null, cv = null, cx = null;
const SIG = [['ᚾ', 'Agua', '#47e0ff', 392], ['ᛟ', 'Luz', '#f0b435', 494], ['ᛉ', 'Vida', '#5ef2a2', 587], ['ᛞ', 'Vacío', '#ff8ad1', 659]];
const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function start(L, i) {
  const p = LEVELS[L - 1].P[i], r = DE.mulberry(L * 97 + i * 13 + (Date.now() & 1023));
  if (p.k === 'v') return fly(L, i, p); if (p.k === 'n') return guard(L, i, p);
  R = { L, i, p, t: p.T, T: p.T, errs: 0, q: 0 };
  if (p.mode === 'quiz') R.ord = p.q.map(q => shuf(q[1].map((_, j) => j), r));
  if (p.mode === 'sim') { R.seq = Array.from({ length: p.n }, () => Math.floor(r() * 4)); R.len = 3; R.pos = 0; play(); }
  $('#retoOv').hidden = false; render(); K().sfx('tap');
}
function render() {
  if (!R) return; const p = R.p; let b = '';
  if (p.mode === 'quiz') { const q = p.q[R.q]; b = `<div class="qz"><div class="pag">Pregunta ${R.q + 1} de ${p.q.length}</div><h2 class="qzt">${esc(q[0])}</h2><div class="qzo">${R.ord[R.q].map(j => `<button class="btn${R.bad && R.bad.includes(j) ? ' gone' : ''}" data-act="rtAns" data-arg="${j}">${esc(q[1][j])}</button>`).join('')}</div></div>`; }
  else if (p.mode === 'dil') b = `<div class="qz"><h2 class="qzt">${esc(p.d)}</h2><div class="qzo">${p.o.map((o, j) => `<button class="btn" data-act="rtDil" data-arg="${j}">${esc(o[1])}</button>`).join('')}</div><p class="m sm">No hay respuesta correcta. La nave recordará lo que elijas.</p></div>`;
  else b = `<div class="qz"><div class="pag">Señal ${R.len - 2} de ${p.n - 2} · ${R.show != null ? 'escucha…' : 'repite: ' + R.pos + ' / ' + R.len}</div><div class="sig">${SIG.map((s, j) => `<button data-act="rtSig" data-arg="${j}" class="${R.lit === j ? 'lit' : ''}" style="--c:${s[2]}" aria-label="${s[1]}"><b>${s[0]}</b><small>${s[1]}</small></button>`).join('')}</div></div>`;
  $('#retoOv').innerHTML = `<div class="bt-top"><span class="mega">${p.mode === 'sim' ? '📶' : p.mode === 'dil' ? '⚖' : '✧'} ${esc(p.t)}</span>${p.mode === 'dil' ? '<span class="sp"></span>' : `<span class="m">Errores ${R.errs}</span><span class="tm" id="rtT">${Math.max(0, Math.ceil(R.t))}</span>`}<button class="btn gh sm" data-act="rtQuit">Salir</button></div><div class="gbody"><p class="m sm fbk ${R.msg ? R.msg[1] : ''}">${esc(R.msg ? R.msg[0] : p.mode === 'dil' ? 'Decide con calma.' : p.d)}</p>${b}</div>`;
}
function wrong(m) { R.errs++; R.t = Math.max(0, R.t - 4); R.msg = [m, 'bad']; K().sfx('bad'); K().vib(60); render(); }
function done(msg) { const g = R, k = K(); R = null; $('#retoOv').hidden = true; const u = 1 - Math.max(0, g.t) / g.T; if (msg) k.toast(esc(msg), 'ok'); k.win(g.L, g.i, g.p.mode === 'dil' ? 3 : g.late ? 1 : g.errs === 0 && u <= .6 ? 3 : g.errs <= (g.p.mode === 'quiz' ? 1 : 2) ? 2 : 1, Math.max(0, Math.round(g.t))); }
function ans(j) { if (!R || R.p.mode !== 'quiz') return; const q = R.p.q[R.q]; j = +j; if (j !== q[2]) { (R.bad = R.bad || []).push(j); if (R.errs >= R.p.q.length && K().dOf(R.L).fail) { const g = R; R = null; $('#retoOv').hidden = true; return K().lose(g.L, g.i, 'Demasiados errores seguidos.', 'Aquí adivinar no alcanza: lee la pista del nivel y vuelve a intentarlo.'); } return wrong('Piénsalo otra vez: cada error cuesta una estrella.'); } R.bad = null; R.q++; K().sfx('ok'); if (R.q >= R.p.q.length) return done(q[3]); R.msg = ['✓ ' + (q[3] || '¡Correcto!'), 'ok']; render(); }
function dil(j) { if (!R || R.p.mode !== 'dil') return; const o = R.p.o[+j]; if (!o) return; K().S().dec[R.p.key] = o[0]; K().talk([['eter', 'neutral', o[2]]]); done(o[2]); }
/* señales */
function play() { R.pos = 0; R.show = 0; R.st = .7; R.lit = null; }
function stepSig(dt) { if (R.show == null) { if (R.lit != null && (R.st -= dt) <= 0) { R.lit = null; render(); } return; } R.st -= dt; if (R.st > 0) return; if (R.lit == null) { if (R.show >= R.len) { R.show = null; render(); return; } R.lit = R.seq[R.show]; R.st = .42; K().sfx('tap'); } else { R.lit = null; R.show++; R.st = .16; } render(); }
function sig(j) { if (!R || R.p.mode !== 'sim' || R.show != null) return; j = +j; if (j !== R.seq[R.pos]) { wrong('Esa no era. Escucha otra vez la señal.'); play(); return; } R.lit = j; R.st = .18; R.pos++; K().sfx('bond'); if (R.pos >= R.len) { if (R.len >= R.p.n) return done('Mensaje completo: ' + R.seq.map(q => SIG[q][1]).join(' · ')); R.len++; R.msg = ['✓ La señal crece.', 'ok']; play(); } render(); }
/* ---------- defensa a bordo ---------- */
function guard(L, i, p) {
  DF = { L, i, p }; K().setTab('nave'); K().toast('¡Invasión! Cada uno se neutraliza con su opuesto.', 'bad');
  DE.world.defend({ n: p.n, types: p.types, boss: p.boss, speed: p.sp, cb: (ok, v) => { if (!DF) return; const g = DF; DF = null; if (ok) K().win(g.L, g.i, v.hp >= 4 ? 3 : v.hp >= 2 ? 2 : 1, v.hp * 20); else { DE.world.tele('cryo'); K().lose(g.L, g.i, 'Te rodearon. ÉTER te devolvió a Criogenia a tiempo.', 'Ácido contra base, oxidante contra reductor. Cambia de carga antes de disparar y no dejes de moverte.'); } } });
}
/* ---------- vuelo ---------- */
const KEY = new Set();
document.addEventListener('keydown', e => { if (!FL) return; const k = e.key.toLowerCase(); if (/^(arrow|[wasd]$)/.test(k)) { KEY.add(k); e.preventDefault(); } }); document.addEventListener('keyup', e => KEY.delete(e.key.toLowerCase()));
function fly(L, i, p) {
  FL = { L, i, p, t: p.T, T: p.T, x: 150, y: 250, vx: 0, vy: 0, tx: null, ty: 250, hp: 3, inm: 0, P: 0, N: 0, ob: [], fx: [], sp: 0, dist: 0, T0: 0, rnd: DE.mulberry(Date.now() & 0xffff), hits: 0 };
  const o = $('#retoOv'); o.hidden = false; o.innerHTML = `<div class="bt-top fly"><span class="mega">🚀 ${esc(p.t)}</span><span class="m" id="flG"></span><span class="tm" id="flT"></span><button class="btn gh sm" data-act="rtQuit">Salir</button></div><div class="flw"><canvas id="flCv"></canvas><p class="flh">Arrastra el dedo o usa las flechas. Recoge <b style="color:#ff7a8a">protones</b> + <b style="color:#a9c4ff">neutrones</b>; esquiva las rocas.</p></div>`;
  cv = $('#flCv'); cx = cv.getContext('2d'); const mv = e => { if (!FL || (e.type === 'pointermove' && e.pointerType === 'mouse' && !e.buttons)) return; const r = cv.getBoundingClientRect(), s = r.height / 500; FL.tx = (e.clientX - r.left) / s; FL.ty = (e.clientY - r.top) / s; }; cv.addEventListener('pointerdown', mv); cv.addEventListener('pointermove', mv); hudFl(); K().sfx('fuse');
}
/* núcleos grandes: cada captura trae un racimo de partículas */
const stepOf = p => p.free ? 1 : Math.max(1, Math.ceil((p.z + (p.nn != null ? p.nn : p.z)) / 20));
const goalOf = p => ({ P: p.z, N: p.nn != null ? p.nn : p.z }), need = k => { const g = goalOf(FL.p); return FL.p.free ? 1 : g[k] - FL[k]; };
function hudFl() { const g = goalOf(FL.p), a = $('#flG'); if (a) a.innerHTML = '♥'.repeat(FL.hp) + '♡'.repeat(Math.max(0, 3 - FL.hp)) + (FL.p.free ? ` · ${FL.P + FL.N} partículas` : ` · p⁺ ${FL.P}/${g.P} · n ${FL.N}/${g.N} → ${esc(DE.elem(FL.p.z).name)}-${g.P + g.N}`); }
function stepFly(dt) {
  const f = FL, W = 900, p = f.p; f.T0 += dt; f.t -= p.free ? 0 : dt; f.inm -= dt; let ax = 0, ay = 0;
  if (KEY.has('arrowup') || KEY.has('w')) ay--; if (KEY.has('arrowdown') || KEY.has('s')) ay++; if (KEY.has('arrowleft') || KEY.has('a')) ax--; if (KEY.has('arrowright') || KEY.has('d')) ax++;
  try { const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (g) { const z = v => Math.abs(v) < .16 ? 0 : v; ax += z(g.axes[0]); ay += z(g.axes[1]); } } catch (e) { }
  if (ax || ay) { f.tx = null; f.vx += (ax * 420 - f.vx) * Math.min(1, dt * 8); f.vy += (ay * 420 - f.vy) * Math.min(1, dt * 8); } else if (f.tx != null) { f.vx += (DE.clamp((f.tx - f.x) * 6, -460, 460) - f.vx) * Math.min(1, dt * 10); f.vy += (DE.clamp((f.ty - f.y) * 6, -460, 460) - f.vy) * Math.min(1, dt * 10); } else { f.vx *= .9; f.vy *= .9; }
  f.x = DE.clamp(f.x + f.vx * dt, 50, W - 60); f.y = DE.clamp(f.y + f.vy * dt, 40, 460); f.sp -= dt;
  if (f.sp <= 0) { const r = f.rnd, lv = p.lv || 1; f.sp = .42 - Math.min(.16, lv * .03); const q = r(), wantP = need('P') > 0, wantN = need('N') > 0, k = q < .5 ? (wantP && (!wantN || r() < .5) ? 'P' : 'N') : q < .56 && f.hp < 3 ? 'H' : p.foe && q > .86 ? 'S' : 'R'; f.ob.push({ k, x: W + 60, y: 40 + r() * 420, v: 150 + lv * 22 + r() * 110, r: k === 'R' ? 18 + r() * 24 : k === 'S' ? 24 : 15, a: r() * 6, w: r() * 6 }); }
  f.ob.forEach(o => { o.x -= o.v * dt; o.a += dt * (o.k === 'R' ? 1.2 : 3); if (o.k === 'S') o.y += Math.sin(f.T0 * 2 + o.w) * 90 * dt; const d = Math.hypot(o.x - f.x, (o.y - f.y) * 1.25); if (d > o.r + 26) return;
    if (o.k === 'R' || o.k === 'S') { if (f.inm > 0) return; f.hp--; f.hits++; f.inm = 1.4; K().sfx('boom'); K().vib(60); o.x = -99; hudFl(); }
    else { if (o.k === 'H') f.hp = Math.min(3, f.hp + 1); else if (need(o.k) > 0) f[o.k] += Math.min(p.free ? 1 : need(o.k), stepOf(p)); K().sfx('bond'); for (let i = 0; i < 8; i++) f.fx.push([f.x + 20, f.y, Math.random() * 200 - 100, Math.random() * 200 - 100, .5, o.k === 'P' ? '#ff7a8a' : '#a9c4ff']); o.x = -99; hudFl(); } });
  f.ob = f.ob.filter(o => o.x > -60); f.fx.forEach(q => { q[0] += q[2] * dt; q[1] += q[3] * dt; q[4] -= dt; }); f.fx = f.fx.filter(q => q[4] > 0);
  const e = $('#flT'); if (e) e.textContent = p.free ? Math.floor(f.T0) + ' s' : Math.max(0, Math.ceil(f.t));
  if (!p.free && f.P >= goalOf(p).P && f.N >= goalOf(p).N) return endFly(true); if (f.hp <= 0) return endFly(false, 'El casco no aguantó más golpes.'); if (f.t <= 0 && !p.free) return endFly(false, 'Se acabó el combustible.');
}
let endFly = function (ok, why) { const f = FL, k = K(); FL = null; DE.luz.off('vuelo'); KEY.clear(); $('#retoOv').hidden = true; $('#retoOv').innerHTML = ''; if (f.p.free) { const co = Math.min(15, Math.floor((f.P + f.N) / 4)); k.S().co += co; k.save(); return k.modal(`<div class="pag">Puente · vuelo libre</div><h2 class="mega">${f.P + f.N} partículas</h2><p>${Math.floor(f.T0)} segundos en el vacío · 🪙 +${co}</p><div class="row"><button class="btn pri" data-act="flyFree">🚀 Otra vez</button><button class="btn gh" data-act="toship">Volver</button></div>`); } if (ok) k.win(f.L, f.i, f.hits === 0 ? 3 : f.hits === 1 ? 2 : 1, Math.round(f.t)); else k.lose(f.L, f.i, why || '', 'Mira a la derecha: decide pronto y muévete poco. Los corazones reparan el casco.'); };
function drawFly() {
  const F = DE.fig, w = cv.clientWidth, h = cv.clientHeight, d = DE.set.dpr(); if (!w) return; if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const s = h / 500, c = cx, W = w / s, f = FL; const LZ = !plano && DE.luz.nivel() > 0; c.setTransform(d * s, 0, 0, d * s, 0, 0); if (LZ) c.clearRect(0, 0, W, 500); else { c.fillStyle = '#111d30'; c.fillRect(0, 0, W, 500); { const Z = DE.tinta; [[W * .22, 70, 260, '#1c4a58'], [W * .86, 470, 330, '#27325c']].forEach(n => { c.fillStyle = Z.tone(c, 'punto', n[3], .62); c.beginPath(); c.arc(n[0], n[1], n[2], 0, 7); c.fill(); }); F.circ(c, W * .8, 400, 130, '#8a5470', 4); c.save(); c.beginPath(); c.arc(W * .8, 400, 128, 0, 7); c.clip(); c.fillStyle = '#a96c7c'; c.fillRect(W * .8 - 140, 330, 280, 26); c.fillRect(W * .8 - 140, 420, 280, 14); c.fillStyle = Z.tone(c, 'raya', '#12121f', .6); c.beginPath(); c.arc(W * .8 + 40, 440, 135, 0, 7); c.fill(); c.restore(); } }
  if (!LZ) for (let i = 0; i < 90; i++) { const z = .2 + (i % 5) * .18, X = ((i * 137.5 - f.T0 * 190 * z) % (W + 20) + W + 20) % (W + 20); c.globalAlpha = .4 + z * .5; c.fillStyle = i % 6 ? '#fff' : '#a8e6ff'; c.fillRect(X, (i * 71) % 500, 2 + z * 12, 1.4 + z); } c.globalAlpha = 1;
  f.ob.forEach(o => { c.save(); c.translate(o.x, o.y); if (o.k === 'R') { c.rotate(o.a); const q = []; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, r = o.r * (.8 + ((i * 7 + (o.w * 10 | 0)) % 5) * .08); q.push([r * Math.cos(a), r * Math.sin(a)]); } F.poly(c, q, '#8b7a86', 3.5); F.circ(c, -o.r * .3, -o.r * .2, o.r * .2, '#6b5b68', 0); F.circ(c, o.r * .3, o.r * .25, o.r * .14, '#6b5b68', 0); } else if (o.k === 'S') { F.ell(c, 0, 4, 30, 12, '#8a5fd6', 3.5); c.beginPath(); c.arc(0, 0, 15, Math.PI, 0); c.closePath(); F.fs(c, '#c9f5ff', 3); F.circ(c, 0, -5, 4, F.INK, 0); [-18, 0, 18].forEach(x => F.circ(c, x, 7, 3, Math.sin(f.T0 * 9 + x) > 0 ? '#ffd23f' : '#5ef2a2', 0)); } else { F.circ(c, 0, 0, 15, { P: '#ff5d6e', N: '#7d9dff', H: '#5ef2a2' }[o.k], 3.5); F.txt(c, { P: 'p⁺', N: 'n', H: '♥' }[o.k], 0, 1, 18, '#fff'); } c.restore(); });
  if (f.inm <= 0 || Math.sin(f.T0 * 40) > 0) { const hu = DE.world.HULLS[(K().S().eq || {}).hull] || DE.world.HULLS.titan; c.save(); c.translate(f.x, f.y); c.rotate(DE.clamp(f.vy / 1500, -.25, .25)); const fl = 1 + Math.sin(f.T0 * 40) * .2; [-9, 9].forEach(y => { F.poly(c, [[-38, y - 6], [-38 - 26 * fl, y], [-38, y + 6]], '#a5dcd6', 0); F.box(c, -44, y - 7, 10, 14, 3, '#5b6688', 3); }); F.poly(c, [[-26, -14], [-12, -30], [10, -28], [16, -12]], hu[1], 3.5); F.poly(c, [[-26, 14], [-12, 30], [10, 28], [16, 12]], hu[1], 3.5); c.beginPath(); c.moveTo(-38, -16); c.lineTo(18, -16); c.quadraticCurveTo(46, -10, 50, 0); c.quadraticCurveTo(46, 10, 18, 16); c.lineTo(-38, 16); c.closePath(); F.fs(c, hu[0], 4); F.box(c, -30, -5, 34, 10, 4, hu[2], 2.5); F.ell(c, 28, 0, 11, 8, '#a5dcd6', 3); c.restore(); }
  f.fx.forEach(q => F.circ(c, q[0], q[1], 4 * q[4] * 2, q[5], 0));
  if (LZ && !DE.luz.vuelo(cv, f.T0, f.vx, f.y)) { plano = 1; drawFly(); plano = 0; }
}
let plano = 0;
function tick(dt) {
  if (FL) return stepFly(dt); if (!R) return; if (R.p.mode === 'sim') stepSig(dt); if (!R || R.p.mode === 'dil' || (R.p.mode === 'sim' && R.show != null)) return;
  R.t -= dt; const e = $('#rtT'); if (e) e.textContent = Math.max(0, Math.ceil(R.t)); if (R.t <= 0 && !R.late) { if (K().dOf(R.L).fail) { const g = R; R = null; $('#retoOv').hidden = true; K().lose(g.L, g.i, 'Se acabó el tiempo.', g.p.mode === 'sim' ? 'Repite cada señal en voz alta: agua, luz, vida, vacío.' : 'Lee todas las opciones antes de tocar.'); } else R.late = true; }
}
function quit() { if (FL) return FL.p.free ? endFly() : endFly(false, 'Volviste a la nave.'); if (!R) return; const g = R; R = null; $('#retoOv').hidden = true; K().lose(g.L, g.i, 'Lo dejaste para después.', 'Puedes volver cuando quieras.'); }
function solve() { let n = 0; if (DF) return DE.world.endInv(true); if (FL) { const g = goalOf(FL.p); FL.P = g.P; FL.N = g.N; return endFly(true); } while (R && n++ < 400) { const p = R.p; if (p.mode === 'quiz') ans(p.q[R.q][2]); else if (p.mode === 'dil') dil(n % p.o.length); else if (R.show != null) stepSig(1); else sig(R.seq[R.pos]); } }
/* piloto automático: comprueba que cada vuelo y cada defensa se pueden ganar de verdad (lo usa el validador) */
function simFly(p, seed) { const keep = FL; FL = { L: 0, i: 0, p, t: p.T, T: p.T, x: 150, y: 250, vx: 0, vy: 0, tx: 150, ty: 250, hp: 3, inm: 0, P: 0, N: 0, ob: [], fx: [], sp: 0, T0: 0, rnd: DE.mulberry(seed), hits: 0 }; let res = null; END = ok => { res = ok; FL = null; }; for (let i = 0; i < 6000 && res === null; i++) { const f = FL, bad = f.ob.filter(o => (o.k === 'R' || o.k === 'S') && o.x > f.x - 40 && o.x < f.x + 210), good = f.ob.filter(o => (o.k === 'P' || o.k === 'N') && need(o.k) > 0 && o.x > f.x + 10).sort((a, b) => a.x - b.x)[0]; let best = f.y, bs = -1e9; for (let y = 50; y <= 450; y += 20) { let s = -Math.abs(y - f.y) * .05 - (good ? Math.abs(y - good.y) * .3 : Math.abs(y - 250) * .05); bad.forEach(o => { const q = Math.abs(o.y - y) * 1.25 - o.r - 34; if (q < 0) s -= 400 * (1 - (o.x - f.x) / 400); }); if (s > bs) { bs = s; best = y; } } f.tx = 150; f.ty = best; stepFlyQ(1 / 30); } END = null; FL = keep; return !!res; }
let END = null; const stepFlyQ = dt => { const k = DE.k, s = k.sfx, v = k.vib; k.sfx = k.vib = () => { }; try { stepFly(dt); } finally { k.sfx = s; k.vib = v; } };
const end0 = endFly; endFly = (ok, why) => END ? END(ok) : end0(ok, why);
Object.assign(DE.ACTX = DE.ACTX || {}, { rtAns: j => ans(j), rtDil: j => dil(j), rtSig: j => sig(j), rtQuit: () => quit(), flyFree: () => { K().closeModal(); fly(0, 0, { k: 'v', t: 'Vuelo libre', free: 1, z: 1, lv: 3, foe: 1, T: 1 }); } });
DE.retos = { flying: () => !!FL, start, tick, solve, quit, simFly, ans, sig, dil, frame: () => { if (FL && cv) drawFly(); }, active: () => !!(R || FL || DF), overlay: () => !!(R || FL), state: () => R || FL || DF, cancel: () => { DF = null; } };
})();
