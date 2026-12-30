/* ============================================================
   DOC ELEMENT · EL JARDÍN (modo de biología)
   Mesa: una especie + (ambiente | parte cultivada | otra especie) = una especie nueva. Datos en vida_datos.js, dibujo en vida_arte.js.
   Retos por capítulo: 1–6 crear, 7 a 9 tres de seis clases (herencia, domo, criatura y las de dlc_mas.js: letra, familia y cadena), 10 dilema.
   ============================================================ */
'use strict';
DE.vida = (function () {
const V = DE.VD, D = DE.dlc, K = () => DE.k, esc = DE.esc, $ = s => document.querySelector(s), { SP, LIST, AMB, PAR, GR } = V;
const have = () => D.st('v').k, N = () => LIST.filter(s => have()[s.id]).length, kids = id => LIST.filter(s => s.op && (s.a === id || '*&'.includes(s.op) && s.b === id));
const OPS = [['>', '⏳', 'Evolucionar', 'Elige un ambiente'], ['!', '✂', 'Cultivar', 'Elige qué parte guardas'], ['*', '⚭', 'Cruzar', 'Elige otra especie cercana'], ['&', '⚯', 'Aliar', 'Elige con quién se junta']];
const cv = (s, cls) => `<canvas class="${cls || 'sp'}" data-sp="${s.id}" role="img" aria-label="${esc(s.name)}"></canvas>`, paint = r => (r || document).querySelectorAll('canvas[data-sp]').forEach(c => DE.VA.draw(c, SP[c.dataset.sp]));
let T = null; /* mesa: { op, a, b, g: filtro, q: objetivo, f: fallos, h: pista } */
let G = null; /* reto de herencia, terrario o criatura */
/* ---------- mesa ---------- */
function mesa(q) { G = null; T = { op: T ? T.op : '>', a: null, b: null, g: 'todo', q: q || null, f: 0, h: 0 }; draw(); }
const known = () => LIST.filter(s => have()[s.id] && (T.g === 'todo' || s.g === T.g)).sort((a, b) => b.n - a.n);
function draw() {
  const two = '*&'.includes(T.op), o = OPS.find(x => x[0] === T.op), A = T.a && SP[T.a], t = T.q && SP[T.q], S2 = T.op === '>' ? AMB : PAR, B = two ? T.b && SP[T.b] : S2[T.b];
  const need = t ? V.pathTo(T.q, have()) : [];
  D.show(D.top(t ? 'Crea: ' + t.name : 'Mesa libre', `<span class="m">❀ ${N()} / ${LIST.length}</span><button class="btn gh sm" data-act="vdBook">📖 Herbario</button>`) + `<div class="vd"><section class="vd-m">
   ${t ? `<div class="vd-q">${cv(t, 'sp sil')}<p><b class="vd-nm">${esc(t.name)}</b><b>${esc(t.note)}</b>${need.length > 1 && T.h ? `<br><span class="hl">Antes te falta: ${esc(SP[need[0]].name)}</span>` : ''}${T.h > 1 ? `<br><span class="ok">${recTxt(SP[need[0]])}</span>` : ''}</p><button class="btn gh sm" data-act="vdHint">💡 Pista</button></div>` : '<p class="m sm vd-l">Prueba lo que quieras. Cada especie guarda caminos sin descubrir: el número pequeño dice cuántos.</p>'}
   <div class="vd-o" role="tablist">${OPS.map(x => `<button class="${x[0] === T.op ? 'on' : ''}" data-act="vdOp" data-arg="${x[0]}"><i>${x[1]}</i><span>${x[2]}</span></button>`).join('')}</div>
   <div class="vd-s"><button class="vd-k" data-act="vdClr" data-arg="a" aria-label="${A ? esc(A.name) : 'Elige una especie'}">${A ? cv(A) + `<b>${esc(A.name)}</b>` : '<em>?</em><b>Elige una especie</b>'}</button><i class="vd-p">${o[1]}</i>${two ? `<button class="vd-k" data-act="vdClr" data-arg="b" aria-label="${B ? esc(B.name) : o[3]}">${B ? cv(B) + `<b>${esc(B.name)}</b>` : `<em>?</em><b>${o[3]}</b>`}</button>` : `<div class="vd-e" aria-label="${o[3]}">${Object.keys(S2).map(k => `<button class="${T.b === k ? 'on' : ''}" data-act="vdB" data-arg="${k}"><i>${S2[k][0]}</i><span>${S2[k][1]}</span></button>`).join('')}</div>`}</div>
   <button class="btn pri vd-go" data-act="vdMake" ${T.a && T.b ? '' : 'disabled'}>❀ Crear</button></section>
   <section class="vd-g"><div class="filt">${[['todo', 'Todas'], ...Object.keys(GR).map(g => [g, GR[g][0]])].filter(g => g[0] === 'todo' || LIST.some(s => s.g === g[0] && have()[s.id])).map(g => `<button class="${g[0] === T.g ? 'on' : ''}" data-act="vdF" data-arg="${g[0]}">${g[1]}</button>`).join('')}</div>
   <div class="vd-c">${known().map(s => { const l = kids(s.id).filter(x => !have()[x.id]).length; return `<button class="vd-x${T.a === s.id || T.b === s.id ? ' on' : ''}" data-act="vdPick" data-arg="${s.id}" style="--c:${GR[s.g][1]}">${cv(s)}<b>${esc(s.name)}</b>${l ? `<u aria-label="caminos sin descubrir: ${l}">${l}</u>` : ''}</button>`; }).join('')}</div></section></div>`, 'jardin');
  paint($('#dlcOv'));
}
const recTxt = s => !s.op ? 'El principio de todo' : `${esc(SP[s.a].name)} <i>${OPS.find(o => o[0] === s.op)[1]}</i> ${'*&'.includes(s.op) ? esc(SP[s.b].name) : s.op === '>' ? AMB[s.b][0] + ' ' + AMB[s.b][1] : PAR[s.b][0] + ' ' + PAR[s.b][1]}`;
const keep = f => { const c = $('.vd-c'), y = c ? c.scrollTop : 0; f(); draw(); const d = $('.vd-c'); if (d) d.scrollTop = y; };
const pick = id => { if (!T || !have()[id]) return; K().sfx('tap'); keep(() => { if ('*&'.includes(T.op) && T.a && !T.b && T.a !== id) T.b = id; else { T.a = id; if ('*&'.includes(T.op)) T.b = null; } }); };
const why = () => { const a = SP[T.a], ks = kids(a.id).filter(x => !have()[x.id]); if (T.op === '*') { const b = SP[T.b]; return b.g !== a.g && 'aniinv'.includes(a.g) !== 'aniinv'.includes(b.g) ? 'Demasiado lejanos: sus cromosomas no sabrían leerse.' : 'No dan una cría nueva. Los cruces piden parientes muy cercanos.'; }
  if (T.op === '&') return 'Se miran, se saludan y cada uno sigue por su lado.'; if (ks.length) return T.op === '!' && !ks.some(x => x.op === '!') ? 'Aquí cultivar no cambia nada. Prueba de otra forma.' : T.op === '>' && !ks.some(x => x.op === '>') ? 'El tiempo solo no le basta. Prueba de otra forma.' : 'Así no cambia mucho. Prueba con otra opción.'; return 'De esta especie ya descubriste todo.'; };
function make() {
  if (!T || !T.a || !T.b) return null; const id = V.BY[V.key(T.op, T.a, T.b)], s = id && SP[id];
  if (!s) { T.f++; K().sfx('bad'); K().vib(40); K().toast(esc(why()), 'bad'); return null; }
  const nw = !have()[id]; have()[id] = 1; K().save(); K().sfx(nw ? 'win' : 'ok');
  if (nw) { K().S().co += 2; K().S().xp += 5; if (DE.ui.checkAch) DE.ui.checkAch(); }
  if (T.q === id) { const n = T.h > 1 || T.f > 9 ? 1 : T.h || T.f > 4 ? 2 : 3; T = null; D.win(n, s.name, s.note); return id; }
  T.a = null; T.b = null; draw(); if (nw) card(id); else K().toast(esc(s.name) + ': ya la tenías'); return id;
}
function card(id) { const s = SP[id], h = have()[id]; K().modal(`<div class="vd-card"><div style="--c:${GR[s.g][1]}">${cv(s, 'sp gr' + (h ? '' : ' sil'))}</div><div><div class="pag">${GR[s.g][0]}</div><h2 class="mega">${h ? esc(s.name) : '¿Quién es?'}</h2><p>${esc(s.note)}</p>${s.g === 'fic' ? '<p class="m sm">Ficción: esta especie solo existe en la Ouroboros.</p>' : ''}<div class="sec-t">Receta</div><p id="vdR">${h || D.st('v').k['r_' + id] ? recTxt(s) : `<button class="btn sm" data-act="vdRec" data-arg="${id}">Ver receta · 🪙 3</button>`}</p><div class="row"><button class="btn pri" data-act="close">${h ? '¡Hola!' : 'Volver'}</button></div></div></div>`); paint($('#ov')); }
function book(g) { const c = g && GR[g] ? g : 'ori', l = LIST.filter(s => s.g === c); K().modal(`<h2 class="mega">Herbario</h2><p class="m sm">${N()} de ${LIST.length} especies. Las evoluciones resumen millones de años; los cruces y los cultivos pasaron de verdad.</p><div class="filt">${Object.keys(GR).map(k => `<button class="${k === c ? 'on' : ''}" data-act="vdBook" data-arg="${k}">${GR[k][0]} ${LIST.filter(s => s.g === k && have()[s.id]).length}/${LIST.filter(s => s.g === k).length}</button>`).join('')}</div><div class="vd-c lib">${l.map(s => { const h = have()[s.id]; return `<button class="vd-x${h ? '' : ' no'}" data-act="vdCard" data-arg="${s.id}" style="--c:${GR[s.g][1]}">${cv(s, h ? 'sp' : 'sp sil')}<b>${h ? esc(s.name) : '???'}</b></button>`; }).join('')}</div>${D.st('v').f.length ? `<div class="sec-t">Tus criaturas</div><div class="vd-c lib">${D.st('v').f.map((f, i) => `<div class="vd-x" style="--c:#ff9ad5"><canvas class="sp" data-cr="${i}"></canvas><b translate="no">${esc(f.n)}</b></div>`).join('')}</div>` : ''}`); const w = $('#ov .sheet'); if (w) w.classList.add('wide'); paint($('#ov')); document.querySelectorAll('canvas[data-cr]').forEach(c => DE.VA.draw(c, D.st('v').f[+c.dataset.cr].s)); }
/* ---------- reto 7 · herencia ---------- */
const RAS = [['A', 'Pétalos morados', 'Pétalos blancos', '#a86ae0', '#f8f4ff'], ['B', 'Tallo alto', 'Tallo enano'], ['E', 'Semilla lisa', 'Semilla arrugada']];
const gam = g => g.length === 2 ? [g[0], g[1]] : [g[0] + g[2], g[0] + g[3], g[1] + g[2], g[1] + g[3]];
const join = (x, y) => x.split('').map((c, i) => [c, y[i]].sort((a, b) => a < b ? -1 : 1).join('')).join('');
const fen = (g, inc) => g.match(/../g).map(p => inc ? (/[a-z]/.test(p[0]) ? 2 : /[a-z]/.test(p[1]) ? 1 : 0) : /[A-Z]/.test(p) ? 0 : 1).join('');
const cross = (x, y) => gam(x).flatMap(a => gam(y).map(b => join(a, b)));
function punnett(r, d) {
  const two = d > 2, inc = !two && d === 2, gs = two ? ['AABB', 'AaBb', 'AaBb', 'Aabb', 'aaBb', 'aabb', 'AABb'] : ['AA', 'Aa', 'aa']; let ps, tgt, fr, sol;
  for (let k = 0; k < 200; k++) { ps = Array.from({ length: 4 }, () => gs[r() * gs.length | 0]); const [i, j] = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]][r() * 6 | 0], h = cross(ps[i], ps[j]).map(g => fen(g, inc)); tgt = h[r() * h.length | 0]; fr = h.filter(x => x === tgt).length / h.length; sol = [i, j]; const all = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].filter(([a, b]) => { const z = cross(ps[a], ps[b]).map(g => fen(g, inc)); return z.filter(x => x === tgt).length / z.length === fr; }).length; if (new Set(ps).size > 2 && all < 4 && (fr < 1 || d === 1)) break; }
  return { k: 'pun', ps, tgt, fr, inc, two, sel: [], sol, err: 0 };
}
const fname = (f, inc) => f.split('').map((q, i) => inc ? ['Pétalos morados', 'Pétalos lila', 'Pétalos blancos'][+q] : RAS[i][1 + +q]).join(' · ');
const frac = f => f === 1 ? 'todas' : ({ .5: 'la mitad', .25: 'una de cada cuatro', .75: 'tres de cada cuatro', .5625: 'nueve de cada dieciséis', .1875: 'tres de cada dieciséis', .0625: 'una de cada dieciséis', .375: 'tres de cada ocho', .125: 'una de cada ocho' })[f] || Math.round(f * 16) + '/16';
const flo = (g, inc, w = 58) => { const f = fen(g, inc), c = inc ? ['#a86ae0', '#d8b8f4', '#fbf8ff'][+f[0]] : f[0] === '0' ? '#a86ae0' : '#fbf8ff', h = f[1] === '1' ? 22 : 40; return `<svg viewBox="0 0 60 80" width="${w}" aria-hidden="true"><path d="M30 78 V${66 - h}" stroke="#12121f" stroke-width="7"/><path d="M30 78 V${66 - h}" stroke="#5aae4a" stroke-width="3.4"/><g stroke="#12121f" stroke-width="2.4">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="30" cy="${54 - h}" rx="6.5" ry="9" fill="${c}" transform="rotate(${a} 30 ${64 - h})"/>`).join('')}<circle cx="30" cy="${64 - h}" r="5" fill="#ffcf2e"/></g></svg>`; };
function punUI() { const g = G, sq = g.done && (() => { const [i, j] = g.sel, a = gam(g.ps[i]), b = gam(g.ps[j]); return `<table class="pun"><tr><th></th>${b.map(x => `<th>${x}</th>`).join('')}</tr>${a.map(x => `<tr><th>${x}</th>${b.map(y => { const q = join(x, y); return `<td class="${fen(q, g.inc) === g.tgt ? 'ok' : ''}">${q}</td>`; }).join('')}</tr>`).join('')}</table>`; })();
  return `<h2 class="qzt">Elige dos plantas para que ${frac(g.fr)} de sus crías tengan: ${fname(g.tgt, g.inc)}</h2><p class="m sm">${g.inc ? 'Aquí ninguna letra manda del todo: Aa sale lila.' : 'La letra mayúscula domina. Una cría recibe una letra de cada padre.'}</p><div class="pn">${g.ps.map((p, i) => `<button class="pn-c${g.sel.includes(i) ? ' sel' : ''}" data-act="vdPar" data-arg="${i}">${flo(p, g.inc)}<b translate="no">${p}</b></button>`).join('')}</div>${sq || ''}<button class="btn pri" data-act="vdChk" ${g.sel.length === 2 ? '' : 'disabled'}>⚭ Cruzar</button>`; }
/* ---------- reto 8 · terrario ---------- */
const simT = (e, c, z) => { let p = e.P, a = c, b = z; const h = [[p, a, b]]; for (let i = 0; i < 60; i++) { const pp = p + e.r * p * (1 - p / e.P) - e.a * p * a, aa = a + e.b * p * a - e.m * a - e.c * a * b, bb = b + e.d * a * b - e.n * b; p = Math.max(0, pp); a = Math.max(0, aa); b = Math.max(0, bb); if (a < .8) a = 0; if (b < .8) b = 0; if (p < 1) p = 0; h.push([p, a, b]); } return h; };
const alive = h => h[60].every(x => x > .8);
function terr(r, d) {
  const N1 = [['Pasto', 'Conejos', 'Zorros'], ['Algas', 'Caracoles', 'Cangrejos'], ['Trébol', 'Grillos', 'Ranas'], ['Musgo', 'Ácaros', 'Arañas']][r() * 4 | 0]; let e, sol, n;
  for (let k = 0; k < 90; k++) { e = { P: 100, r: .5 + r() * .5, a: .008 + r() * .008, b: .0035 + r() * .003, m: .08 + r() * .06, c: .014 + r() * .014, d: .003 + r() * .003, n: .05 + r() * .06 }; sol = null; n = 0; for (let c = 2; c <= 60; c += 2) for (let z = 1; z <= 20; z++) if (alive(simT(e, c, z))) { n++; if (!sol || r() < .06) sol = [c, z]; } const f = n / 600, w = [[.3, .75], [.15, .5], [.05, .3]][d - 1]; if (f > w[0] && f < w[1]) break; if (k === 89 && !sol) k = 0; }
  return { k: 'ter', e, N1, c: 30, z: 10, sol, err: 0, h: null };
}
function terUI() { const g = G; return `<h2 class="qzt">Llena el domo para que las tres especies sigan vivas después de 60 semanas</h2><div class="tr"><canvas id="trC" width="720" height="300" role="img" aria-label="Poblaciones semana a semana"></canvas><div class="sl">${sld('c', g.N1[1], 2, 60, 2, g.c, '')}${sld('z', g.N1[2], 1, 20, 1, g.z, '')}<p class="m sm">${g.N1[0]}: 100. Muchos comedores acaban la comida; muy pocos no sostienen al cazador.</p></div></div><button class="btn pri" data-act="vdChk">▶ Dejar pasar el tiempo</button>`; }
function terDraw() { const c = $('#trC'); if (!c || !G) return; const x = c.getContext('2d'), h = G.h; x.fillStyle = '#fbf2dd'; x.fillRect(0, 0, 720, 300); x.strokeStyle = 'rgba(18,18,31,.15)'; for (let i = 0; i < 13; i++) { x.beginPath(); x.moveTo(i * 60, 0); x.lineTo(i * 60, 300); x.stroke(); } if (!h) return; const mx = Math.max(...h.flat(), 100), n = Math.min(60, G.t | 0); [['#3f9a4a', [], 0], ['#d9703a', [12, 6], 1], ['#4a5ac0', [3, 5], 2]].forEach(([k, ds, j]) => { x.strokeStyle = k; x.lineWidth = 5; x.setLineDash(ds); x.beginPath(); for (let i = 0; i <= n; i++) x[i ? 'lineTo' : 'moveTo'](i * 12, 288 - h[i][j] / mx * 270); x.stroke(); x.setLineDash([]); x.fillStyle = k; x.font = '700 20px Cuerpo,sans-serif'; x.fillText(DE.i18n.t(G.N1[j]), 10 + j * 150, 24); }); }
/* ---------- reto 9 · criatura ---------- */
const SIL = ['lu', 'mo', 'ka', 'ri', 'zen', 'ta', 'vo', 'ne', 'qui', 'bra', 'sol', 'pi', 'dru', 'ma', 'xa', 'fe'];
function cria(r) { const w = V.ADA.map(a => r() * 3 | 0), nm = Array.from({ length: 2 + (r() * 2 | 0) }, () => SIL[r() * SIL.length | 0]).join(''), col = ['#7ac9b0', '#e08a5a', '#8f9ae0', '#d86a9a', '#a8c45a', '#c9a0e8', '#5ab0d8', '#e0c05a']; return { k: 'cri', w, v: [null, null, null, null], n: nm[0].toUpperCase() + nm.slice(1), c: [col[r() * 8 | 0], col[r() * 8 | 0]], err: 0, ord: V.ADA.map(() => [0, 1, 2].sort(() => r() - .5)) }; }
const criS = g => ({ id: g.n, art: ['criatura', g.c[0], g.c[1]], p: g.v.map(x => x == null ? 2 : x) });
function criUI() { const g = G; return `<h2 class="qzt">Diseña a alguien que pueda vivir ahí</h2><div class="cr"><div class="cr-p"><canvas id="crC" class="sp gr"></canvas><b class="mega" translate="no">${esc(g.n)}</b></div><div class="cr-o">${V.ADA.map((a, i) => `<div><p><b>${a.n}:</b> ${esc(a.o[g.w[i]][0])}</p><div class="row">${g.ord[i].map(j => `<button class="btn sm${g.v[i] === j ? ' pri' : ' gh'}${g.bad && g.bad[i] === j ? ' no' : ''}" data-act="vdAda" data-arg="${i},${j}">${esc(a.o[j][1])}</button>`).join('')}</div></div>`).join('')}</div><button class="btn pri" data-act="vdChk" ${g.v.every(x => x != null) ? '' : 'disabled'}>❀ Darle vida</button></div>`; }
/* ---------- controles compartidos ---------- */
const sld = (k, n, a, b, s, v, u) => `<label class="sldr"><span><b>${n}</b><output id="o_${k}">${String(v).replace('.', ',')} ${u}</output></span><span class="sldc"><button data-act="dlStep" data-arg="${k},-1" aria-label="menos">−</button><input type="range" id="s_${k}" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${v}" aria-label="${n}"><button data-act="dlStep" data-arg="${k},1" aria-label="más">+</button></span></label>`;
const KX = {}, TIT = { pun: 'Herencia', ter: 'El domo', cri: 'Taller de criaturas' }, KIN = ['pun-cad-cri', 'arb-ter-cri', 'adn-pun-ter', 'arb-pun-cri', 'pun-cad-ter', 'adn-pun-cad', 'pun-adn-arb', 'cad-pun-cri', 'arb-ter-cri', 'adn-pun-ter', 'adn-pun-arb', 'arb-cad-cri'].map(x => x.split('-'));
const haz = (k, r, d) => { G = k === 'pun' ? punnett(r, d) : k === 'ter' ? terr(r, d) : k === 'cri' ? cria(r) : { k, err: 0, ...KX[k].mk(r, d) }; };
function ui() { const X = KX[G.k], u = X ? X.ui(G) : { pun: punUI, ter: terUI, cri: criUI }[G.k](), t = TIT[G.k] || X.t; D.show(D.top(t, D.inf.bar()) + `<div class="gbody dl-g">${u}</div>`, 'jardin'); if (G.k === 'cri') DE.VA.draw($('#crC'), criS(G)); if (G.k === 'ter') terDraw(); if (X) paint($('#dlcOv')); }
function res(ok, msg, note) {
  if (ok) { const n = G.err === 0 ? 3 : G.err === 1 ? 2 : 1, g = G; if (g.k === 'cri') { const f = D.st('v').f; f.unshift({ n: g.n, s: criS(g) }); f.length = Math.min(f.length, 24); } G = null; return D.inf.on ? D.inf.hit(true, note) : D.win(n, msg, note); }
  G.err++; if (D.inf.on && !(KX[G.k] && G.err < 2)) { G = null; return D.inf.hit(false, note); } K().sfx('bad'); if (G.err > 3) { G = null; return D.lose(msg, note); } K().toast(esc(note || msg), 'bad'); return ui();
}
function chk() {
  const g = G; if (!g) return; if (KX[g.k]) return KX[g.k].go(g, res);
  if (g.k === 'pun') { if (g.sel.length < 2 || g.wait) return; const h = cross(g.ps[g.sel[0]], g.ps[g.sel[1]]).map(q => fen(q, g.inc)), f = h.filter(x => x === g.tgt).length / h.length, ok = f === g.fr; g.done = 1; g.wait = 1; ui(); const fin = () => { if (G !== g) return; g.wait = 0; res(ok, ok ? 'Cría perfecta' : 'Otra proporción', ok ? 'Cada cuadro de la tabla es igual de probable. Eso es todo el secreto.' : f ? `Con esa pareja sale en ${frac(f)}.` : 'Con esa pareja no sale nunca.'); if (!ok && G) { g.sel = []; g.done = 0; ui(); } }; return K().quiet() ? fin() : setTimeout(fin, 1300); }
  if (g.k === 'ter') { if (g.run) return; g.h = simT(g.e, g.c, g.z); g.t = 0; g.run = 1; if (K().quiet()) { g.t = 60; tick(0); } return; }
  const bad = g.v.map((x, i) => x === g.w[i] ? null : x), i = bad.findIndex(x => x != null); if (i < 0) return res(true, g.n, V.ADA.map((a, j) => a.o[g.w[j]][2]).join(' ')); g.bad = bad; res(false, 'No sobreviviría', V.ADA[i].n + ': ' + V.ADA[i].o[g.w[i]][2]);
}
function tick(dt) { const g = G; if (!g || g.k !== 'ter' || !g.run) return; g.t += dt * 30; terDraw(); if (g.t < 60) return; g.run = 0; g.t = 60; terDraw(); const e = g.h[60], ok = alive(g.h), j = e.findIndex(x => x <= .8); res(ok, ok ? 'Equilibrio' : 'El domo se apagó', ok ? 'Suben y bajan, pero ninguna gana del todo. A eso se le llama equilibrio.' : ['Se acabó la comida: había demasiados comedores.', 'Los cazadores se comieron a todos.', 'Los cazadores no encontraron qué comer.'][j]); if (G) terDraw(); }
function start(c, i) {
  if (i <= 6) return mesa(V.CAP[c - 1].q[i - 1]); T = null; const r = DE.mulberry(c * 977 + i * 31 + D.st('v').b * 0 + (Date.now() & 255)), d = c < 4 ? 1 : c < 8 ? 2 : 3; haz(KIN[c - 1][i - 7], r, d); ui();
}
function inf(n, o = {}) { T = null; const r = o.r || DE.mulberry(Date.now() & 0xffffff), d = n < 4 ? 1 : n < 9 ? 2 : 3, A = ['pun', 'cad', 'ter', 'adn', 'cri', 'arb']; haz(o.f || (o.r ? A[r() * 6 | 0] : A[n % 6]), r, d); ui(); }
/* la prueba automática juega con las mismas funciones que la persona */
function solve() {
  if (T) { const q = T.q; for (const id of V.pathTo(q || T.a, have())) { const s = SP[id]; T.op = s.op; T.a = s.a; T.b = s.b; make(); K().closeModal(); } return; }
  const g = G; if (!g) return; if (KX[g.k]) return KX[g.k].solve(g, res); if (g.k === 'pun') g.sel = g.sol.slice(); else if (g.k === 'ter') { g.c = g.sol[0]; g.z = g.sol[1]; } else g.v = g.w.slice(); chk();
}
Object.assign(DE.ACTX = DE.ACTX || {}, {
  vdOp: o => { if (T && OPS.some(x => x[0] === o)) keep(() => { T.op = o; T.b = null; }); }, vdB: k => { if (T) keep(() => { T.b = k; }); K().sfx('tap'); }, vdPick: id => pick(id), vdClr: k => { if (T) keep(() => { T[k] = null; }); }, vdMake: () => make(), vdF: g => { if (T) { T.g = g; draw(); } },
  vdHint: () => { if (T) { T.h = Math.min(2, T.h + 1); draw(); } }, vdBook: g => book(g), vdCard: id => card(id), vdFree: () => { mesa(); if (D.cur) D.cur.i = -1; },
  vdRec: id => { const s = K().S(); if (s.co < 3) return K().toast('Te faltan monedas. Cada especie nueva da dos.', 'bad'); s.co -= 3; D.st('v').k['r_' + id] = 1; K().save(); K().hud(); card(id); },
  vdPar: i => { if (!G || G.wait) return; const s = G.sel, j = s.indexOf(+i); if (j >= 0) s.splice(j, 1); else { if (s.length > 1) s.shift(); s.push(+i); } K().sfx('tap'); ui(); }, vdAda: a => { const [i, j] = a.split(',').map(Number); if (G) { G.v[i] = j; K().sfx('tap'); ui(); } }, vdChk: () => chk(),
  dlStep: a => { const [k, d] = a.split(','), e = $('#s_' + k); if (!e || e.disabled) return; const n = DE.clamp(Math.round((+e.value + d * +e.step) * 1e6) / 1e6, +e.min, +e.max); e.value = n; e.dispatchEvent(new Event('input', { bubbles: true })); }
});
document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k || !G || !(k in G) || G.k !== 'ter') return; G[k] = +e.target.value; $('#o_' + k).textContent = G[k]; });
D.modo('v', { n: 'El Jardín', voz: 'ceiba', cap: c => V.CAP[c - 1], tipos: () => ['pun', 'ter', 'cri', 'adn', 'arb', 'cad'].map(k => [k, TIT[k] || KX[k].t, 1 + KIN.findIndex(a => a.includes(k))]), icon: (c, i) => i <= 6 ? '❀' : i === 10 ? '⚖' : ({ pun: '⚭', ter: '◠', cri: '✎' })[KIN[c - 1][i - 7]] || KX[KIN[c - 1][i - 7]].ic, start, inf, stop: () => { T = G = null; }, extra: () => '<button class="btn" data-act="dlcInf" data-arg="v">∞ Sin fin</button><button class="btn" data-act="vdFree">❀ Mesa libre</button><button class="btn gh" data-act="vdBook">📖 Herbario</button>' });
return { KX, ui, cv, res, start, tick, solve, make, pick, sld, mesa: () => T, reto: () => G, punnett, terr, cria, count: N, simT, alive };
})();
