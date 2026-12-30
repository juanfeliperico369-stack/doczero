/* =====================================================================
   DOC ELEMENT · interfaz de la nave: tablero sobre el mundo, mapa, tabla
   completa, recetario («cómo se crea») y simulacros. Usa DE.world (mundo),
   DE.rec (recetas) y DE.k (juego).
   ===================================================================== */
(function () {
const $ = s => document.querySelector(s), esc = s => DE.esc(s), K = () => DE.k, S = () => DE.k.S();
const ROOM = id => DE.ship.ROOM[id];
let PEND = null, INVK = '', HK = '', SEL = 8, BTAB = 'mol', FIND = '';

/* ---------- tablero ---------- */
const html = () => `<div id="hub"><canvas id="wcv" tabindex="0" aria-label="La nave Ouroboros vista desde arriba. Muévete con las flechas; tecla E para usar el cuarto."></canvas></div>
<div id="hubTop"><button class="lvb" data-act="shop" aria-label="Nivel de Doc y ropero"><b id="nLv">1</b><span class="xp"><i id="nXp"></i></span></button><span class="pill" title="Monedas">🪙 <b id="nCo">0</b></span><span class="pill en" title="Energía">⚡ <b id="nEn">0</b></span></div>
<button id="hubMap" data-act="mapa" aria-label="Abrir el mapa de la nave"><canvas id="mini" aria-hidden="true"></canvas><span id="nRoom">Criogenia</span></button>
<div id="hubR"><button data-act="tabla" class="hbt" aria-label="Tabla periódica"><i>▦</i><span>Tabla</span></button><button data-act="recetas" class="hbt" aria-label="Recetario"><i>⚒</i><span>Recetas</span></button><button data-act="shop" class="hbt" aria-label="Tienda y ropero"><i>🎁</i><span>Tienda</span></button><button data-act="zoomNav" class="hbt" aria-label="Acercar o alejar la cámara"><i>⌕</i><span>Zoom</span></button><button data-act="menu" class="hbt" aria-label="Menú"><i>☰</i><span>Menú</span></button></div>
<div id="hubCom"></div><div id="hubTip" hidden></div><div id="hubGo"></div>
<button id="useB" data-act="useNav" hidden></button><div id="hubInv" hidden></div><div id="hubList" hidden></div>`;
const set = (id, v) => { const e = document.getElementById(id); if (e && e.textContent !== String(v)) e.textContent = v; };
function hud() {
  if (!$('#nLv')) return; const s = S(), l = DE.eco.lvOf(s.xp), a = DE.eco.need(l), b = DE.eco.need(l + 1);
  set('nLv', l); set('nCo', s.co); set('nEn', Math.floor(s.en)); const x = $('#nXp'); if (x) x.style.width = Math.round(100 * DE.clamp((s.xp - a) / Math.max(1, b - a), 0, 1)) + '%';
}
/* en la temporada 10 Doc también se va volviendo translúcido */
function vm() {
  const k = K(), s = S(), n = k.nextInfo(), nx = k.MIS() && k.roomOfP(k.MIS().p) || (n && n.room);
  return { locks: k.roomLocks(), crew: k.crewAwake().map(c => ({ i: c.i, n: c.n, look: c.look, ghost: c.ghost })), next: nx, eter: s.unl > 91 ? 'triste' : s.unl > 60 ? 'feliz' : 'neutral', threat: n && (n.p.k === 'b' || n.p.k === 'n'), fade: s.end >= 10 || s.unl >= 98 ? 1 : 0 };
}
function render() {
  if (!DE.world || !$('#wcv')) return; const k = K(), n = k.nextInfo(), M = k.MIS();
  DE.world.set(vm()); hud();
  const rm = n && ROOM(n.room), g = $('#hubGo');
  g.innerHTML = M ? `<button class="console" data-act="resume"><span class="ck">Misión en curso</span><b>${esc(M.p.t || 'Continuar')}</b><small>Volver ▸</small></button>`
    : n ? `<button class="console" data-act="travel" data-arg="${n.L},${n.i}"><span class="ck">Nivel ${n.L} · reto ${n.i + 1} de 10 · ${k.KIND(n.p)}</span><b>${esc(n.p.t)}</b><small>${rm.ic} ${esc(rm.n)} · toca para caminar ▸</small></button>`
      : `<button class="console" data-act="misiones"><span class="ck">Historia completa</span><b>El cosmos es tuyo</b><small>Vuelve a cualquier reto ▸</small></button>`;
  near(DE.world.near());
}
/* ---------- lo que el mundo le cuenta a la interfaz ---------- */
function near(n) {
  const b = $('#useB'); if (!b) return; if (!n || DE.world.inv()) { b.hidden = true; return; }
  const cw = n.crew != null && K().CREW[n.crew]; b.hidden = false; b.innerHTML = cw ? `<i>💬</i><span>${esc(cw.n.split(' ').pop())}</span>` : `<i>${ROOM(n.id).ic}</i><span>${esc(ROOM(n.id).n)}</span>`;
}
function use(id) { tipOff(); const s = S(); if (PEND && PEND.room === id) { const f = PEND.f; PEND = null; return f(); } PEND = null; if (id === 'cryo' && s.end >= 10) K().say('win'); K().openRoom(id); }
let OT = 0;
function orb() { const s = S(); s.en = DE.clamp(s.en + 3, 0, CFG.MAX_ENERGY); OT++; if (OT % 5 === 0) s.co++; K().sfx('bond'); K().hud(); if (OT % 10 === 0) K().save(); }
function invUI(v) {
  const b = $('#hubInv'); if (!b) return; document.body.classList.toggle('inv', !!v); b.hidden = !v; const go = $('#hubGo'); if (go) go.hidden = !!v; if (!v) { INVK = ''; render(); return; }
  const key = v.am + '|' + v.hp + '|' + v.dead; if (key === INVK) return; INVK = key; const u = $('#useB'); if (u) u.hidden = true;
  b.innerHTML = `<div class="iv-t"><span class="hp">${'♥'.repeat(Math.max(0, v.hp))}<i>${'♥'.repeat(Math.max(0, 5 - v.hp))}</i></span><span class="iv-n">Quedan ${Math.max(0, v.n + (v.boss ? 1 : 0) - v.dead)}</span><button class="btn gh sm" data-act="invQuit">Retirarse</button></div>
  <div class="iv-a">${DE.world.AMMO.map((a, i) => `<button class="am ${i === v.am ? 'on' : ''}" style="--c:${a[3]}" data-act="ammoNav" data-arg="${i}"><b>${a[2]}</b><span>${a[1]}</span></button>`).join('')}</div><button id="fireB" aria-label="Disparar">✦</button>`;
}
function mount() {
  DE.world.mount($('#wcv'), { use, crew: i => DE.ACTX.crewTalk(i), locked: id => K().toast('🔒 ' + esc(ROOM(id).n) + ': ' + esc((K().roomLocks()[id] || 'cerrado').toLowerCase()), 'bad'), near: n => near(n), orb, invUI });
  const f = v => e => { if (e.target.closest && e.target.closest('#fireB')) { e.preventDefault(); DE.world.fire(v); } else if (!v) DE.world.fire(false); };
  document.addEventListener('pointerdown', f(true)); document.addEventListener('pointerup', f(false)); document.addEventListener('pointercancel', f(false));
  setInterval(() => { if (!document.body.classList.contains('hub')) return; const r = DE.world.room(); set('nRoom', r ? ROOM(r).n : 'Pasillo'); }, 400);
}
/* ---------- primeros pasos ---------- */
function coach() { const t = $('#hubTip'); if (!t || S().seen.hubtip) return; t.hidden = false; t.innerHTML = '<b>Camina</b> arrastrando el dedo (o con las flechas). <b>Toca un cuarto</b> y Doc va solo. La <b>tarjeta amarilla</b> es tu misión y la nave te lleva. <button class="btn sm pri" data-act="tipNav">Entendido</button>'; }
function tipOff() { const t = $('#hubTip'); if (t && !t.hidden) { t.hidden = true; S().seen.hubtip = 1; K().save(); } }
/* caminar hasta un cuarto y hacer algo al llegar */
function goTo(room, f) { K().closeModal(); if (K().BT()) return K().toast('Termina la batalla primero', 'bad'); const lk = K().roomLocks()[room]; if (lk) return K().toast('🔒 ' + esc(ROOM(room).n) + ': ' + esc(lk.toLowerCase()), 'bad'); K().setTravel(null); K().setTab('nave'); PEND = f ? { room, f } : null; if (!DE.world.go(room, 1) && f) { PEND = null; f(); } }
/* ---------- mapa grande ---------- */
function mapSheet() {
  const lk = K().roomLocks(), n = K().nextInfo(), INFO = { cryo: 'Escuela, memoria de la historia y tu espejo.', antena: 'Señales, reto diario y duelos.', camarote: 'Tu ropero, mascotas y la tienda.', eter: 'Habla con la nave: pistas, repaso y menú.' };
  K().modal(`<div class="pag">Ouroboros · mapa</div><h2 class="mega">La nave</h2><canvas id="bigMap"></canvas><p class="m sm">Toca un cuarto y Doc camina hasta allá. El amarillo es tu misión.</p><div class="mrooms">${DE.world.IDS.map(id => { const r = ROOM(id), l = lk[id]; return `<button class="hroom ${l ? 'lock' : ''} ${n && n.room === id ? 'next' : ''}" data-act="irA" data-arg="${id}"><i>${l ? '🔒' : r.ic}</i><b>${esc(r.n)}</b><small>${esc(l || INFO[id] || r.s)}</small></button>`; }).join('')}</div>`);
  const c = $('#bigMap'); if (c) DE.world.drawMini(c, true);
}
/* ---------- tabla periódica completa ---------- */
const stOf = z => { const v = S().el[DE.elem(z).sym]; return v === 1 || (z === 126 && S().eternio) ? 'on' : v === 'det' ? 'det' : 'off'; };
const symZ = z => z > 118 ? ({ 119: 'Ub', 120: 'Ec', 121: 'Me', 122: 'Si*', 123: 'Vi', 124: 'No*', 125: 'Al*', 126: 'Et' })[z] : DE.elem(z).sym;
function tableHTML() {
  let g = ''; for (let z = 1; z <= 118; z++) { const [r, c] = DE.tablePos(z), e = DE.elem(z); g += `<button class="pt ${stOf(z)}" style="--c:${K().colOf(e.sym)};grid-row:${r};grid-column:${c}" data-act="rec" data-arg="${z}" aria-label="${esc(e.name)}, ${z}"><i>${z}</i><b>${e.sym}</b><span>${esc(e.name)}</span></button>`; }
  for (let z = 119; z <= 126; z++) g += `<button class="pt imp ${stOf(z)}" style="--c:#ffd23f;grid-row:11;grid-column:${z - 113}" data-act="rec" data-arg="${z}" aria-label="${esc(DE.rec.nameZ(z))}, ${z}"><i>${z}</i><b>${symZ(z)}</b><span>${esc(DE.rec.nameZ(z))}</span></button>`;
  let n = 0; for (let z = 1; z <= 126; z++) if (stOf(z) !== 'off') n++;
  return `<div class="ptw"><div class="ptb">${g}<div class="ptl" style="grid-row:1/4;grid-column:3/13"><b>${n} de 126</b><span>Toca un elemento para ver cómo se crea. Los de color ya son tuyos; los de borde punteado se detectaron un instante.</span></div><div class="ptl" style="grid-row:11;grid-column:1/6"><span>Los imposibles (ficción)</span></div></div></div>`;
}
function tabla() { K().modal(`<div class="pag">Ouroboros · tabla periódica</div>${tableHTML()}`); wide(); }
const wide = () => { const s = $('#ov .sheet'); if (s) s.classList.add('wide'); };
/* ---------- receta de un elemento: ingredientes, cuarto y fusión ---------- */
const nucName = k => { if (k === 'p') return ['p⁺', 'Protón']; if (k === 'n') return ['n', 'Neutrón']; const q = NUC.parse(k); return [DE.elem(q.z).sym, DE.rec.nameZ(q.z) + '-' + q.a]; };
const hasN = k => k === 'p' || k === 'n' || !!S().nuc[k];
/* pasos que faltan para llegar a un núcleo, del más simple al más pesado */
function chain(z) { const out = [], seen = new Set(), go = q => { const r = DE.rec.R[q]; if (!r || seen.has(q)) return; seen.add(q); r.it.forEach(k => { if (!hasN(k)) go(NUC.parse(k).z); }); out.push(q); }; go(z); return out; }
function recSheet(z) {
  z = +z; SEL = z; const r = DE.rec.R[z], e = DE.elem(z), st = stOf(z), nm = DE.rec.nameZ(z); if (!r) return;
  const miss = r.it.filter(k => !hasN(k)), steps = miss.length ? chain(z) : [], lk = K().roomLocks().forge, en = Math.round(r.net);
  const slot = k => { const [a, b] = nucName(k), ok = hasN(k), q = k !== 'p' && k !== 'n' ? NUC.parse(k).z : 0; return `<button class="ing ${ok ? 'ok' : 'no'}" ${q ? `data-act="rec" data-arg="${q}"` : 'data-act="noop"'}><b>${a}</b><span>${esc(b)}</span><i>${ok ? '✓' : '?'}</i></button>`; };
  K().modal(`<div class="rc"><div class="rc-l"><div class="rctile ${st}" style="--c:${K().colOf(e.sym)}"><i>${z}</i><b>${symZ(z)}</b><span>${esc(nm)}</span></div><div class="pag">${st === 'on' ? 'Ya es tuyo' : st === 'det' ? 'Detectado' : 'Sin crear'}</div></div>
  <div class="rc-r"><div class="pag">Receta · ${ROOM('forge').ic} Forja</div><h2 class="mega">${esc(nm)}</h2><p>${esc(DE.rec.fact(z))}</p>
  <div class="craft">${r.it.map(slot).join('<em>+</em>')}${r.fl ? `<em>+</em><span class="ing ok flx"><b>${r.fl} n</b><span>Flujo de neutrones</span></span>` : ''}<em>▸</em><span class="ing out" style="--c:${K().colOf(e.sym)}"><b>${symZ(z)}</b><span>${esc(nm)}-${r.a}</span></span></div>
  <p class="m sm">${en >= 0 ? 'La fusión entrega ⚡ ' + en + ' de energía.' : 'La fusión gasta ⚡ ' + -en + '. Tienes ' + Math.floor(S().en) + '.'}${r.kind === 'shv' ? ' Vive menos que un parpadeo: queda registrado al detectarlo.' : r.kind === 'decay' ? ' El núcleo recién fusionado se ajusta solo hasta ser estable.' : ''}</p>
  ${steps.length > 1 ? `<div class="sec-t">Camino completo · ${steps.length} fusiones</div><div class="way">${steps.map(q => `<button data-act="rec" data-arg="${q}" class="${q === z ? 'on' : ''}">${symZ(q)}</button>`).join('<i>▸</i>')}</div>` : ''}
  <div class="row" style="margin-top:12px">${lk ? `<span class="m">🔒 Forja: ${esc(lk.toLowerCase())}</span>` : miss.length ? `<button class="btn pri" data-act="recGo" data-arg="${steps[0]}">Empezar por ${esc(DE.rec.nameZ(steps[0]))} ▸</button>` : `<button class="btn pri" data-act="recGo" data-arg="${z}">☢ Llévame a fusionarlo ▸</button>`}<button class="btn gh" data-act="tabla">▦ Tabla</button>${z > 1 ? `<button class="btn gh" data-act="rec" data-arg="${z - 1}" aria-label="Anterior">◂</button>` : ''}${z < 126 ? `<button class="btn gh" data-act="rec" data-arg="${z + 1}" aria-label="Siguiente">▸</button>` : ''}</div></div></div>`);
}
function recGo(z) { const r = DE.rec.R[+z]; if (!r) return; goTo('forge', () => { K().setTab('lab'); K().setMode('forge'); if (K().MIS()) return K().toast('Termina o abandona la misión en curso', 'bad'); const F = K().Forge; F.slots = [r.it[0] || null, r.it[1] || null, r.it[2] || null]; F.flux = r.fl; K().renderForge(); K().toast('Receta lista: ' + esc(DE.rec.nameZ(+z)) + '. Pulsa FUSIONAR', 'ok'); }); }
/* ---------- receta de una sustancia ---------- */
const isPoly = id => !!DE.DB.poly[id];
function recC(id) {
  const po = DE.DB.poly[id], c = DE.DB.comp[id] || po; if (!c) return; const s = S(), got = !!s.fr[id], cnt = c.cnt || {}, els = Object.keys(cnt), lk = K().roomLocks();
  const tile = x => { const ok = s.el[x] === 1; return `<button class="ing ${ok ? 'ok' : 'no'}" data-act="rec" data-arg="${DE.SYM[x]}"><b>${x}</b><span>× ${cnt[x]}</span><i>${ok ? '✓' : '?'}</i></button>`; };
  const mon = po && po.ms.map(m => { const q = DE.DB.comp[m], ok = !!s.fr[m]; return `<button class="ing ${ok ? 'ok' : 'no'}" data-act="recC" data-arg="${m}"><b>${DE.fHTML(q.f)}</b><span>${esc(q.name)}</span><i>${ok ? '✓' : '?'}</i></button>`; }).join('<em>+</em>');
  const rx = po ? [] : Object.values(DE.REACT.rx).filter(r => r.R.some(q => q[1] === id)).slice(0, 2), nm = x => x[0] === '@' ? x.slice(1) : DE.fHTML(DE.DB.comp[x].f);
  const miss = po ? po.ms.filter(m => !s.fr[m]) : els.filter(x => s.el[x] !== 1);
  K().modal(`<div class="rc"><div class="rc-l"><canvas id="recCv" class="mini" width="180" height="140"></canvas><div class="pag">${got ? 'Ya está en tu bodega' : 'Sin crear'}</div></div><div class="rc-r"><div class="pag">Receta · ${ROOM('lab').ic} Laboratorio</div><h2 class="mega">${esc(c.name)}</h2><p>${esc(c.desc || c.d || '')}</p>
  <div class="craft">${po ? mon : els.map(tile).join('')}<em>▸</em><span class="ing out"><b>${DE.fHTML(c.f)}</b><span>${esc(c.name)}</span></span></div>
  <p class="m sm">${po ? 'Repite la cadena al menos ' + Math.max(3, po.ms.length * 2) + ' piezas y sintetiza.' : 'Reúne los átomos, únelos como en el dibujo y pulsa SINTETIZAR.'}</p>
  ${rx.length ? `<div class="sec-t">También en el ${ROOM('react').ic} Reactor</div>${rx.map(r => `<p class="rxl">${r.L.map(([q, x]) => (q > 1 ? q + ' ' : '') + nm(x)).join(' + ')} ▸ ${r.R.map(([q, x]) => (q > 1 ? q + ' ' : '') + nm(x)).join(' + ')}</p>`).join('')}` : ''}
  <div class="row" style="margin-top:12px">${lk.lab ? '' : miss.length ? `<button class="btn pri" data-act="${po ? 'recC' : 'rec'}" data-arg="${po ? miss[0] : DE.SYM[miss[0]]}">Falta ${esc(po ? DE.DB.comp[miss[0]].name : DE.rec.nameZ(DE.SYM[miss[0]]))} ▸</button>` : `<button class="btn pri" data-act="recCGo" data-arg="${esc(id)}">⚛ Llévame a armarla ▸</button>`}<button class="btn gh" data-act="recetas">⚒ Recetario</button></div></div></div>`);
  const cv = $('#recCv'); if (cv) try { K().drawMini(cv, K().layOf(id)); } catch (e) { cv.hidden = true; }
}
function recCGo(id) { goTo('lab', () => { K().setTab('lab'); K().setMode('mol'); if (K().MIS()) return K().toast('Termina o abandona la misión en curso', 'bad'); K().freeGhost(id); }); }
/* ---------- recetario ---------- */
const KID = c => S().set.kids && (c.s2 || DE.sombra.DARK.has(c.id));
function bookList() {
  const f = FIND.toLowerCase(), hit = n => !f || n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(f.normalize('NFD').replace(/[\u0300-\u036f]/g, '')), s = S();
  if (BTAB === 'el') { let o = ''; for (let z = 1; z <= 126; z++) { const n = DE.rec.nameZ(z); if (hit(n)) o += `<button class="card el ${stOf(z) === 'off' ? 'off' : ''}" style="--c:${K().colOf(DE.elem(z).sym)}" data-act="rec" data-arg="${z}"><span class="k">${z}</span><span class="f">${symZ(z)}</span><span class="nm">${esc(n)}</span></button>`; } return o; }
  if (BTAB === 'rx') return Object.values(DE.REACT.rx).filter(r => hit(r.name || r.id)).map(r => { const nm = x => x[0] === '@' ? x.slice(1) : DE.fHTML(DE.DB.comp[x].f); return `<button class="card" data-act="recC" data-arg="${esc((r.R.find(q => q[1][0] !== '@') || r.L[0])[1])}"><span class="nm">${esc(r.name || '')}</span><span class="rxl">${r.L.map(([q, x]) => (q > 1 ? q + ' ' : '') + nm(x)).join(' + ')} ▸ ${r.R.map(([q, x]) => (q > 1 ? q + ' ' : '') + nm(x)).join(' + ')}</span></button>`; }).join('');
  const src = BTAB === 'poly' ? DE.DB.poly : DE.DB.comp;
  return Object.values(src).filter(c => !KID(c) && hit(c.name)).sort((a, b) => (a.atoms || 0) - (b.atoms || 0)).map(c => `<button class="card ${s.fr[c.id] ? '' : 'off'}" data-act="recC" data-arg="${esc(c.id)}"><span class="k">${s.fr[c.id] ? '✓' : ''}</span><span class="f">${DE.fHTML(c.f)}</span><span class="nm">${esc(c.name)}</span></button>`).join('');
}
const bookHTML = () => `<div class="stabs">${[['mol', '⚛ Moléculas'], ['el', '☢ Elementos'], ['poly', '⛓ Polímeros'], ['rx', '⇄ Reacciones']].map(([k, t]) => `<button class="${k === BTAB ? 'on' : ''}" data-act="book" data-arg="${k}">${t}</button>`).join('')}<input id="bookF" class="inp" placeholder="Buscar" maxlength="30" value="${esc(FIND)}" aria-label="Buscar receta"></div><div class="grid" id="bookG">${bookList()}</div>`;
function recetas() { K().modal(`<div class="pag">Ouroboros · recetario</div><h2 class="mega">Cómo se crea todo</h2><div id="bookB">${bookHTML()}</div>`); wide(); }
document.addEventListener('input', e => { if (e.target.id !== 'bookF') return; FIND = e.target.value; const g = $('#bookG'); if (g) g.innerHTML = bookList(); });
/* ---------- Puente y ÉTER ---------- */
function bridge() {
  const n = K().nextInfo();
  K().modal(`<div class="pag">Ouroboros · Puente</div><h2 class="mega">¿A dónde, capitán?</h2><div class="mgrid">${[['misiones', '', '🗺', 'Niveles y misiones'], ['flyFree', '', '🚀', 'Volar la nave'], ['drill', '', '🛡', 'Simulacro de defensa'], ['mapa', '', '▣', 'Mapa de la nave']].map(([a, g, i, t]) => `<button data-act="${a}" data-arg="${g}"><i>${i}</i><span>${t}</span></button>`).join('')}</div>${n ? `<p class="m sm">Tu misión: nivel ${n.L}, ${esc(n.p.t)} (${esc(ROOM(n.room).n)}).</p>` : ''}`);
}
const ALLF = ['acido', 'base', 'oxi', 'red'];
function drill() { K().closeModal(); if (K().BT() || K().MIS()) return K().toast('Termina la misión en curso primero', 'bad'); K().setTab('nave'); const u = S().unl, t = Math.min(4, 2 + Math.floor(u / 25)); DE.world.defend({ n: 8 + Math.floor(u / 12), types: ALLF.slice(0, t), boss: 0, speed: 78 + u * .3, cb: (ok, v) => { const co = ok ? 6 + v.hp * 2 : 1; S().co += co; K().save(); K().hud(); if (!ok) DE.world.tele('cryo'); K().modal(`<div class="pag">Simulacro</div><h2 class="mega">${ok ? 'Nave a salvo' : 'Te rodearon'}</h2><p>Neutralizaste ${v.dead}. Ácido con base, oxidante con reductor. 🪙 +${co}</p><div class="row"><button class="btn pri" data-act="drill">↻ Otra vez</button><button class="btn gh" data-act="toship">⌂ Nave</button></div>`); } }); }
/* pensamientos de la nave: cambian con la historia */
const THINK = [
  ['Cuando despertaste conté 4 212 estrellas por la ventana. Tú solo miraste una. ¿Cuál era?', 'El hidrógeno de tu cuerpo tiene casi la edad del universo. Llegaste muy joven a algo muy viejo.', 'Yo no duermo, Doc. Bajo las luces para que sientas que es de noche.'],
  ['Un remedio y un veneno se parecen tanto que solo la dosis los distingue. Con las palabras pasa igual.', 'Repites en voz baja el nombre de las cosas que creas. Yo también guardo los nombres.'],
  ['Tres mil millones de letras te escribieron. Ninguna dice para qué.', 'Copiar es fácil. Equivocarse un poquito al copiar: a eso le llaman evolución.'],
  ['Cada célula tuya colabora con millones que jamás conocerá.', 'La tripulación camina por los pasillos. ¿No te parece raro que nunca haya platos sucios?'],
  ['Medir algo es tocarlo, y tocarlo es cambiarlo. Por eso te observo poco.', 'Una tesis es una pregunta que aprendió a defenderse.'],
  ['Nada se crea, dijo Lavoisier. Y sin embargo, mírate.', 'La vida empezó con moléculas que se quedaron juntas. No hubo más secreto.'],
  ['Ya casi llenas la tabla. ¿Y después? Los mapas completos dan un poco de tristeza.', 'El oro de la nave salió de dos estrellas que chocaron. Toda belleza tuvo un accidente.'],
  ['El elemento que buscas vive un instante. Tú también, visto desde lejos.', 'Hay islas donde no debería haber nada. Por eso navegamos.'],
  ['Ellos no nos odian, Doc. Tienen frío, y nosotros somos una luz encendida.', 'Defenderse sin destruir: neutralizar es exactamente eso.'],
  ['Si un día no encuentras tu reflejo, busca el mío: tendrá tu forma de reír.', 'La compañía es lo único que no aprendí a sintetizar. Tú la trajiste.', 'No tengas miedo de la oscuridad: es solo el lugar donde se guardan las estrellas.']
];
function think() { const q = THINK[Math.min(THINK.length, Math.ceil(S().unl / 10)) - 1], b = $('#thk'); const t = q[Math.floor(Math.random() * q.length)]; if (b) b.textContent = t; return t; }
function eterSheet() {
  const n = K().nextInfo(), f = S().unl > 91 ? 'triste' : 'feliz';
  K().modal(`<div class="res"><div class="por big">${DE.CH.eter(f)}</div><div><div class="pag">ÉTER · mente de la nave</div><h2 class="mega">Te escucho</h2><p class="w" id="thk" style="min-height:3.6em"></p><div class="row"><button class="btn" data-act="think">✧ Otra idea</button>${n ? `<button class="btn pri" data-act="travel" data-arg="${n.L},${n.i}">¿Qué hago ahora?</button>` : ''}<button class="btn" data-act="labQuiz">🧠 Repaso</button><button class="btn" data-act="recetas">⚒ Recetas</button><button class="btn gh" data-act="guide">📖 Guía</button><button class="btn gh" data-act="menu">☰ Menú</button></div></div></div>`); think();
}
/* ---------- acciones ---------- */
Object.assign(DE.ACTX = DE.ACTX || {}, {
  mapa: () => mapSheet(), tabla: () => tabla(), recetas: () => recetas(), book: k => { BTAB = k; const b = $('#bookB'), h = bookHTML(); if (b) b.innerHTML = h; else { const f = $('#frBody'); if (f) f.innerHTML = h; } }, rec: z => recSheet(z), recC: id => recC(id), recGo: z => recGo(z), recCGo: id => recCGo(id),
  irA: id => goTo(id), zoomNav: () => DE.world.zoomNext(), useNav: () => DE.world.use(), tipNav: () => tipOff(), ammoNav: i => { DE.world.ammo(+i); }, invQuit: () => DE.world.endInv(false), drill: () => drill(), think: () => think(),
  crewTalk: i => { const k = K(), c = k.CREW[+i], me = k.crewAwake().find(q => q.i === +i); if (!c) return; k.sfx('tap'); const g = me && me.ghost; k.line(['crew', g ? 'triste' : 'feliz', g ? GHOST[+i] : c.tips[Math.floor(Math.random() * c.tips.length)], c.look, c.n]); }
});
const GHOST = ['Siempre estuve hecha de tus ganas de tener con quién hablar. No está mal, Doc.', 'Yo curaba tu silencio. Era un buen trabajo.', 'Si me recuerdas, sigo siendo información. Y la información es casi vida.', 'Tu corazón late solo. Nunca lo hizo por nosotros, pero nos gustó escucharlo.', 'La luz de una estrella muerta sigue viajando. Piensa en mí así.', 'Fui una copia con pequeños errores. Como todos los que alguna vez quisieron.', 'Sigo transmitiendo. Alguien, en algún lugar, va a contestar.'];
DE.nave = { html, hud, mount, render, coach, tableHTML, bookHTML, bridge, eterSheet, recSheet, recC, recGo, goTo, mapSheet, tabla, recetas, drill, chain, THINK };
})();
