/* ============================================================
   REACTOR (ecuaciones: Little Alchemy + The Right Mix)
   ============================================================ */
const React_ = { L: [], R: [], route: 0, auto: false };
function stock() {
  const c = Object.keys(S.fr).filter(id => DB.comp[id]);
  const e = Object.keys(S.el).filter(s => S.el[s] === 1 && D.SYM[s] && D.maxVal(s) > 0 && !['H', 'O', 'N', 'F', 'Cl'].includes(s)).map(s => '@' + s);
  return [...c, ...e];
}
function rxList() { const m = REACT.find(React_.L.map(t => t[1])); if (MIS && MIS.p.k === 'r') m.sort((a, b) => (b.id === MIS.p.id) - (a.id === MIS.p.id)); return m; }
function rxNow() { const m = rxList(); return m.length ? m[React_.route % m.length] : null; }
function syncRx(force) {
  const rx = rxNow();
  if (!rx) { React_.R = []; return; }
  if (React_.R.length !== rx.R.length || React_.R.some((t, i) => t[1] !== rx.R[i][1])) { React_.R = rx.R.map(t => [1, t[1]]); force = true; }
  if (force && (dOf(curL()).bal || React_.auto)) { React_.L = rx.L.map(t => [t[0], t[1]]); React_.R = rx.R.map(t => [t[0], t[1]]); }
}
function renderReact() {
  const box = $('#reactPane'); if (!box) return; const rx = rxNow(), bal = rx && REACT.balanced(React_.L, React_.R), assist = dOf(curL()).bal;
  const known = id => id[0] === '@' ? S.el[id.slice(1)] === 1 : !!S.fr[id];
  const term = (t, side, i) => `<span class="term"><span class="cf"><button data-act="rxc" data-arg="${side},${i},-1" aria-label="menos">−</button><b>${t[0]}</b><button data-act="rxc" data-arg="${side},${i},1" aria-label="más">+</button></span><button class="sub" ${side === 'L' ? `data-act="rxdel" data-arg="${i}"` : 'data-act="noop"'}><span>${fHTML(REACT.form(t[1]))}</span><small>${esc(side === 'R' && !known(t[1]) ? '¿? nuevo' : REACT.name(t[1]))}</small></button></span>`;
  const lhs = React_.L.map((t, i) => term(t, 'L', i)).join('<span class="op">+</span>') || '<span class="m">Toca sustancias de tus frascos (abajo)</span>';
  const rhs = rx ? React_.R.map((t, i) => term(t, 'R', i)).join('<span class="op">+</span>') : '<span class="m">?</span>';
  let tbl = '';
  if (rx) { const a = REACT.sum(React_.L), b = REACT.sum(React_.R), ks = [...new Set([...Object.keys(a), ...Object.keys(b)])]; tbl = '<div class="bal"><span class="m">átomos izq|der:</span>' + ks.map(k => `<span class="${(a[k] || 0) === (b[k] || 0) ? 'ok' : 'bad'}">${k} ${a[k] || 0}|${b[k] || 0}</span>`).join('') + '</div>'; }
  const routes = rx ? rxList() : [];
  const want = MIS && MIS.p.k === 'r' && dOf(MIS.L).g >= 2 ? new Set(REACT.rx[MIS.p.id].L.map(t => t[1])) : null;
  const st = stock().map(id => `<button class="nuc${want && want.has(id) && !React_.L.some(t => t[1] === id) ? ' hint' : ''}" style="--c:${id[0] === '@' ? colOf(id.slice(1)) : '#6cc0c4'}" data-act="rxadd" data-arg="${esc(id)}"><span>${fHTML(REACT.form(id))}</span><small>${esc(REACT.name(id))}</small></button>`).join('');
  const miss = MIS && MIS.p.k === 'r' ? REACT.rx[MIS.p.id].L.map(t => t[1]).filter(id => !known(id)) : [];
  box.innerHTML = `<div class="rx"><div class="eq"><span class="vat" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M6 12h28l-3 18a6 6 0 0 1-6 5H15a6 6 0 0 1-6-5z" class="vb"/><path d="M9 22h22l-1.4 8a5 5 0 0 1-5 4H15.4a5 5 0 0 1-5-4z" class="vl"/><circle cx="16" cy="18" r="2" class="vbub"/><circle cx="24" cy="15" r="1.6" class="vbub b2"/></svg></span>${lhs}<span class="arrow">→</span>${rhs}</div>
   <div class="row">${tbl}${routes.length > 1 ? `<button class="btn gh sm" data-act="rxroute">Ruta ${React_.route % routes.length + 1}/${routes.length}: ${esc(rx.name)}</button>` : rx ? `<span class="m">${esc(rx.name)}</span>` : ''}</div>
   <div class="row"><button class="btn pri${rx && bal ? ' hint' : ''}" data-act="react" ${React_.L.length ? '' : 'disabled'}>⚗ Reaccionar</button><button class="btn gh" data-act="rxclear" aria-label="Vaciar">✕</button>${rx && !assist && !bal && !React_.auto ? '<button class="btn gh" data-act="rxhint">Pista ⚡15</button>' : ''}${(assist || React_.auto) && rx ? '<span class="ok sm">ÉTER balanceó la ecuación</span>' : ''}${rx && bal ? '<span class="ok">✓ balanceada · ⚡' + (REACT.energy(rx) >= 0 ? '+' : '') + REACT.energy(rx) + '</span>' : rx ? '<span class="bad">✕ cuenta los átomos de cada lado</span>' : ''}</div>
   ${miss.length ? `<p class="bad sm">Te falta en los frascos: ${miss.map(id => fHTML(REACT.form(id))).join(', ')} · constrúyelo en ⚛ Moléculas</p>` : ''}
   <div class="sec-t">Tus frascos · toca para añadir · toca un reactivo para quitarlo</div><div class="nucs">${st || '<span class="m">Sintetiza sustancias primero.</span>'}</div></div>`;
}
function rxAdd(id) { if (React_.L.some(t => t[1] === id)) return; if (React_.L.length >= 3) return toast('Máximo 3 reactivos'); React_.L.push([1, id]); React_.route = 0; syncRx(true); sfx('tap'); renderReact(); }
function rxCoef(side, i, d) { const arr = side === 'L' ? React_.L : React_.R; if (!arr[i]) return; arr[i][0] = D.clamp(arr[i][0] + d, 1, 12); sfx('tap'); renderReact(); }
function react() {
  syncRx(false); const rx = rxNow();
  if (!rx) { toast('No reaccionan… o ÉTER aún no conoce esa reacción', 'bad'); sfx('bad'); return null; }
  if (!REACT.balanced(React_.L, React_.R)) { S.en = Math.max(0, S.en - 3); toast('¡Desbalance! Nada se crea ni se destruye: iguala los átomos', 'bad'); say('unbal'); sfx('bad'); shake($('#reactPane')); hud(); return null; }
  const E = REACT.energy(rx); if (E < 0 && S.en + E < 0) { toast('Energía insuficiente: necesitas ⚡' + (-E), 'bad'); return null; }
  S.en = D.clamp(S.en + E, 0, MAXE); S.st.react = (S.st.react || 0) + 1;
  React_.R.forEach(([k, id]) => { if (id[0] === '@') { const s = id.slice(1); if (S.el[s] !== 1) { S.el[s] = 1; renderTray(); } } else if (store(id, k, null)) toast('¡NUEVO! ' + nameOf(id).html, 'ok'); });
  toast('⚗ ' + esc(rx.name) + ' · ⚡' + (E >= 0 ? '+' : '') + E, 'ok'); say('react'); sfx(rx.dH < -300 ? 'boom' : 'ok'); vib(30);
  if (rx.dH < -300) { const r = $('#reactPane').getBoundingClientRect(); boom(r.left + r.width / 2, r.top + 60); shake(); }
  save(); hud(); renderReact(); const box = $('#reactPane .rx'); if (box) box.insertAdjacentHTML('afterbegin', `<div class="film">${esc(rx.name)}: ${esc(rx.desc)}</div>`);
  if (MIS && MIS.p.k === 'r' && MIS.p.id === rx.id) completeMission();
  return rx;
}

/* ============================================================
   FORJA NUCLEAR
   ============================================================ */
const Forge = { slots: [null, null, null], flux: 0, log: [] };
const nucSort = (a, b) => { const x = NUC.parse(a), y = NUC.parse(b); return x.z - y.z || x.a - y.a; };
function renderForge() {
  const items = Forge.slots.map(k => k && NUC.parse(k)), r = NUC.fuse(items, Forge.flux);
  const sl = (k, i) => k ? (() => { const p = NUC.parse(k); return `<button class="slot" style="--c:${colOf(D.elem(Math.max(1, p.z)).sym)}" data-act="unslot" data-arg="${i}" aria-label="Quitar ${esc(NUC.name(p.z, p.a))}">${NUC.label(p.z, p.a)}<small>${esc(NUC.name(p.z, p.a))}</small></button>`; })() : `<button class="slot empty" data-act="noop" aria-label="Ranura vacía">+<small>núcleo</small></button>`;
  let pv = '<span class="m">Carga núcleos en las ranuras del acelerador. Z (protones) y A (masa) se suman: Z dice qué elemento sale.</span>';
  const zs = items.filter(Boolean);
  if (zs.length || Forge.flux) {
    const calc = 'Z = ' + (zs.map(p => p.z).join(' + ') || '0') + ' = <b>' + r.Z + '</b> · A = ' + ([...zs.map(p => p.a), ...(Forge.flux ? [Forge.flux + 'n'] : [])].join(' + ') || '0') + ' = <b>' + r.A + '</b>';
    if (r.ok) { const p = r.prod, e = D.elem(p.z), tag = { stable: '<span class="ok">ESTABLE</span>', decay: '<span class="gold">DECAE ' + r.steps.join(' ') + '</span>', island: '<span class="ok">ISLA DE ESTABILIDAD</span>', shv: '<span class="bad">SUPERPESADO · vive milisegundos</span>' }[r.kind];
      pv = `<div class="m">${calc}</div><div class="big">→ ${NUC.label(p.z, p.a)} ${esc(p.z === 126 && S.eternio ? 'Eternio' : e.name)}</div>${tag}${NUC.radio(p.z, p.a) && r.kind !== 'shv' ? ' <span class="gold">☢ radiactivo</span>' : ''} · <span class="${r.net >= 0 ? 'ok' : 'bad'}">⚡ ${r.net >= 0 ? '+' : ''}${r.net}</span>${r.msg ? '<div class="m">' + esc(r.msg) + '</div>' : ''}`; }
    else pv = `<div class="m">${calc}</div><div class="bad">${esc(r.msg)}</div>`;
  }
  const want = MIS && MIS.p.k === 'f' && dOf(MIS.L).g >= 2 ? new Set(MIS.p.r.split('+').filter(t => !/^\d+n$/.test(t))) : null;
  const nucs = Object.keys(S.nuc).sort(nucSort).map(k => { const p = NUC.parse(k); if (!p) return ''; const hint = want && want.has(k) && !Forge.slots.includes(k) ? ' hint' : ''; return `<button class="nuc${hint}" style="--c:${colOf(D.elem(Math.max(1, p.z)).sym)}" data-act="nuc" data-arg="${k}">${NUC.label(p.z, p.a)}<small>Z${p.z} A${p.a}</small></button>`; }).join('');
  const pr = r.ok && r.prod, pe = pr && D.elem(pr.z), core = pr ? `<div class="ptile${r.kind === 'shv' ? ' shv' : ''}" style="--c:${colOf(pe.sym)}"><small>${pr.z}</small><b>${esc(pr.z === 126 && S.eternio ? 'Et' : pe.sym)}</b><span>A ${pr.a}</span></div>` : `<div class="ptile q"><b>?</b><span>${zs.length ? 'no funde' : 'vacío'}</span></div>`;
  const ring = `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M24 24L52 52M176 24L148 52M24 176L52 148M176 176L148 148" class="inj"/><circle cx="100" cy="100" r="72" class="rt0"/><circle cx="100" cy="100" r="72" class="rt"/><circle cx="100" cy="100" r="58" class="ri"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="94" y="20" width="12" height="16" rx="2" class="mg" transform="rotate(${i * 45 + 22.5} 100 100)"/>`).join('')}<g class="beam"><circle cx="100" cy="28" r="5" class="pa"/><circle cx="100" cy="172" r="5" class="pb"/></g><circle cx="100" cy="100" r="40" class="glow"/></svg>`;
  $('#forgePane').innerHTML = `<div class="forge"><div class="fcol"><div class="accel${r.ok ? ' armed' : ''}" id="accel">${ring}<div class="port p0">${sl(Forge.slots[0], 0)}</div><div class="port p1">${sl(Forge.slots[1], 1)}</div><div class="port p2">${sl(Forge.slots[2], 2)}</div>
   <div class="port p3 flux" aria-label="Tanque de neutrones"><button data-act="flux" data-arg="1" aria-label="Más neutrones">+</button><span>${Forge.flux}n</span><button data-act="flux" data-arg="-1" aria-label="Menos neutrones">−</button></div><div class="core">${core}</div></div>
  <div class="fctl"><button class="fuse${r.ok ? ' hint' : ''}" data-act="fuse">☢ Fusionar</button><button class="btn gh sm" data-act="fclear" aria-label="Vaciar ranuras">✕</button><button class="btn gh sm" data-act="flux" data-arg="10">+10n</button></div></div>
  <div class="fcol"><div class="prev" id="fprev">${pv}</div><div class="sec-t">Cápsulas de núcleos · toca para cargar</div><div class="nucs">${nucs}</div>
  <div class="sec-t">Bitácora de la forja</div><div class="flog">${Forge.log.slice(-5).reverse().map(esc).join('<br>') || 'Sin fusiones todavía. Prueba p + n.'}</div></div></div>`;
}
function addNuc(k) { const i = Forge.slots.indexOf(null); Forge.slots[i < 0 ? 2 : i] = k; sfx('tap'); renderForge(); }
function fuse() {
  const items = Forge.slots.map(k => k && NUC.parse(k)), r = NUC.fuse(items, Forge.flux);
  if (!r.ok) { if (r.cost > S.en) { toast('Energía insuficiente', 'bad'); return r; } S.en -= r.cost; toast(esc(r.msg), 'bad'); sfx('bad'); shake($('#forgePane')); Forge.log.push('✕ ' + r.msg); hud(); renderForge(); return r; }
  if (r.net < 0 && S.en + r.net < 0) { toast('Energía insuficiente: necesitas ⚡' + (-r.net) + '. Fusiona núcleos ligeros (D + D) o resuelve problemas.', 'bad'); sfx('bad'); return r; }
  S.en = D.clamp(S.en + r.net, 0, MAXE); S.st.fuse++;
  const p = r.prod, e = D.elem(p.z), k = NUC.key(p.z, p.a), sym = e.sym; let msg;
  if (r.kind === 'shv') { if (!S.el[sym]) S.el[sym] = 'det'; msg = '☢ ' + NUC.label(p.z, p.a) + ' ' + e.name + ' detectado: decae en milisegundos'; }
  else {
    const newN = !S.nuc[k]; S.nuc[k] = 1; const newE = S.el[sym] !== 1 && p.z > 1; if (newE) S.el[sym] = 1;
    if (p.z === 126 && r.kind === 'island') S.eternio = 1;
    msg = (newE ? '¡ELEMENTO NUEVO! ' : newN ? '¡Núcleo nuevo! ' : '') + NUC.label(p.z, p.a) + ' ' + (p.z === 126 && S.eternio ? 'Eternio' : e.name) + (r.steps.length ? ' (' + r.steps.join(' ') + ')' : '');
    if (newE) { renderTray(); dotFr(); say('element'); }
  }
  Forge.log.push(NUC.label(p.z, p.a) + ' ← ' + Forge.slots.filter(Boolean).join(' + ') + (Forge.flux ? ' + ' + Forge.flux + 'n' : '') + ' · ⚡' + (r.net >= 0 ? '+' : '') + r.net);
  toast(msg, 'ok'); sfx('fuse'); vib(30); renderForge(); const pv = $('#fprev'); if (pv) pv.classList.add('fuseFx'); const ac = $('#accel'); if (ac) ac.classList.add('fire');
  hud(); save();
  if (MIS && MIS.p.k === 'f') { const q = MIS.p; if (p.z === q.z && (!q.a || q.a === p.a) && (q.det ? true : r.kind !== 'shv') && (!q.isl || r.kind === 'island')) completeMission(); }
  return r;
}

/* ============================================================
   DESTILACIÓN (puzzle de clasificar líquidos)
   ============================================================ */
const LIQ = ['#6cc0c4', '#ef5f54', '#8ccf8a', '#f0b435', '#7a62b0', '#ff7a3d', '#f6ecd6', '#5a7dff'];
let SO = null;
function startSort(L, i) {
  const p = LEVELS[L - 1].P[i], g = SORT.gen(p.n, L * 1000 + i * 17 + (S.st.fail || 0));
  SO = { L, i, p, st: g.st, init: g.st.map(t => t.slice()), sol: g.sol, sel: null, moves: 0, hist: [], t: p.T, T: p.T };
  $('#sortOv').hidden = false; renderSort();
}
function renderSort() {
  if (!SO) return; const el = $('#sortOv'), mix = SO.p.mix;
  el.innerHTML = `<div class="bt-top"><span class="mega">⚱ ${esc(SO.p.t)}</span><span class="m">Movimientos ${SO.moves}</span><span class="tm" id="soT">${Math.ceil(SO.t)}</span><button class="btn gh sm" data-act="sundo">⟲</button><button class="btn gh sm" data-act="sreset">Reiniciar</button><button class="btn gh sm" data-act="squit">Salir</button></div>
  <div class="sbody"><div class="tubes">${SO.st.map((t, k) => `<button class="tube${SO.sel === k ? ' sel' : ''}" data-act="stube" data-arg="${k}" aria-label="Tubo ${k + 1}">${t.map(c => `<i class="lq${c % 8}" style="background:${LIQ[c]}"><span>${fHTML(DB.comp[mix[c]] ? DB.comp[mix[c]].f : mix[c])}</span></i>`).join('')}</button>`).join('')}</div>
  <div class="legend">${mix.map((m, c) => `<span><i style="background:${LIQ[c]}"></i>${esc(DB.comp[m] ? DB.comp[m].name : m)}</span>`).join('')}</div>
  <p class="m sm">Toca un tubo y luego otro: la capa de arriba se vierte si cae sobre el mismo líquido o en un tubo vacío.</p></div>`;
}
function sortTap(k) {
  if (!SO) return; const st = SO.st; if (!st[k]) return;
  if (SO.sel == null) { if (st[k] && st[k].length) { SO.sel = k; sfx('tap'); } renderSort(); return; }
  if (SO.sel === k) { SO.sel = null; renderSort(); return; }
  if (SORT.can(st, SO.sel, k)) { SO.hist.push(st.map(t => t.slice())); SORT.pour(st, SO.sel, k); SO.moves++; SO.sel = null; sfx('pour'); vib(10);
    if (SORT.solved(st)) { const s = SO; SO = null; $('#sortOv').hidden = true; say('sort'); const used = 1 - Math.max(0, s.t) / s.T; win(s.L, s.i, s.late ? 1 : used <= .4 ? 3 : used <= .7 ? 2 : 1, Math.max(0, Math.round(s.t)) * 2); return; } }
  else { toast('Solo sobre el mismo líquido o en un tubo vacío con espacio'); SO.sel = st[k] && st[k].length ? k : null; sfx('bad'); }
  renderSort();
}

