/* ============================================================
   LABORATORIO MOLECULAR (canvas) con plano guía
   ============================================================ */
const Lab = { atoms: [], bonds: [], sel: null, uid: 1, view: { x: 0, y: 0, z: 1 }, hist: [], mode: 'mol', dirty: true, ghost: null, hover: null };
const A = id => Lab.atoms.find(a => a.id === id);
const bsum = id => Lab.bonds.reduce((s, b) => s + (b.a === id || b.b === id ? b.o : 0), 0);
const deg = id => Lab.bonds.reduce((s, b) => s + (b.a === id || b.b === id ? 1 : 0), 0);
const cap = a => a.mono ? 2 - deg(a.id) : D.maxVal(a.el) - bsum(a.id);
const need = a => { if (a.mono) return 0; const f = D.freeOf(a.el, bsum(a.id)); return f < 0 ? 0 : f; };
const bondOf = (x, y) => Lab.bonds.find(b => (b.a === x && b.b === y) || (b.a === y && b.b === x));
const nbrs = id => Lab.bonds.filter(b => b.a === id || b.b === id).map(b => A(b.a === id ? b.b : b.a)).filter(Boolean);
function snap() { Lab.hist.push(JSON.stringify([Lab.atoms, Lab.bonds, Lab.uid])); if (Lab.hist.length > 40) Lab.hist.shift(); }
function undo() { const s = Lab.hist.pop(); if (!s) return toast('Nada que deshacer'); if (MIS) MIS.u = (MIS.u || 0) + 1; [Lab.atoms, Lab.bonds, Lab.uid] = JSON.parse(s); Lab.sel = null; syncGhost(); redraw(); }
function redraw() { Lab.dirty = true; }
function syncGhost() { const g = Lab.ghost; if (!g) return; g.atoms.forEach(s => s.f = null); Lab.atoms.forEach(a => { if (a.slot != null && g.atoms[a.slot]) g.atoms[a.slot].f = a.id; }); }
let CW = 300, CHh = 300, DPR = 1, ctx = null;
function resize() { const pg = $('#story .pgc'); if (pg && SLIDES) DE.tinta.page(pg, SI, SLIDES[SI][0]);
  const cv = $('#cv'); if (!cv) return; const r = cv.parentElement.getBoundingClientRect();
  if (r.width < 2) return; DPR = DE.set.dpr(); CW = r.width; CHh = r.height;
  cv.width = Math.round(CW * DPR); cv.height = Math.round(CHh * DPR); ctx = cv.getContext('2d'); redraw();
}
const w2s = (x, y) => [(x - Lab.view.x) * Lab.view.z + CW / 2, (y - Lab.view.y) * Lab.view.z + CHh / 2];
const s2w = (x, y) => [(x - CW / 2) / Lab.view.z + Lab.view.x, (y - CHh / 2) / Lab.view.z + Lab.view.y];
const rad = a => a.mono ? 0 : a.el === 'H' ? 13 : 19;
/* los átomos de la vida llevan su propia tinta, cerca del código de color de los modelos moleculares (CPK) */
const TIN = { H: '#f1e3c0', C: '#93a3a1', N: '#74a3da', O: '#ef6a55', S: '#f0cf4a', P: '#f08a45', F: '#b3d264', Cl: '#8fcf6e', Br: '#cc7f50', I: '#a893d6' };
const colOf = el => { if (TIN[el]) return TIN[el]; const z = D.SYM[el]; return z ? D.CAT[D.catOf(z)][1] : '#fff'; };
function freeSpot() {
  const cx = Lab.view.x, cy = Lab.view.y;
  for (let r = 0; r < 14; r++) for (let k = 0, n = Math.max(1, r * 6); k < n; k++) {
    const g = k / n * Math.PI * 2, x = cx + Math.cos(g) * r * 72, y = cy + Math.sin(g) * r * 72;
    if (!Lab.atoms.some(a => Math.hypot(a.x - x, a.y - y) < (a.mono ? 80 : 58)) && !(Lab.ghost && Lab.ghost.atoms.some(s => !s.f && Math.hypot(s.x - x, s.y - y) < 40))) return { x, y };
  }
  return { x: cx, y: cy };
}
function nearSpot(p, L, skip) {
  const nb = nbrs(p.id).filter(n => n.id !== skip); let best = { x: p.x + L, y: p.y }, bs = -1e9;
  for (let k = 0; k < 16; k++) {
    const g = k / 16 * Math.PI * 2 - Math.PI / 2, x = p.x + Math.cos(g) * L, y = p.y + Math.sin(g) * L; let sc = 0;
    for (const n of nb) { let d = Math.abs(Math.atan2(n.y - p.y, n.x - p.x) - g) % (Math.PI * 2); if (d > Math.PI) d = Math.PI * 2 - d; sc -= Math.max(0, 1.3 - d) * 12; }
    for (const o of Lab.atoms) { if (o.id === skip) continue; const dd = Math.hypot(o.x - x, o.y - y); if (dd < 52) sc -= 52 - dd; }
    if (sc > bs) { bs = sc; best = { x, y }; }
  }
  return best;
}
function pickNext(n, s) {
  if (n && !n.mono && need(n) > 0) { Lab.sel = n.id; return; }
  if (n && n.mono && cap(n) > 0) { Lab.sel = n.id; return; }
  if (s && !s.mono && need(s) > 0) { Lab.sel = s.id; return; }
  const st = s || n; if (!st) { Lab.sel = null; return; }
  const seen = new Set([st.id]), q = [st.id];
  while (q.length) { const v = q.shift(), a = A(v); if (a && !a.mono && need(a) > 0) { Lab.sel = v; return; } for (const b of Lab.bonds) { const u = b.a === v ? b.b : b.b === v ? b.a : null; if (u != null && !seen.has(u)) { seen.add(u); q.push(u); } } }
  Lab.sel = null;
}
/* ranura del plano para un elemento: junto a la selección, junto a algo colocado, o la primera */
function ghostSlot(el) {
  const g = Lab.ghost; if (!g) return -1;
  const free = g.atoms.map((s, i) => !s.f && s.el === el ? i : -1).filter(i => i >= 0); if (!free.length) return -1;
  const filled = new Set(g.atoms.map((s, i) => s.f ? i : -1).filter(i => i >= 0));
  const adj = i => g.bonds.filter(b => b.a === i || b.b === i).map(b => b.a === i ? b.b : b.a);
  const selSlot = Lab.sel != null && A(Lab.sel) ? A(Lab.sel).slot : null;
  if (selSlot != null) { const c = free.find(i => adj(i).includes(selSlot)); if (c != null) return c; }
  const c = free.find(i => adj(i).some(j => filled.has(j))); if (c != null) return c;
  if (!filled.size) { const heavy = free.slice().sort((a, b) => adj(b).length - adj(a).length); return heavy[0]; }
  return -1;
}
function fillSlot(a, i) {
  const g = Lab.ghost; a.slot = i; g.atoms[i].f = a.id; a.x = g.atoms[i].x; a.y = g.atoms[i].y;
  g.bonds.forEach(b => { if (b.a !== i && b.b !== i) return; const j = b.a === i ? b.b : b.a, o = g.atoms[j].f; if (o && !bondOf(a.id, o) && cap(a) > 0 && cap(A(o)) > 0) Lab.bonds.push({ a: o, b: a.id, o: 1 }); });
}
function spawn(el) {
  if (Lab.atoms.length >= 90) return toast('Mesa llena: sintetiza o limpia el laboratorio', 'bad');
  snap(); const s = Lab.sel != null ? A(Lab.sel) : null, na = { id: Lab.uid++, el, x: 0, y: 0 };
  const gi = ghostSlot(el);
  if (gi >= 0) { Lab.atoms.push(na); fillSlot(na, gi); sfx('bond'); pickNext(na, s && bondOf(s.id, na.id) ? s : null); }
  else if (s && !s.mono && cap(s) > 0 && D.maxVal(el) > 0) { Object.assign(na, nearSpot(s, el === 'H' || s.el === 'H' ? 46 : 64)); Lab.atoms.push(na); Lab.bonds.push({ a: s.id, b: na.id, o: 1 }); sfx('bond'); pickNext(na, s); }
  else { Object.assign(na, freeSpot()); Lab.atoms.push(na); Lab.sel = D.maxVal(el) > 0 ? na.id : null; sfx('tap'); }
  vib(6); redraw(); return na.id;
}
function spawnMono(id) {
  snap(); const s = Lab.sel != null ? A(Lab.sel) : null, na = { id: Lab.uid++, el: id, mono: id, x: 0, y: 0 };
  if (s && s.mono && cap(s) > 0) { Object.assign(na, nearSpot(s, 96)); Lab.atoms.push(na); Lab.bonds.push({ a: s.id, b: na.id, o: 1 }); sfx('bond'); Lab.sel = na.id; }
  else { Object.assign(na, freeSpot()); Lab.atoms.push(na); Lab.sel = na.id; sfx('tap'); }
  redraw(); return na.id;
}
/* une dos átomos si las reglas lo permiten; devuelve '' o el motivo */
function link(s, a) {
  if (!!s.mono !== !!a.mono) return 'Los monómeros solo se unen con monómeros';
  if (bondOf(s.id, a.id)) return 'ya';
  if (cap(s) < 1 || cap(a) < 1) { const f = cap(s) < 1 ? s : a; return f.mono ? 'Cada monómero se une como máximo a dos vecinos' : f.el + ' no tiene manos libres (valencia ' + D.valence(f.el).join(' o ') + ')'; }
  snap(); Lab.bonds.push({ a: s.id, b: a.id, o: 1 }); sfx('bond'); vib(8); return '';
}
function tapAtom(id) {
  const a = A(id); if (!a) return;
  if (Lab.sel == null || Lab.sel === id || !A(Lab.sel)) { Lab.sel = Lab.sel === id ? null : id; sfx('tap'); redraw(); return; }
  const s = A(Lab.sel), why = link(s, a);
  if (why === 'ya') { Lab.sel = id; sfx('tap'); }
  else if (why) { toast(esc(why)); Lab.sel = id; }
  else if (a.mono) Lab.sel = a.id; else pickNext(a, s);
  redraw();
}
function tapBond(b) {
  snap(); const x = A(b.a), y = A(b.b);
  if (x.mono || b.o >= 3 || cap(x) < 1 || cap(y) < 1) { Lab.bonds.splice(Lab.bonds.indexOf(b), 1); sfx('bad'); toast('Enlace borrado'); }
  else { b.o++; sfx('bond'); vib(8); toast(b.o === 2 ? 'Enlace DOBLE: cada átomo usa 2 manos' : 'Enlace TRIPLE: 3 manos cada uno'); }
  redraw();
}
function dropAtom(id) { // al soltar un átomo arrastrado: se une al que tenga debajo o encaja en su plano
  const a = A(id); if (!a) return; const t = Lab.atoms.find(o => o.id !== id && (o.mono ? Math.abs(o.x - a.x) < 50 && Math.abs(o.y - a.y) < 26 : Math.hypot(o.x - a.x, o.y - a.y) < 34));
  Lab.hover = null;
  if (t) {
    const why = link(t, a); if (why && why !== 'ya') toast(esc(why), 'bad');
    Object.assign(a, nearSpot(t, a.mono ? 96 : (a.el === 'H' || t.el === 'H') ? 46 : 64, a.id));
    if (!why) pickNext(a, t); redraw(); return;
  }
  const g = Lab.ghost;
  if (g && a.slot == null) { const i = g.atoms.findIndex(s => !s.f && s.el === a.el && Math.hypot(s.x - a.x, s.y - a.y) < 30); if (i >= 0) { fillSlot(a, i); sfx('bond'); } }
  redraw();
}
function delSel() {
  if (Lab.sel == null) return toast('Selecciona un átomo para borrarlo');
  snap(); const id = Lab.sel, nb = nbrs(id)[0];
  Lab.atoms = Lab.atoms.filter(a => a.id !== id); Lab.bonds = Lab.bonds.filter(b => b.a !== id && b.b !== id);
  Lab.sel = nb ? nb.id : null; syncGhost(); sfx('tap'); redraw();
}
function clearLab(silent) { if (!Lab.atoms.length) return; if (!silent) snap(); Lab.atoms = []; Lab.bonds = []; Lab.sel = null; syncGhost(); redraw(); }
const AUTOH = new Set(['B', 'C', 'N', 'O', 'Si', 'P', 'S', 'F', 'Cl', 'Br', 'I']);
function autoH() {
  const tg = Lab.atoms.filter(a => !a.mono && AUTOH.has(a.el) && need(a) > 0);
  if (!tg.length) return toast('No hay manos libres que llenar con hidrógeno');
  if (!labEls().includes('H')) return toast('Aún no tienes hidrógeno', 'bad');
  const c = MIS && MIS.ch ? 0 : dOf(curL()).ah; if (c && S.en < c) return toast('⚡H cuesta ⚡' + c + ' en este nivel', 'bad');
  snap(); let n = 0; S.en -= c;
  tg.forEach(a => { for (let k = need(a); k > 0; k--) { const h = { id: Lab.uid++, el: 'H', ...nearSpot(a, 46) }; Lab.atoms.push(h); Lab.bonds.push({ a: a.id, b: h.id, o: 1 }); n++; } });
  Lab.sel = null; sfx('bond'); toast('⚡H: ' + n + ' hidrógenos' + (c ? ' · −⚡' + c : '')); hud(); redraw();
}
function toGraph(list) {
  const atoms = list || Lab.atoms, ix = new Map(atoms.map((a, i) => [a.id, i]));
  return { atoms: atoms.map(a => ({ el: a.el, mono: a.mono })), bonds: Lab.bonds.filter(b => ix.has(b.a) && ix.has(b.b)).map(b => ({ a: ix.get(b.a), b: ix.get(b.b), o: b.o })) };
}
function identify(sg) {
  const n = sg.atoms.length;
  if (sg.atoms.every(a => a.mono)) {
    const dg = sg.atoms.map(() => 0); sg.bonds.forEach(b => { dg[b.a]++; dg[b.b]++; });
    if (n < 3) return { ok: false, msg: 'Cadena muy corta: une al menos 3 monómeros.' };
    if (sg.bonds.length !== n - 1 || dg.some(d => d > 2)) return { ok: false, msg: 'Un polímero lineal es una cadena sin ramas ni anillos.' };
    const ms = [...new Set(sg.atoms.map(a => a.mono))].sort(), mk = ms.join('+'), pid = DB.polyByKey[mk];
    if (pid) return { ok: true, kind: 'poly', id: pid, n };
    const id = 'XP' + D.djb(mk), tags = {};
    ms.forEach(m => { const p = Object.values(DB.poly).find(q => q.mk === m); const t = p ? p.tags : { seal: 2 }; for (const k in t) tags[k] = Math.min(3, Math.max(tags[k] || 0, t[k])); });
    return { ok: true, kind: 'hyb', id, n, def: { id, key: 'P:' + mk, f: '(' + ms.map(m => DB.comp[m].f).join('/') + ')n', name: 'Copolímero experimental ' + 'ΑΒΓΔΕΖΗΘ'[parseInt(D.djb(mk), 36) % 8] + '-' + ms.length, tags, hyb: 1, poly: 1, groups: ['copolímero'], desc: 'Cadena teórica que alterna ' + ms.map(m => DB.comp[m].name).join(', ') + '. Sus propiedades combinan las de cada homopolímero.' } };
  }
  if (n === 1) {
    const el = sg.atoms[0].el, z = D.SYM[el], c = D.catOf(z);
    if (D.maxVal(el) === 0 || ['alk', 'alkt', 'tran', 'post', 'lan', 'act', 'metd'].includes(c)) return { ok: true, kind: 'el', id: 'el:' + el };
    return { ok: false, msg: 'Un ' + D.elem(z).name + ' solo es un radical: le sobran ' + D.maxVal(el) + ' mano(s). Únelo a algo.' };
  }
  const sums = D.bondSums(sg), bad = sg.atoms.map((a, i) => D.valence(a.el).includes(sums[i]) ? null : a.el).filter(Boolean);
  if (bad.length) return { ok: false, msg: 'Inestable: ' + bad.length + ' átomo(s) con manos libres (' + [...new Set(bad)].join(', ') + '). Mira los puntos rosados.' };
  const key = D.molKey(sg), id = DB.byKey[key];
  if (id) return { ok: true, kind: 'mol', id };
  const def = D.makeHybrid(sg); return { ok: true, kind: 'hyb', id: def.id, def };
}
function layoutOf(list) {
  const cx = list.reduce((s, a) => s + a.x, 0) / list.length, cy = list.reduce((s, a) => s + a.y, 0) / list.length, ix = new Map(list.map((a, i) => [a.id, i]));
  return { a: list.map(a => [a.mono ? '*' + a.mono : a.el, Math.round(a.x - cx), Math.round(a.y - cy)]), b: Lab.bonds.filter(b => ix.has(b.a) && ix.has(b.b)).map(b => [ix.get(b.a), ix.get(b.b), b.o]) };
}
function store(id, k, lay) { const first = !S.fr[id]; const e = S.fr[id] || (S.fr[id] = { c: 0, t: Date.now() }); e.c += k || 1; if (!e.lay && lay) e.lay = lay; if (first) dotFr(); return first; }
function synth() {
  if (!Lab.atoms.length) { toast('El laboratorio está vacío: toca un átomo de la bandeja'); return []; }
  const g = toGraph(), comps = D.components(g), made = [], fails = [], gone = new Set();
  for (const c of comps) {
    const sg = D.subgraph(g, c), list = c.map(i => Lab.atoms[i]), r = identify(sg);
    if (!r.ok) { fails.push(r); continue; }
    if (S.set.kids && DE.sombra.DARK.has(r.id)) { fails.push({ ok: false, msg: 'Esa molécula está cerrada en el modo educativo.' }); continue; }
    if (r.kind === 'el') { if (S.el[r.id.slice(3)] !== 1) S.el[r.id.slice(3)] = 1; list.forEach(a => gone.add(a.id)); made.push(r); continue; }
    if (r.kind === 'hyb' && !S.hyb[r.id]) { S.hyb[r.id] = r.def; S.st.hyb++; }
    r.first = store(r.id, 1, list.length <= 70 ? layoutOf(list) : null); made.push(r); list.forEach(a => gone.add(a.id));
  }
  if (made.length) {
    S.st.synth += made.length; const cvr = $('#cv').getBoundingClientRect(), goneA = Lab.atoms.filter(a => gone.has(a.id));
    goneA.slice(0, 3).forEach(a => { const [x, y] = w2s(a.x, a.y); boom(cvr.left + x, cvr.top + y); });
    if (goneA.length) { const cx = goneA.reduce((q, a) => q + a.x, 0) / goneA.length, cy = goneA.reduce((q, a) => q + a.y, 0) / goneA.length, t = performance.now() / 1000; goneA.forEach(a => { Lab.vanish.push({ x: a.x, y: a.y, el: a.el, mono: a.mono, cx, cy, t0: t }); fxBurst(a.x, a.y, [a.mono ? '#8ccf8a' : colOf(a.el), '#f0b435'], 5); }); made.forEach((m, k) => Lab.labels.push({ x: cx, y: cy - 20 - k * 22, text: (m.first ? '¡NUEVO! ' : '') + D.fUni(nameOf(m.id).f), c: m.kind === 'hyb' ? '#ef5f54' : m.first ? '#f0b435' : '#8ccf8a', t0: t })); }
    Lab.atoms = Lab.atoms.filter(a => !gone.has(a.id)); Lab.bonds = Lab.bonds.filter(b => !gone.has(b.a) && !gone.has(b.b)); Lab.sel = null; Lab.hist = []; syncGhost();
    made.forEach(r => toast((r.first ? '¡NUEVO! ' : '') + (r.kind === 'hyb' ? '⚠ HÍBRIDO · ' : r.kind === 'el' ? 'Elemento puro · ' : '') + nameOf(r.id).html, r.first ? 'ok' : ''));
    if (made.some(r => r.kind === 'hyb' && r.first)) say('hybrid'); else if (!S.st.firstSay) { S.st.firstSay = 1; talk(DIALOG.first); }
    sfx('ok'); vib(20); { const fr = made.find(r => r.first && DE.sombra.M[r.id]), al = !MIS && !BT; if (BT) launch(made); else missionCheck(made); if (al && Lab.ghost && made.some(r => r.id === Lab.ghost.free)) Lab.ghost = null; if (fr && al) DE.sombra.on(fr.id); } save(); renderTray();
  }
  if (fails.length) { fails.forEach(f => toast(esc(f.msg), 'bad')); if (!made.length) { sfx('bad'); shake($('#cvWrap')); S.en = Math.max(0, S.en - 2); Lab.flash = 1; say('unstable'); } }
  redraw(); hud(); return made;
}
function nameOf(id) {
  if (id.startsWith('el:')) { const s = id.slice(3), e = D.elBySym(s) || { name: s === 'Ubh' && S.eternio ? 'Eternio' : s }; return { html: esc(s) + ' · ' + esc(e.name), f: s, name: e.name }; }
  if (id[0] === '@') return nameOf('el:' + id.slice(1));
  if (DB.comp[id]) return { html: fHTML(DB.comp[id].f) + ' · ' + esc(DB.comp[id].name), f: DB.comp[id].f, name: DB.comp[id].name };
  if (DB.poly[id]) { const p = DB.poly[id]; return { html: esc(p.name), f: p.mk, name: p.name }; }
  const h = S.hyb[id]; return h ? { html: fHTML(h.f) + ' · ' + esc(h.name), f: h.f, name: h.name } : { html: esc(id), f: id, name: id };
}
function buildSmiles(smi, ox, oy) {
  const g = D.parseSmiles(smi), P = D.layout2D(g), base = freeSpot(), ids = [];
  ox = ox == null ? base.x : ox; oy = oy == null ? base.y : oy;
  g.atoms.forEach((at, i) => { const a = { id: Lab.uid++, el: at.el, x: ox + P[i][0], y: oy + P[i][1] }; Lab.atoms.push(a); ids.push(a.id); });
  g.bonds.forEach(b => Lab.bonds.push({ a: ids[b.a], b: ids[b.b], o: b.o }));
  redraw(); return ids;
}
const BPC = {};
const bpOf = (id, h) => BPC[id + h] || (BPC[id + h] = D.blueprint(DB.comp[id].smiles[0], h));
/* ---------- guía paso a paso ---------- */
function guideStep() {
  const tid = MIS && MIS.p.k === 'm' ? MIS.p.id : BT && Lab.ghost ? Lab.ghost.id : null; if (!tid) return null;
  const g = Lab.ghost, cnt = D.countOf(toGraph()), tg = DB.comp[tid].cnt;
  if (g) {
    const filled = new Set(g.atoms.map((s, i) => s.f ? i : -1).filter(i => i >= 0));
    if (filled.size < g.atoms.length) {
      const adj = i => g.bonds.filter(b => b.a === i || b.b === i).map(b => b.a === i ? b.b : b.a);
      let i = g.atoms.findIndex((s, k) => !s.f && adj(k).some(j => filled.has(j)));
      if (i < 0) i = g.atoms.map((s, k) => k).filter(k => !g.atoms[k].f).sort((a, b) => adj(b).length - adj(a).length)[0];
      return { k: 'place', el: g.atoms[i].el, slot: i };
    }
    for (const b of g.bonds) { const x = g.atoms[b.a].f, y = g.atoms[b.b].f, lb = bondOf(x, y); if (!lb) return { k: 'link', a: x, b: y }; if (lb.o < b.o) return { k: 'bond', bond: lb, o: b.o }; }
    if (!g.withH && Lab.atoms.some(a => AUTOH.has(a.el) && need(a) > 0)) return { k: 'autoH' };
  } else {
    const miss = Object.keys(tg).filter(e => (cnt[e] || 0) < tg[e]);
    if (miss.length) return { k: 'count', miss: miss.map(e => e + '×' + (tg[e] - (cnt[e] || 0))).join(' ') };
    if (Lab.atoms.some(a => need(a) > 0)) return { k: 'free' };
  }
  return { k: 'synth' };
}
function stepText(st) {
  if (!st) return '';
  const nm = el => '<b class="hl">' + esc(el) + '</b>';
  return { place: () => 'Toca ' + nm(st.el) + ' en la bandeja: irá a la pieza punteada que brilla.', link: () => 'Arrastra un átomo sobre el otro para unirlos.', bond: () => 'Toca el <b class="hl">enlace que parpadea</b>: todavía hay manos libres → enlace ' + (st.o === 2 ? 'DOBLE' : 'TRIPLE') + '.', autoH: () => 'Toca <b class="hl">⚡H</b>: llena las manos libres con hidrógeno.', count: () => 'Te falta: ' + esc(st.miss), free: () => 'Hay manos libres (puntos rosados): únelas o toca un enlace.', synth: () => BT ? '¡Listo! Pulsa <b class="hl">⚗ LANZAR</b> contra la amenaza.' : '¡Completo! Pulsa <b class="hl">⚗ CREAR</b>.' }[st.k]();
}
/* ---------- efectos visuales del laboratorio ---------- */
Lab.fx = []; Lab.vanish = []; Lab.labels = []; Lab.animT = 0;
function fxBurst(x, y, cols, n) { if (QUIET) return; if (n > 9 && cols[0][0] === '#' && cols[0].length === 7) DE.luz.pulso(cols[0], Math.min(1.6, n / 16)); const t = performance.now() / 1000; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 40 + Math.random() * 140; Lab.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t0: t, life: .45 + Math.random() * .4, c: cols[i % cols.length], r: 1.5 + Math.random() * 2.5 }); } if (Lab.fx.length > 400) Lab.fx.splice(0, Lab.fx.length - 400); Lab.animT = t + 1; }
function drawFx(now, z) {
  Lab.vanish = Lab.vanish.filter(v => now - v.t0 < .38);
  Lab.vanish.forEach(v => { const k = (now - v.t0) / .38, x = v.x + (v.cx - v.x) * k * k, y = v.y + (v.cy - v.y) * k * k, [sx, sy] = w2s(x, y), r = (v.el === 'H' ? 13 : 19) * z * (1 - k); ctx.globalAlpha = 1 - k; ctx.strokeStyle = v.mono ? '#8ccf8a' : colOf(v.el); ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.arc(sx, sy, Math.max(1, r), 0, 7); ctx.stroke(); });
  Lab.fx = Lab.fx.filter(p => now - p.t0 < p.life);
  Lab.fx.forEach(p => { const k = (now - p.t0) / p.life, d = now - p.t0, [sx, sy] = w2s(p.x + p.vx * d, p.y + p.vy * d + 60 * d * d); ctx.globalAlpha = 1 - k; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(sx, sy, p.r * z, 0, 7); ctx.fill(); });
  Lab.labels = Lab.labels.filter(l => now - l.t0 < 1.3);
  Lab.labels.forEach(l => { const k = (now - l.t0) / 1.3, [sx, sy] = w2s(l.x, l.y - 50 * k); ctx.globalAlpha = k < .7 ? 1 : 1 - (k - .7) / .3; ctx.fillStyle = l.c; ctx.font = (20 * Math.max(.8, z)) + 'px Titulos,Signos,Arial Narrow,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 6 * Math.max(.8, z); ctx.strokeStyle = '#12121f'; ctx.strokeText(DE.i18n.t(l.text), sx, sy); ctx.fillText(DE.i18n.t(l.text), sx, sy); });
  ctx.globalAlpha = 1;
  if (Lab.fx.length || Lab.vanish.length || Lab.labels.length) Lab.animT = now + .1;
}
/* ---------- dibujo ---------- */
/* átomo con volumen: esfera iluminada (src/luz.js) con sombra blanda, tinta alrededor y rayado; si le falta una mano queda de vidrio */
function volAtom(c, x, y, r, col, z, open) {
  c.save(); const g = c.createRadialGradient(x + r * .28, y + r * .42, r * .5, x + r * .28, y + r * .42, r * 1.45); g.addColorStop(0, 'rgba(4,8,14,.5)'); g.addColorStop(1, 'rgba(4,8,14,0)'); c.fillStyle = g; c.fillRect(x - r * 1.4, y - r * 1.2, r * 3.4, r * 3.2);
  const q = DE.luz.esfera(open ? DE.fig.mix(col, -.62) : col, r * DPR), n = q.width / DPR; c.drawImage(q, x - n / 2, y - n / 2, n, n);
  c.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.2832, k = r * (1 + Math.sin(i * 2.7 + r) * .022); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * k, y + Math.sin(a) * k); } c.closePath(); c.lineJoin = 'round'; c.strokeStyle = '#0a1214'; c.lineWidth = (open ? 6 : 3.4) * z; c.stroke(); if (open) { c.strokeStyle = col; c.lineWidth = 2.8 * z; c.stroke(); }
  if (!open) { c.clip(); c.strokeStyle = 'rgba(12,14,30,.3)'; c.lineWidth = 1.4 * z; c.beginPath(); for (let i = 0; i < 4; i++) { const d = r * (.66 + i * .17); c.moveTo(x + d + r * .9, y + d - r * .6); c.lineTo(x + d - r * .55, y + d + r * .85); } c.stroke(); } c.restore();
}
/* átomo impreso: si tiene todas las manos ocupadas va a tinta llena con sombra rayada; si le falta alguna, queda hueco */
function inkAtom(c, x, y, r, col, z, open) {
  if (S.set.luz && S.set.cal !== 1) return volAtom(c, x, y, r, col, z, open);
  const p = new Path2D(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.2832, q = r * (1 + Math.sin(i * 2.7 + r) * .022); p[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } p.closePath();
  c.lineJoin = 'round'; c.fillStyle = open ? '#17343a' : col; c.fill(p);
  if (!open) { c.save(); c.clip(p); c.strokeStyle = 'rgba(18,18,31,.42)'; c.lineWidth = 1.5 * z; c.beginPath(); for (let i = 0; i < 6; i++) { const d = r * (.42 + i * .2); c.moveTo(x + d + r * .9, y + d - r * .9 + r * .3); c.lineTo(x + d - r * .55, y + d + r * .85); } c.stroke(); c.restore(); }
  c.strokeStyle = '#0a1214'; c.lineWidth = (open ? 6 : 3.4) * z; c.stroke(p); if (open) { c.strokeStyle = col; c.lineWidth = 2.8 * z; c.stroke(p); }
}
/* la luz del cuarto detrás de la mesa: color de la temporada, del tema y de la batalla */
let tonT = 0, tono = null;
function luzMesa(t, dt) {
  const cl = document.body.className + !!BT; if (!tono || tono.cl !== cl || (tonT -= dt) < 0) { tonT = 1; const v = getComputedStyle(document.body).getPropertyValue('--bg').trim(), P = DE.tinta.PRINT[DE.tinta.season() - 1]; tono = { a: BT ? '#ffb08a' : '#ffe0b0', b: BT ? P[2] : P[1], f: /^#[0-9a-f]{6}$/i.test(v) ? v : '#17343a', cl, claro: /^#[c-f]/i.test(v), alarma: BT ? 1 - BT.b.integ / 100 : 0 }; }
  const o = $('.fullov:not([hidden])'); DE.luz.ambiente(!tono.claro && (o ? !DE.retos.flying() : TAB === 'lab') ? o || $('#t-lab') : null, t, dt, tono); // los temas claros se leen mejor sin lámpara
}
function draw() {
  if (!ctx) return; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, CW, CHh);
  const z = Lab.view.z, gs = 32 * z, now = performance.now() / 1000, pulse = .5 + .5 * Math.sin(now * 5);
  if (gs > 10) { ctx.fillStyle = 'rgba(122,98,176,.2)'; const [ox, oy] = w2s(0, 0); for (let x = ((ox % gs) + gs) % gs; x < CW; x += gs) for (let y = ((oy % gs) + gs) % gs; y < CHh; y += gs) ctx.fillRect(x - .75, y - .75, 1.5, 1.5); }
  const st = guideStep(), F = w => (w * z) + 'px Titulos,Signos,Arial Narrow,sans-serif';
  if (Lab.ghost) { // plano punteado
    const g = Lab.ghost; ctx.setLineDash([4 * z, 4 * z]); ctx.lineWidth = 1.5 * z;
    g.bonds.forEach(b => { const p = g.atoms[b.a], q = g.atoms[b.b]; if (p.f && q.f) return; const [x1, y1] = w2s(p.x, p.y), [x2, y2] = w2s(q.x, q.y); ctx.strokeStyle = 'rgba(185,207,196,.45)'; const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L; (b.o === 1 ? [0] : b.o === 2 ? [-3, 3] : [-5, 0, 5]).forEach(o => { ctx.beginPath(); ctx.moveTo(x1 + nx * o * z, y1 + ny * o * z); ctx.lineTo(x2 + nx * o * z, y2 + ny * o * z); ctx.stroke(); }); });
    g.atoms.forEach((s, i) => { if (s.f) return; const [x, y] = w2s(s.x, s.y), r = (s.el === 'H' ? 13 : 19) * z, hot = st && st.k === 'place' && st.slot === i; ctx.strokeStyle = hot ? `rgba(240,180,53,${.5 + .5 * pulse})` : 'rgba(185,207,196,.5)'; ctx.lineWidth = (hot ? 3 : 1.5) * z; ctx.beginPath(); ctx.arc(x, y, r + (hot ? pulse * 4 * z : 0), 0, 7); ctx.stroke(); ctx.fillStyle = hot ? '#f0b435' : 'rgba(185,207,196,.55)'; ctx.font = F(s.el === 'H' ? 14 : 18); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s.el, x, y + 1); });
    ctx.setLineDash([]);
  }
  for (const b of Lab.bonds) {
    const x = A(b.a), y = A(b.b); if (!x || !y) continue;
    const [x1, y1] = w2s(x.x, x.y), [x2, y2] = w2s(y.x, y.y);
    if (x.mono) { ctx.strokeStyle = '#8ccf8a'; ctx.lineWidth = 4 * z; ctx.setLineDash([8 * z, 6 * z]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); continue; }
    if (!b.t0) { b.t0 = now; if (!QUIET && Lab.atoms.length < 60) fxBurst((x.x + y.x) / 2, (x.y + y.y) / 2, ['#f0b435', '#f6ecd6'], 4); }
    const young = now - b.t0 < .3; if (young) Lab.animT = now + .1;
    const t = D.bondType(x.el, y.el), hot = (st && st.k === 'bond' && st.bond === b) || young;
    ctx.strokeStyle = hot ? `rgba(240,180,53,${.4 + .6 * pulse})` : t === 'iónico' ? '#ef5f54' : t === 'covalente polar' ? '#6cc0c4' : '#e6d3a8';
    ctx.lineWidth = (hot ? 4.4 : 3) * z; if (t === 'iónico' && !hot) ctx.setLineDash([5 * z, 4 * z]);
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L, off = b.o === 1 ? [0] : b.o === 2 ? [-3.4, 3.4] : [-5.5, 0, 5.5];
    { const cs = ctx.strokeStyle, lw = ctx.lineWidth; for (const q of [0, 1]) { if (!q) { ctx.strokeStyle = '#0a1214'; ctx.lineWidth = lw + 3.6 * z; } else { ctx.strokeStyle = cs; ctx.lineWidth = lw; } ctx.beginPath(); for (const o of off) { ctx.moveTo(x1 + nx * o * z, y1 + ny * o * z); ctx.lineTo(x2 + nx * o * z, y2 + ny * o * z); } ctx.stroke(); } }
    ctx.setLineDash([]);
  }
  for (const a of Lab.atoms) {
    const [x, y] = w2s(a.x, a.y), sel = a.id === Lab.sel, hv = Lab.hover && Lab.hover.id === a.id;
    if (a.mono) {
      const w = 82 * z, h = 34 * z; ctx.fillStyle = '#16292c'; ctx.strokeStyle = hv ? (Lab.hover.ok ? '#8ccf8a' : '#ef5f54') : sel ? '#f0b435' : '#8ccf8a'; ctx.lineWidth = (sel || hv ? 3 : 2) * z;
      ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.fill(); ctx.stroke();
      const fr = cap(a); ctx.fillStyle = '#ff8a70'; [-1, 1].slice(0, fr).forEach(sx => { ctx.beginPath(); ctx.arc(x + sx * (w / 2 + 5 * z), y, 3 * z, 0, 7); ctx.fill(); });
      ctx.fillStyle = '#f6ecd6'; ctx.font = F(15); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(D.fUni(DB.comp[a.mono].f), x, y + 1);
      continue;
    }
    if (!a.t0) a.t0 = now; const ag = now - a.t0, pop = ag < .32 ? (Lab.animT = now + .1, 1 + Math.sin(Math.min(1, ag / .32) * Math.PI) * .35 - (1 - Math.min(1, ag / .12)) * .6) : 1;
    const r = rad(a) * z * Math.max(.3, pop), c = colOf(a.el), nd = need(a);
    if (hv) { ctx.strokeStyle = Lab.hover.ok ? '#8ccf8a' : '#ef5f54'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.arc(x, y, r + 9 * z, 0, 7); ctx.stroke(); }
    inkAtom(ctx, x, y, r, c, z, nd > 0);
    if (sel) { ctx.strokeStyle = '#f0b435'; ctx.lineWidth = 2.5 * z; ctx.setLineDash([4 * z, 3 * z]); ctx.beginPath(); ctx.arc(x, y, r + 6 * z, now * 2, now * 2 + 7); ctx.stroke(); ctx.setLineDash([]); }
    ctx.fillStyle = nd > 0 ? '#fbf2dd' : '#12121f'; ctx.font = F((a.el.length > 1 ? 21 : 25) * (a.el === 'H' ? .8 : 1)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(a.el, x, y + 1);
    { const happy = nd === 0 && (nbrs(a.id).length > 0 || D.maxVal(a.el) === 0), fx = x + r * .8, fy = y - r * .8, fr = 6.8 * z, fc = happy ? '#fbf2dd' : '#ff8a70';
      ctx.fillStyle = fc; ctx.strokeStyle = '#12121f'; ctx.lineWidth = 1.6 * z; ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#12121f';
      ctx.beginPath(); ctx.arc(fx - 2.3 * z, fy - 1.6 * z, .95 * z, 0, 7); ctx.arc(fx + 2.3 * z, fy - 1.6 * z, .95 * z, 0, 7); ctx.fill(); ctx.beginPath();
      if (happy) ctx.arc(fx, fy + .2 * z, 3 * z, .18 * Math.PI, .82 * Math.PI); else ctx.arc(fx, fy + 4.6 * z, 3 * z, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); }
    if (nd > 0) { // manos libres: pequeños conectores
      const nb = nbrs(a.id), base = nb.length ? Math.atan2(nb.reduce((s, n) => s + n.y - a.y, 0), nb.reduce((s, n) => s + n.x - a.x, 0)) + Math.PI : -Math.PI / 2;
      ctx.strokeStyle = ctx.fillStyle = Lab.flash ? '#ef5f54' : '#ff8a70'; ctx.lineWidth = 2 * z;
      for (let k = 0; k < nd; k++) { const g = base + (k - (nd - 1) / 2) * .62, x0 = x + Math.cos(g) * r, y0 = y + Math.sin(g) * r, x1 = x + Math.cos(g) * (r + 7 * z), y1 = y + Math.sin(g) * (r + 7 * z); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.beginPath(); ctx.arc(x1, y1, 2.8 * z, 0, 7); ctx.fill(); }
    }
  }
  Lab.flash = 0;
  $$('#tray .hint, .tools-v .hint, #bSyn.hint').forEach(e => e.classList.remove('hint'));
  if (st) { if (st.k === 'place') { const b = $(`#tray [data-arg="${st.el}"]`); b && b.classList.add('hint'); } if (st.k === 'autoH') $('#bAH').classList.add('hint'); if (st.k === 'synth') $('#bSyn').classList.add('hint'); }
  const co = $('#coach'); if (co) co.innerHTML = st ? stepText(st) : BT ? '☣ Construye algo con la propiedad que pide el escáner y pulsa <b class="hl">⚗ LANZAR</b>' : (!Lab.atoms.length && !MIS ? 'Toca un átomo de la bandeja para empezar · ▶ en el panel sigue la historia' : '');
  drawFx(now, z);
}
function analysis() {
  const el = $('#ana'); if (!el) return;
  if (TAB !== 'lab' || Lab.mode !== 'mol') { el.innerHTML = ''; return; }
  if (!Lab.atoms.length) { el.innerHTML = '<span class="m">Mesa vacía</span>'; return; }
  const g = toGraph(), comps = D.components(g), si = Lab.sel != null ? Lab.atoms.findIndex(a => a.id === Lab.sel) : -1;
  const c = comps.find(c => c.includes(si)) || comps.slice().sort((a, b) => b.length - a.length)[0], sg = D.subgraph(g, c);
  if (sg.atoms.some(a => a.mono)) { el.innerHTML = `<span class="fm">⛓ ${c.length}×</span> <span class="m">${esc([...new Set(sg.atoms.map(a => DB.comp[a.mono].name))].join(' + '))}</span> ` + (c.length >= 3 ? '<span class="ok">✓ cadena lista</span>' : '<span class="bad">mínimo 3</span>'); return; }
  const cnt = D.countOf(sg), sums = D.bondSums(sg), miss = sg.atoms.reduce((s, a, i) => s + Math.max(0, D.freeOf(a.el, sums[i])), 0), stable = sg.atoms.every((a, i) => D.valence(a.el).includes(sums[i]));
  const gr = sg.atoms.length > 1 ? D.groupsOf(sg).filter(x => x !== 'anillo').slice(0, 2).join(', ') : '';
  el.innerHTML = `<span class="fm">${fHTML(D.hill(cnt))}</span> <span class="m">${D.molarMass(cnt).toFixed(2).replace('.', ',')} g/mol</span><br>` + (stable && sg.atoms.length > 1 ? '<span class="ok">😀 ¡todos felices! (estable)</span>' : `<span class="bad">😟 ${miss ? miss + ' mano(s) libre(s)' : 'inestable'}</span>`) + (gr ? ` <span class="m">· ${esc(gr)}</span>` : '') + (comps.length > 1 ? ` <span class="m">· ${comps.length} piezas</span>` : '');
}
function fit(list) {
  list = list || Lab.atoms; if (!list.length) { Lab.view = { x: 0, y: 0, z: 1 }; return redraw(); }
  const xs = list.map(a => a.x), ys = list.map(a => a.y), w = Math.max(...xs) - Math.min(...xs) + 130, h = Math.max(...ys) - Math.min(...ys) + 130;
  Lab.view = { x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2, z: D.clamp(Math.min(CW / w, CHh / h), .35, 1.4) }; redraw();
}
function zoom(f) { Lab.view.z = D.clamp(Lab.view.z * f, .35, 2.2); redraw(); }
function hitAtom(sx, sy) { const [x, y] = s2w(sx, sy); for (let i = Lab.atoms.length - 1; i >= 0; i--) { const a = Lab.atoms[i]; if (a.mono ? Math.abs(a.x - x) < 44 && Math.abs(a.y - y) < 20 : Math.hypot(a.x - x, a.y - y) < rad(a) + 8) return a; } return null; }
function hitBond(sx, sy) {
  const [x, y] = s2w(sx, sy); let best = null, bd = 12 / Lab.view.z;
  for (const b of Lab.bonds) { const p = A(b.a), q = A(b.b); const dx = q.x - p.x, dy = q.y - p.y, L2 = dx * dx + dy * dy || 1, t = D.clamp(((x - p.x) * dx + (y - p.y) * dy) / L2, .15, .85), d = Math.hypot(p.x + t * dx - x, p.y + t * dy - y); if (d < bd) { bd = d; best = b; } }
  return best;
}
function bindCanvas() {
  const cv = $('#cv'), P = new Map(); let st = null, pinch = null;
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId); const p = pos(e); P.set(e.pointerId, p);
    if (P.size === 2) { const [a, b] = [...P.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: Lab.view.z }; st = null; return; }
    const at = hitAtom(...p), bd = at ? null : hitBond(...p);
    st = { at: at && at.id, bd, p, v: { ...Lab.view }, moved: false, snapped: false };
  });
  cv.addEventListener('pointermove', e => {
    if (!P.has(e.pointerId)) return; const p = pos(e); P.set(e.pointerId, p);
    if (pinch && P.size === 2) { const [a, b] = [...P.values()]; Lab.view.z = D.clamp(pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / (pinch.d || 1), .35, 2.2); redraw(); return; }
    if (!st) return; const dx = p[0] - st.p[0], dy = p[1] - st.p[1];
    if (!st.moved && Math.hypot(dx, dy) < 7) return; st.moved = true;
    if (st.at != null) {
      const a = A(st.at); if (!a) return; if (!st.snapped) { snap(); st.snapped = true; } const [wx, wy] = s2w(...p); a.x = wx; a.y = wy;
      const t = Lab.atoms.find(o => o.id !== a.id && (o.mono ? Math.abs(o.x - a.x) < 50 && Math.abs(o.y - a.y) < 26 : Math.hypot(o.x - a.x, o.y - a.y) < 34));
      Lab.hover = t ? { id: t.id, ok: !!t.mono === !!a.mono && !bondOf(t.id, a.id) && cap(t) > 0 && cap(a) > 0 } : null;
    } else { Lab.view.x = st.v.x - dx / Lab.view.z; Lab.view.y = st.v.y - dy / Lab.view.z; }
    redraw();
  });
  const up = e => {
    P.delete(e.pointerId); if (P.size < 2) pinch = null; if (!st) return;
    if (!st.moved) { if (st.at != null) tapAtom(st.at); else if (st.bd) tapBond(st.bd); else { Lab.sel = null; redraw(); } }
    else if (st.at != null) dropAtom(st.at);
    st = null;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', e => { P.delete(e.pointerId); pinch = null; st = null; Lab.hover = null; });
  cv.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1); }, { passive: false });
}
function renderTray() {
  const els = labEls();
  let h = els.map(s => { const z = D.SYM[s], v = D.valence(s); return `<button class="at" style="--c:${colOf(s)}" data-act="spawn" data-arg="${s}" aria-label="${esc(D.elem(z).name)}"><span class="z">${z}</span><span class="v">${v[0] ? '✋' + Math.max(...v) : '·'}</span><span class="s${s.length > 1 ? ' s2' : ''}">${s}</span><span class="n">${esc(D.elem(z).name)}</span></button>`; }).join('');
  const monos = Object.keys(S.fr).filter(id => DB.comp[id] && DB.comp[id].mono);
  if ((S.unl >= 8 || S.set.sandbox) && monos.length) h += '<span class="tsec">Monómeros</span>' + monos.map(id => `<button class="at mono" style="--c:#8ccf8a" data-act="mono" data-arg="${id}"><span class="s">${fHTML(DB.comp[id].f)}</span><span class="n">${esc(DB.comp[id].name)}</span></button>`).join('');
  const t = $('#tray'); if (t) t.innerHTML = h; redraw();
}
const synT = t => { const e = $('#bSyn .t'); if (e) e.textContent = t; };
function setMode(m) {
  Lab.mode = m; $$('.lmode button').forEach(b => b.classList.toggle('on', b.dataset.arg === m));
  $('#molPane').hidden = m !== 'mol'; $('#forgePane').hidden = m !== 'forge'; $('#reactPane').hidden = m !== 'react';
  if (m === 'forge') renderForge(); else if (m === 'react') renderReact(); else requestAnimationFrame(resize);
  roomBar(); renderSide();
}

