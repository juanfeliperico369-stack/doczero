/* ============================================================
   DOC ELEMENT · BIOLOGÍA Y GRAVEDAD (la expansión)
   Lo común de los dos modos: cuarto de entrada, capítulos, historia, estrellas, monedas, premios y voces nuevas.
   S.dlc = { v: { p: {'1-1': 3}, k: {especie: 1}, f: [criaturas], b: récord }, g: { p: {}, b: récord } }
   Cada modo trae doce capítulos (NC) de diez retos. Además: practicar por tema, el reto de hoy, lo que elegiste y el final de los tres cuartos (dlc_mas.js).
   Los modos se registran con DE.dlc.modo(id, …): src/vida.js (v), src/gravedad.js (g) y src/bucle.js (h).
   ============================================================ */
'use strict';
DE.dlc = (function () {
const K = () => DE.k, S = () => K().S(), esc = DE.esc, $ = s => document.querySelector(s), M = {}, NC = 12;
const has = m => (m === 'h' ? CFG.DLC2 : CFG.DLC) !== false;
/* ---------- voces nuevas (las usan el cómic y los globos) ---------- */
const FACE = { feliz: ['M38 58 Q50 70 62 58', 1], triste: ['M39 64 Q50 55 61 64', .6], sorpresa: ['M46 61 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0', 1.25], neutral: ['M40 61 L60 61', 1], loco: ['M36 57 Q50 74 64 57 Z', 1.2], enojado: ['M39 64 Q50 57 61 64', .8] };
DE.VOCES = {
  ceiba: { n: 'La Ceiba', svg: m => { const f = FACE[m] || FACE.neutral; return `<svg viewBox="0 0 100 100"><g stroke="#12121f" stroke-width="2.6" stroke-linejoin="round"><path d="M22 100 Q36 84 34 66 L30 40 L70 40 L66 66 Q64 84 78 100Z" fill="#9a7a5a"/><path d="M30 42 Q14 40 14 28 Q16 14 32 16 Q38 4 52 7 Q68 3 72 16 Q88 18 86 32 Q84 42 70 42 Q50 34 30 42Z" fill="#5aae6a"/><path d="M26 28 Q34 20 44 26 M56 18 Q66 16 72 26" fill="none" stroke="#a8e06a"/></g><g fill="#12121f"><ellipse cx="42" cy="50" rx="3.2" ry="${4 * f[1]}"/><ellipse cx="58" cy="50" rx="3.2" ry="${4 * f[1]}"/></g><path d="${f[0]}" fill="${m === 'loco' ? '#5a2a1a' : 'none'}" stroke="#12121f" stroke-width="2.6" stroke-linecap="round"/><path d="M36 74 q5 4 2 12 M62 76 q-5 5 -1 12" stroke="#6a4f38" stroke-width="2.4" fill="none"/><circle cx="24" cy="34" r="3" fill="#ffb0d8" stroke="#12121f" stroke-width="1.6"/><circle cx="78" cy="26" r="3" fill="#ffb0d8" stroke="#12121f" stroke-width="1.6"/></svg>`; } },
  bruj: { n: 'La Brújula', svg: m => { const f = FACE[m] || FACE.neutral, a = { feliz: 24, triste: 160, sorpresa: 0, enojado: 320, loco: 75 }[m] || 45; return `<svg viewBox="0 0 100 100"><g stroke="#12121f" stroke-width="2.8"><rect x="43" y="2" width="14" height="12" rx="4" fill="#c98a3f"/><circle cx="50" cy="54" r="42" fill="#d9a04a"/><circle cx="50" cy="54" r="33" fill="#f4ead0"/></g><g stroke="#8a6a3a" stroke-width="2.4">${[0, 45, 90, 135, 180, 225, 270, 315].map(d => `<path d="M50 24 v5" transform="rotate(${d} 50 54)"/>`).join('')}</g><g transform="rotate(${a} 50 42)" stroke="#12121f" stroke-width="1.6"><path d="M50 26 L54 42 L46 42Z" fill="#e24f5f"/><path d="M50 58 L54 42 L46 42Z" fill="#5a7ac0"/></g><g fill="#12121f"><circle cx="37" cy="51" r="${3.4 * f[1]}"/><circle cx="63" cy="51" r="${3.4 * f[1]}"/></g><path d="${f[0]}" transform="translate(0 6)" fill="none" stroke="#12121f" stroke-width="2.6" stroke-linecap="round"/></svg>`; } }
};
/* ---------- estado ---------- */
const st = m => { const s = S(); if (!s.dlc) s.dlc = {}; const d = s.dlc[m] || (s.dlc[m] = m === 'v' ? { p: {}, k: {}, f: [], b: 0 } : { p: {}, b: 0 }); if (!d.m) d.m = {}; if (m === 'v') d.k.luca = 1; return d; };
const pk = (c, i) => c + '-' + i, done = (m, c) => { const p = st(m).p; for (let i = 1; i <= 10; i++) if (!p[pk(c, i)]) return false; return true; };
const free = () => !!(S().set.sandbox || S().set.aula);
const openC = (m, c) => c === 1 || free() || done(m, c - 1), openP = (m, c, i) => openC(m, c) && (i === 1 || free() || !!st(m).p[pk(c, i - 1)]);
const next = m => { for (let c = 1; c <= NC; c++) for (let i = 1; i <= 10; i++) if (!st(m).p[pk(c, i)]) return [c, i]; return null; };
const stars = m => Object.values(st(m).p).reduce((a, b) => a + b, 0);
/* ---------- pantalla ---------- */
const box = () => { let o = $('#dlcOv'); if (!o) { o = document.createElement('div'); o.id = 'dlcOv'; o.className = 'fullov'; document.body.insertBefore(o, $('#ov')); } return o; };
let CUR = null;
const show = (html, cls) => { const o = box(); o.hidden = false; o.className = 'fullov dlc ' + (cls || ''); o.innerHTML = html; return o; };
const hide = () => { const o = $('#dlcOv'); if (o) { o.hidden = true; o.innerHTML = ''; } CUR = null; };
const top = (t, right) => `<div class="bt-top"><button class="btn gh sm" data-act="dlcBack">◂ ${CUR && CUR.i ? 'Capítulos' : 'Nave'}</button><span class="mega">${esc(t)}</span>${right || ''}</div>`;
function home(m, c) {
  if (!has(m)) return K().modal(`<div class="pag">Expansión</div>${m === 'h' ? '<h2 class="mega">El Bucle</h2><p>Aprende a programar desarmando costumbres que se volvieron bucles. Doce capítulos, un taller para inventar redes y retos sin fin. Se consigue como expansión en esta misma tienda.</p>' : '<h2 class="mega">Biología y Gravedad</h2><p>Dos modos nuevos, veinticuatro capítulos, un patio de órbitas y retos sin fin. Se consigue como expansión en esta misma tienda.</p>'}<div class="row"><button class="btn gh" data-act="close">Volver a la nave</button></div>`);
  const X = M[m], n = next(m); if (X.stop) X.stop(); CUR = { m, i: 0, c: c || (CUR && CUR.m === m && CUR.c) || (n ? n[0] : 1) }; if (!openC(m, CUR.c)) CUR.c = n ? n[0] : 1; K().closeModal();
  const q = CUR.c, C = X.cap(q), p = st(m).p;
  show(top(X.n, `<span class="m">★ ${stars(m)} / ${NC * 30}</span>`) + `<div class="dl-h"><nav class="dl-c" aria-label="Capítulos">${Array.from({ length: NC }, (_, i) => i + 1).map(i => { const l = !openC(m, i); return `<button class="${i === q ? 'on' : ''}${l ? ' lock' : ''}${done(m, i) ? ' done' : ''}" data-act="dlcCap" data-arg="${m},${i}" ${l ? 'aria-disabled="true"' : ''}><b>${l ? '🔒' : i}</b><span>${esc(X.cap(i).t)}</span></button>`; }).join('')}</nav>
   <section class="dl-p"><div class="dl-v">${DE.VOCES[X.voz].svg(done(m, q) ? 'feliz' : 'neutral')}</div><div class="dl-t"><h2 class="mega">${esc(C.t)}</h2><p>${esc(C.s.slice(0, 3).reduce((a, b) => b[3].length > a.length ? b[3] : a, ''))}</p></div>
   <div class="dl-n">${Array.from({ length: 10 }, (_, i) => i + 1).map(i => { const s = p[pk(q, i)] || 0, o = openP(m, q, i), nx = n && n[0] === q && n[1] === i; return `<button class="dl-q${s ? ' done' : ''}${nx ? ' next' : ''}${o ? '' : ' lock'}" data-act="dlcGo" data-arg="${m},${q},${i}" ${o ? '' : 'aria-disabled="true"'} aria-label="Reto ${i}"><b>${o ? X.icon(q, i) : '🔒'}</b><small>${s ? '★'.repeat(s) + '☆'.repeat(3 - s) : i}</small></button>`; }).join('')}</div>
   <div class="row dl-b">${n ? `<button class="btn pri big" data-act="dlcGo" data-arg="${m},${n[0]},${n[1]}">▶ ${stars(m) ? 'Continuar' : 'Empezar'}</button>` : ''}${X.extra()}<button class="btn gh" data-act="dlcStory" data-arg="${m},${q}">Ver la historia</button></div><div class="row dl-b dl-x"><button class="btn sm" data-act="dlcHoy" data-arg="${m}">☀ Reto de hoy${st(m).h === dia() ? ' ✓' : ''}</button><button class="btn sm" data-act="dlcTemas" data-arg="${m}">Practicar un tema</button><button class="btn sm gh" data-act="dlcElegi" data-arg="${m}">Lo que elegiste</button></div></section></div>`, 'home'); const on = $('#dlcOv .dl-c .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function story(m, c, cb) { const C = M[m].cap(c), E = !cb && done(m, c) && C.e; DE.ui.slides(E ? [...C.s, ...(typeof E === 'function' ? E() : E)] : C.s, cb || (() => { })); } // al releer un capítulo terminado sale también su cierre
function go(m, c, i) {
  if (!has(m)) return home(m); if (!openP(m, c, i)) return K().toast('Resuelve primero el reto anterior', 'bad');
  K().closeModal(); const s = S(), key = 'd' + m + c, start = () => { CUR = { m, c, i }; if (i === 10) return dilema(m, c); M[m].start(c, i); };
  if (i === 1 && !s.seen[key]) { s.seen[key] = 1; K().save(); return story(m, c, start); } start();
}
/* ---------- dilema: no hay respuesta correcta; la nave recuerda lo que eliges ---------- */
function dilema(m, c) { const X = M[m], C = X.cap(c); show(top(C.t) + `<div class="gbody"><div class="dl-v big">${DE.VOCES[X.voz].svg('neutral')}</div><div class="qz"><h2 class="qzt">${esc(C.d[0])}</h2><div class="qzo" id="dlD">${C.d[1].map((o, j) => `<button class="btn" data-act="dlcDec" data-arg="${j}">${esc(o[1])}</button>`).join('')}</div><p class="m sm">No hay respuesta correcta. La nave recordará lo que elijas.</p></div></div>`); }
function dec(j) { if (!CUR || CUR.i !== 10) return; const { m, c } = CUR, o = M[m].cap(c).d[1][+j]; if (!o) return; S().dec['dlc_' + m + c] = o[0]; const b = $('#dlD'); if (b) b.outerHTML = `<p class="tl-p gold dl-r">${esc(o[2])}</p><div class="row"><button class="btn pri" data-act="dlcFin">Continuar ▸</button></div>`; K().sfx('bond'); }
/* ---------- premio: solo paga lo que mejora ---------- */
function pay(m, c, i, n) {
  const s = S(), d = st(m), k = pk(c, i), prev = d.p[k] || 0, was = done(m, c), up = Math.max(0, n - prev); d.p[k] = Math.max(prev, n);
  const fin = !was && done(m, c), co = 6 * up + (fin ? 40 : 0), xp = prev ? 4 + 6 * up : 14 + 8 * n; s.xp += xp; s.co += co;
  const got = fin ? DE.eco.dlcGifts(m + c) : []; K().save(true); K().hud(); return { co, xp, fin, got, prev };
}
function win(n, msg, note) {
  const { m, c, i } = CUR, g = pay(m, c, i, n), X = M[m], nx = next(m), E = g.fin && X.cap(c).e; K().sfx('win'); K().vib([30, 40, 60]); if (DE.ui.checkAch) DE.ui.checkAch();
  const after = () => K().modal(`<div class="res win"><div class="por big">${DE.CH.doc(n === 3 ? 'loco' : 'feliz', K().rankN())}</div><div><div class="pag">${esc(X.n)} · capítulo ${c}, reto ${i}</div><h2 class="mega">${esc(msg)}</h2><div class="stars">${[0, 1, 2].map(k => `<span class="${k < n ? 'on' : 'off'}" style="animation-delay:${.15 + k * .18}s">★</span>`).join('')}</div>${note ? `<p>${esc(note)}</p>` : ''}<div class="gains"><span>✦ +${g.xp} exp</span><span>🪙 +${g.co}</span></div>${g.fin ? `<div class="film">Terminaste «${esc(X.cap(c).t)}».</div>` : ''}${g.got.map(it => `<button class="gotit" data-act="shop" data-arg="${it.cat}"><b>🎁 ${esc(it.n)}</b><small>${esc(it.lore)}</small></button>`).join('')}<div class="row"><button class="btn pri" data-act="${nx ? 'dlcGo' : 'dlcHome'}" data-arg="${nx ? [m, ...nx] : m}">Seguir ▸</button><button class="btn gh" data-act="dlcHome" data-arg="${m}">Capítulos</button></div></div></div>`, false);
  const end = () => { if (E) DE.ui.slides(typeof E === 'function' ? E() : E, () => fin3(after)); else fin3(after); };
  if (g.fin) DE.eco.inter(m + c, end); else end();
}
function lose(msg, note) { const { m, c, i } = CUR; K().sfx('bad'); K().modal(`<div class="res"><div class="por big">${DE.CH.doc('triste', K().rankN())}</div><div><h2 class="mega">Casi</h2><p>${esc(msg)}</p>${note ? `<div class="film">${esc(note)}</div>` : ''}<div class="row"><button class="btn pri" data-act="dlcGo" data-arg="${m},${c},${i}">Intentar otra vez</button><button class="btn gh" data-act="dlcHome" data-arg="${m}">Capítulos</button></div></div></div>`, false); }
/* ---------- sin fin: cada acierto sube la dificultad; tres fallos y se acaba ---------- */
let INF = null; const dia = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const abre = (m, o) => { INF = { m, n: 0, v: 3, ...o }; CUR = { m, c: CUR ? CUR.c : 1, i: -1 }; K().closeModal(); sig(); };
/* el reto de hoy sale de la fecha: tres problemas, el mismo día los mismos para quien va en el mismo capítulo */
const sig = () => { const I = INF; if (!I.day) return M[I.m].inf(I.n, I.f ? { f: I.f } : {}); const k = I.k || 0; M[I.m].inf([0, 7, 15][k], { r: DE.mulberry([...dia() + I.m + k].reduce((a, x) => a * 31 + x.charCodeAt(0) | 0, 7) >>> 0), top: tope(I.m) }); };
const tope = m => { let c = 1; while (c < NC && openC(m, c + 1)) c++; return c; };
function temas(m) { const X = M[m], d = st(m); K().modal(`<div class="pag">${esc(X.n)}</div><h2 class="mega">Practicar un tema</h2><p class="m sm">Elige una sola cosa y repítela con números nuevos. Aquí nadie cuenta los fallos.</p><div class="dl-tm">${X.tipos().map(([id, n, c]) => { const o = openC(m, c); return `<button class="btn sm${o ? '' : ' gh'}" data-act="dlcTema" data-arg="${m},${id}" ${o ? '' : 'disabled'}><b>${esc(n)}</b><small>${o ? (d.m[id] ? '✓ ' + d.m[id] : 'Nuevo') : 'Capítulo ' + c}</small></button>`; }).join('')}</div><div class="row"><button class="btn gh" data-act="close">Volver</button></div>`); const w = $('#ov .sheet'); if (w) w.classList.add('wide'); }
/* las decisiones: se pueden releer, y la más repetida cambia el final del capítulo 12 */
const modoDe = m => { const n = { com: 0, cas: 0, sem: 0 }; for (let c = 1; c <= NC; c++) { const x = S().dec['dlc_' + m + c]; if (x in n) n[x]++; } return ['com', 'cas', 'sem'].sort((a, b) => n[b] - n[a])[0]; };
function elegi(m) { const X = M[m], L = []; for (let c = 1; c <= NC; c++) { const C = X.cap(c), x = S().dec['dlc_' + m + c], o = x && C.d[1].find(q => q[0] === x); if (o) L.push(`<div class="film"><p class="m sm">${esc(C.d[0])}</p><p><b>${esc(o[1])}</b></p><p>${esc(o[2])}</p></div>`); } K().modal(`<div class="pag">${esc(X.n)}</div><h2 class="mega">Lo que elegiste</h2>${L.length ? '<p class="m sm">Puedes repetir un dilema y cambiar de opinión. El final del capítulo 12 tiene en cuenta estas respuestas.</p>' + L.join('') : '<p>Todavía no has llegado a ningún dilema. Hay uno al final de cada capítulo.</p>'}<div class="row"><button class="btn pri" data-act="close">Volver</button></div>`); }
/* al terminar los tres modos, una sola vez */
function fin3(cb) { const s = S(); if (s.seen.dlc3 || !DE.dlcFin3 || !['v', 'g', 'h'].every(m => has(m) && done(m, NC))) return cb(); s.seen.dlc3 = 1; K().save(); DE.ui.slides(DE.dlcFin3, cb); }
const inf = { get on() { return INF; }, start(m) { abre(m, {}); },
  hit(ok, note) { if (!INF) return; const { m } = INF; if (INF.day) return hoyHit(ok, note); if (INF.f) { const d = st(m); if (ok) { INF.n++; d.m[INF.f] = Math.min(9999, (d.m[INF.f] || 0) + 1); S().co += 1; S().xp += 4; } K().sfx(ok ? 'ok' : 'bad'); K().save();
      return K().modal(`<h2 class="mega">${ok ? '¡Bien!' : 'Casi'}</h2><p>${esc(note || '')}</p><p class="m">Resueltos de este tema: ${d.m[INF.f] || 0}</p><div class="row"><button class="btn pri" data-act="dlcInfN">Otro parecido ▸</button><button class="btn gh" data-act="dlcHome" data-arg="${m}">Capítulos</button></div>`, false); }
    if (ok) { INF.n++; S().co += 1 + (INF.n % 5 === 0 ? 3 : 0); S().xp += 6; K().sfx('ok'); } else { INF.v--; K().sfx('bad'); } const d = st(m), rec = INF.n > (d.b || 0); if (rec) d.b = INF.n; K().save();
    if (INF.v <= 0) { const n = INF.n; INF = null; return K().modal(`<h2 class="mega">${n} seguidos</h2><p>${rec ? '¡Récord nuevo!' : 'Tu récord es ' + d.b + '.'} ${esc(note || '')}</p><div class="row"><button class="btn pri" data-act="dlcInf" data-arg="${m}">Otra vez</button><button class="btn gh" data-act="dlcHome" data-arg="${m}">Capítulos</button></div>`, false); }
    K().modal(`<h2 class="mega">${ok ? '¡Bien!' : 'Casi'}</h2><p>${esc(note || '')}</p><p class="m">Aciertos ${INF.n} · Intentos ${'♥'.repeat(INF.v)}</p><div class="row"><button class="btn pri" data-act="dlcInfN">Siguiente ▸</button></div>`, false); },
  next() { if (!INF) return; K().closeModal(); sig(); }, bar: () => INF && INF.day ? `<span class="m">Reto de hoy · ${(INF.k || 0) + 1} / 3</span>` : INF && INF.f ? '<span class="m">Práctica</span>' : INF ? `<span class="m">Aciertos ${INF.n} · ${'♥'.repeat(INF.v)}</span>` : '' };
function hoyHit(ok, note) { const { m } = INF, d = st(m), a = INF.k || 0, nw = d.h !== dia(); if (ok) INF.n++; K().sfx(ok ? 'ok' : 'bad'); INF.k = a + 1; if (a < 2) return K().modal(`<h2 class="mega">${ok ? '¡Bien!' : 'Casi'}</h2><p>${esc(note || '')}</p><div class="row"><button class="btn pri" data-act="dlcInfN">Siguiente ▸</button></div>`, false);
  const n = INF.n, co = nw ? 6 + 4 * n : 0; INF = null; d.h = dia(); S().co += co; S().xp += 8 * n; K().save(); K().hud(); K().modal(`<div class="pag">Reto de hoy</div><h2 class="mega">${n} de 3</h2><p>${esc(note || '')}</p>${co ? `<div class="gains"><span>🪙 +${co}</span></div>` : ''}<p class="m">Mañana hay otros tres. Si no vienes, no pierdes nada.</p><div class="row"><button class="btn pri" data-act="dlcHome" data-arg="${m}">Capítulos</button></div>`, false); }
function back() { const m = CUR && CUR.m, i = CUR && CUR.i; if (M[m] && M[m].stop) M[m].stop(); INF = null; if (i) return home(m); hide(); K().setTab('nave'); }
const arr = a => String(a).split(',');
Object.assign(DE.ACTX = DE.ACTX || {}, {
  dlcHome: m => { INF = null; home(m); }, dlcCap: a => { const [m, c] = arr(a); if (!openC(m, +c)) return K().toast('Termina el capítulo anterior', 'bad'); home(m, +c); }, dlcGo: a => { const [m, c, i] = arr(a); go(m, +c, +i); }, dlcStory: a => { const [m, c] = arr(a); story(m, +c); },
  dlcDec: j => dec(j), dlcFin: () => win(3, 'Lo pensaste'), dlcBack: () => back(), dlcInf: m => inf.start(m), dlcInfN: () => inf.next(), dlcHoy: m => { if (has(m)) abre(m, { day: 1 }); }, dlcTemas: m => { if (has(m)) temas(m); }, dlcTema: a => { const [m, f] = arr(a), t = M[m].tipos().find(x => x[0] === f); if (t && openC(m, t[2])) abre(m, { f }); }, dlcElegi: m => elegi(m)
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && CUR && $('#ov').hidden && !$('#story')) { e.stopPropagation(); back(); } });
return { NC, modoDe, temas, elegi, has, st, home, go, win, lose, show, hide, top, inf, back, done, next, stars, modo: (id, o) => { M[id] = o; }, M, get cur() { return CUR; }, active: () => !!CUR };
})();
