/* ============================================================
   BATALLA (cartas + timing tipo Skywire + propagación tipo Plague Inc)
   ============================================================ */
let BT = null, DECK = new Set();
function openDeck(L, i) {
  const p = LEVELS[L - 1].P[i], cards = D.allCards(S); DECK = new Set((S.deck || []).filter(id => cards.some(c => c.id === id)).slice(0, 4));
  const list = cards.map(c => `<button class="card ${c.kind === 'el' ? 'el' : c.kind}${DECK.has(c.id) ? ' sel' : ''}" style="--c:${c.kind === 'el' ? colOf(c.f) : ''}" data-act="pick" data-arg="${esc(c.id)}"><span class="k">${{ el: 'ELEM', mol: 'MOL', poly: 'POLI', hyb: 'HÍBR' }[c.kind]}</span><span class="f">${fHTML(c.f)}</span><span class="nm">${esc(c.name)}</span><span class="tg">${tagChips(c.tags, 3)}</span></button>`).join('');
  const kid = L <= 2 ? '<p class="ok sm">Consejo: en la batalla aparecerá el plano de una molécula útil. Constrúyela y pulsa ⚗ LANZAR.</p>' : '';
  const rg = Math.round(dOf(L).rg * (p.boss ? 15 : 10)) / 10;
  modal(`<div class="pag">Nivel ${L} · Problema ${i + 1} / 10 · ${p.boss ? 'Jefe' : 'Batalla'} · síntesis bajo presión</div><h2 class="mega">${esc(p.t)}</h2><p class="bfi"><span class="thr">☣</span><span>${esc(p.d)}</span></p>${p.v ? `<p class="bmodo"><b>${MODO[p.v][0]}</b> <span>${MODO[p.v][1]}</span></p>` : ''}${kid}<details class="mas"><summary>Más datos</summary><div class="film">Escáner: ${esc(p.sc)}<br>Amenaza ${p.hp} · ${p.T} s · drena ${String(p.dps).replace('.', ',')} %/s${rg ? ' · se propaga +' + String(rg).replace('.', ',') + '/s' : ''}</div><p class="m">Durante la batalla construyes moléculas en vivo y las LANZAS (×5 de daño, más si son complejas). Repetir la misma sustancia crea resistencia. Estas cartas son munición preparada: 2 tiros cada una.</p></details><div class="sec-t">Munición: elige hasta 4 cartas (<span id="dkn">${DECK.size}</span>/4) · opcional</div>` +
    (cards.length ? `<div class="grid">${list}</div>` : '<p class="m">Aún no tienes cartas: no importa, construirás en vivo.</p>') +
    `<div class="row sticky"><button class="btn pri" data-act="fight" data-arg="${L},${i}">☣ ¡A la batalla!</button><button class="btn gh" data-act="close">Volver</button></div>`);
}
function pick(id, el) { if (DECK.has(id)) DECK.delete(id); else { if (DECK.size >= 4) return toast('Máximo 4 cartas'); DECK.add(id); } el.classList.toggle('sel', DECK.has(id)); const n = $('#dkn'); if (n) n.textContent = DECK.size; sfx('tap'); }
/* cómo se pelea cada batalla (v5.1): nombre, explicación y lo que dice ÉTER al empezar */
const MODO = {
  carga: ['Golpe cargado', 'Cada cierto tiempo la amenaza junta fuerza. Si aciertas mientras carga, le cortas el golpe y pegas más.', 'Está guardando un golpe grande. Ten algo listo y lánzalo cuando empiece a cargar.'],
  aguanta: ['Aguanta', 'La nave se desgasta rápido, pero cada acierto la repara. Ganas si vences a la amenaza o si resistes hasta el final del reloj.', 'No hace falta vencerla. Mantén la nave en pie hasta que se acabe el tiempo.'],
  foco: ['Punto débil', 'Su punto débil cambia cada 10 segundos. Lo que acierta ahí pega más.', 'Su punto débil se mueve. Mira cuál es antes de construir.'],
  coraza: ['Coraza', 'Tiene una coraza que para la mitad del daño. Se rompe con dos sustancias distintas o con tres golpes.', 'Está blindada. Golpéala con dos sustancias distintas y la coraza cae.']
};
const GLYPH = ['☣', '✹', '☢', '⚠', '❂', '✺', '⌬', '☄', '✷', '⚛'];
function recommend(b) { // la molécula más rentable que puedes armar ahora (para el plano en niveles guiados)
  const els = new Set(labEls()); let best = null, bv = 0;
  for (const id in DB.comp) {
    const c = DB.comp[id]; if (c.s2 || !Object.keys(c.cnt).every(e => els.has(e))) continue;
    const card = D.cardFromId(S, id), e = BAT.eff(card, b.ph); if (e <= 0) continue;
    const v = (b.p.v === 'foco' && card.tags[BAT.foco(b)] ? 1.5 : 1) * e * BAT.cpow(card) * BAT.fatigue(b.uses[id]) / BAT.build(card.heavy, card.hasH) / (1 + c.atoms / 30);
    if (v > bv) { bv = v; best = id; }
  }
  return best;
}
function battleGhost() {
  Lab.ghost = null; if (!BT) return; const g = dOf(BT.L).g; if (g < 2) return redraw();
  const id = recommend(BT.b); if (!id) return redraw();
  const bp = bpOf(id, g === 3); Lab.ghost = { id, atoms: bp.atoms.map(a => ({ ...a, f: null })), bonds: bp.bonds, withH: g === 3 };
  const gh = Lab.ghost; requestAnimationFrame(() => { resize(); if (gh && Lab.ghost === gh) fit(gh.atoms); });
}
function startBattle(L, i, ids) {
  ids = (ids || [...DECK]).slice(0, 4); const cards = ids.map(id => D.cardFromId(S, id)).filter(Boolean); S.deck = ids;
  closeModal(); if (CH) chalEnd(true); endMission(); if (SO) { SO = null; $('#sortOv').hidden = true; }
  const p = LEVELS[L - 1].P[i], b = BAT.create(p, cards, dOf(L)); BT = { b, L, i };
  document.body.classList.add('inbattle'); setTab('lab'); setMode('mol'); clearLab(true); Lab.view = { x: 0, y: 0, z: 1 };
  const st = $('#bstrip');
  st.innerHTML = `<div class="tw"><div class="threat" id="thr">${GLYPH[(L * 3 + i) % GLYPH.length]}</div>${b.crit ? '<div class="ring" id="ring"></div>' : ''}</div>
  <div class="bs-c"><div class="bs-t"><span class="mega">${esc(p.t)}</span><span class="combo" id="btC"></span>${p.v ? '<span class="bmod" id="btMo"></span>' : ''}</div><div class="hb"><i id="btHp" style="width:100%"></i><span id="btHpN">${p.hp}</span></div><div class="hb ship"><i id="btIn" style="width:100%"></i><span id="btInN">Nave 100 %</span></div><div class="phase" id="btPh">${esc(p.sc)}${b.rg ? ' · ☣ se propaga +' + +b.rg.toFixed(1) + '/s' : ''}${p.mut ? ' · ⟳ muta cada ' + p.mut + ' s' : ''}</div></div>
  <div class="bs-r"><span class="tm" id="btT">${p.T}</span><button class="btn gh sm" data-act="flee">Huir</button></div>`;
  st.hidden = false; synT('Lanzar');
  battleGhost(); renderSide(); renderTray(); sfx('tap'); vib(40);
  showLine(p.v ? ['eter', 'neutral', MODO[p.v][2]] : ['eter', L <= 2 ? 'neutral' : 'enojado', L <= 2 ? 'Construye la molécula del plano y pulsa LANZAR. Lo que fabricas en vivo pega cinco veces más.' : 'Lee el escáner, construye y lanza. Si repites la misma sustancia, se vuelve resistente.']);
}
function shotFx(fromEl, r, label) {
  if (QUIET || TEST) return; const thr = $('#thr'); if (!thr) return;
  const a = (fromEl || $('#bSyn')).getBoundingClientRect(), t = thr.getBoundingClientRect();
  const s = document.createElement('div'); s.className = 'shot'; s.style.left = (a.left + a.width / 2 - 8) + 'px'; s.style.top = (a.top + a.height / 2 - 8) + 'px';
  s.style.background = r.kind === 'hit' ? (r.crit ? 'var(--amb)' : 'var(--ink)') : r.kind === 'heal' ? 'var(--mag)' : '#777'; s.style.color = s.style.background; document.body.appendChild(s);
  requestAnimationFrame(() => { s.style.transform = `translate(${t.left + t.width / 2 - a.left - a.width / 2}px,${t.top + t.height / 2 - a.top - a.height / 2}px)`; s.style.opacity = '.3'; });
  setTimeout(() => s.remove(), 340);
  setTimeout(() => {
    const st = $('#bstrip'); if (!st) return; const pp = document.createElement('div'); pp.className = 'pop';
    pp.style.left = (12 + Math.random() * 40) + '%'; pp.style.top = '42%'; pp.style.color = r.kind === 'hit' ? 'var(--amb)' : r.kind === 'heal' ? 'var(--mag)' : '#999';
    const I = DE.i18n.t; pp.textContent = r.kind === 'hit' ? (r.ex ? I({ corte: '¡Golpe cortado!', foco: '¡En el punto!', rota: '¡Coraza rota!' }[r.ex]) + ' ' : r.crit ? I('¡CRÍTICO!') + ' ' : '') + '−' + r.dmg + (r.f < 1 ? ' · ' + I('resistencia') + ' ×' + r.f.toFixed(2) : '') + (BT && BT.b.combo > 1 ? ' · combo ×' + BAT.mult(BT.b.combo).toFixed(1) : '') : r.kind === 'heal' ? I('¡EMPEORA! +' + Math.round(r.dmg / 2)) : I('SIN EFECTO');
    if (label) pp.textContent = label + ' ' + pp.textContent;
    st.appendChild(pp); setTimeout(() => pp.remove(), 1000); thr.classList.remove('hit'); void thr.offsetWidth; thr.classList.add('hit');
  }, 300);
}
function throwCard(k) {
  if (!BT || BT.b.over) return null; const b = BT.b, c = b.deck[k]; if (!c) return null;
  const r = BAT.throw(b, c); if (!r) { if (!(b.ammo[c.id] > 0)) toast('Sin munición de ' + esc(c.name) + ': constrúyela'); return null; }
  shotFx($$('#mis .dk')[k], r); renderSide();
  sfx(r.crit ? 'crit' : r.kind === 'hit' ? 'hit' : r.kind === 'heal' ? 'heal' : 'tap'); vib(r.kind === 'hit' ? (r.crit ? 30 : 15) : 60);
  return r;
}
function launch(made) { // lo sintetizado en batalla se lanza contra la amenaza
  if (!BT) return []; const out = [];
  made.forEach(m => {
    if (!BT || BT.b.over) return; const card = D.cardFromId(S, m.id); if (!card) return;
    const r = BAT.launch(BT.b, card); if (!r) return; out.push(r);
    shotFx($('#bSyn'), r, D.fUni(nameOf(m.id).f));
    sfx(r.crit ? 'crit' : r.kind === 'hit' ? 'boom' : 'bad'); vib(r.kind === 'hit' ? 40 : 80);
  });
  if (out.some(r => r.kind === 'heal')) say('lose');
  battleUI(); if (BT) { battleGhost(); renderSide(); }
  return out;
}
function battleUI() {
  if (!BT) return; const b = BT.b, set = (id, f) => { const e = document.getElementById(id); if (e) f(e); };
  set('btT', e => { e.textContent = Math.max(0, Math.ceil(b.t)); e.classList.toggle('low', b.t < 12); });
  set('btHp', e => e.style.width = (100 * Math.max(0, b.hp) / b.max) + '%'); set('btHpN', e => e.textContent = Math.max(0, Math.round(b.hp)) + ' / ' + b.max);
  set('btIn', e => e.style.width = Math.max(0, b.integ) + '%'); set('btInN', e => e.textContent = 'Nave ' + Math.max(0, Math.round(b.integ)) + ' %');
  if (b.p.v) set('btMo', e => { const v = b.p.v, on = v === 'carga' ? BAT.cargando(b) : v === 'coraza' && b.cor.length > 1, f = v === 'foco' && TAGS[BAT.foco(b)]; let tx = v === 'carga' ? (on ? '¡Está cargando!' : 'Golpe cargado') : v === 'aguanta' ? 'Aguanta' : f ? 'Punto débil: ' + f[0] : on ? 'Coraza rota' : 'Coraza'; if (e.dataset.t !== tx) { e.dataset.t = tx; e.textContent = tx; e.classList.toggle('on', on); } });
  set('btC', e => e.textContent = b.combo > 1 ? 'COMBO ×' + b.combo : '');
  if (b.crit) set('ring', e => { const f = (b.cyc % BAT.WIN) / BAT.WIN, w = BAT.WIN_ON / BAT.WIN, on = f < w; e.style.transform = 'scale(' + (on ? 1 : 1 + .9 * (1 - (f - w) / (1 - w))) + ')'; e.classList.toggle('on', on); });
  b.deck.forEach((c, k) => set('cd' + k, e => e.style.height = (100 * (b.cd[c.id] || 0) / BAT.CD) + '%'));
  while (b.ev.length) { const ev = b.ev.shift(); if (ev.k === 'spike') { shake($('#bstrip')); vib(40); } if (ev.k === 'carga') { sfx('bad'); vib(30); } if (ev.k === 'foco') battleGhost(); if (ev.k === 'phase') { const mu = b.p.mut, wk = Object.keys(b.ph.w).map(t => TAGS[t] ? TAGS[t][0] : t).join(' + '); set('btPh', e => e.innerHTML = '<b class="gold">' + (mu ? '⟳ MUTÓ' : 'FASE 2 · MUTACIÓN') + '</b> · ' + esc(mu && b.phase === 1 ? b.p.sc : b.ph.d) + (mu ? ' · débil a ' + esc(wk) : '')); toast((mu ? '⟳ MUTÓ · ahora es débil a ' + esc(wk) : 'MUTACIÓN: ' + esc(b.ph.d)), 'bad'); battleGhost(); } }
  if (b.over) endBattle();
}
function endBattle() {
  if (DE.school && DE.school.blocking()) DE.school.finish(false);
  const { b, L, i } = BT; BT = null; document.body.classList.remove('inbattle'); const st = $('#bstrip'); st.hidden = true; st.innerHTML = '';
  synT('Crear'); Lab.ghost = null; clearLab(true); renderSide(); renderTray();
  if (b.win) { fxBurst(0, 0, ['#8ccf8a', '#f0b435', '#6cc0c4'], 40); win(L, i, b.stars, Math.round(b.t) * 3 + b.maxCombo * 10 + b.crits * 15 + b.launches * 5); }
  else { const p = b.p, w = D.parseTags(p.w), h = D.parseTags(p.h); lose(L, i, b.why || 'Retirada.', 'Su debilidad: <b>' + tagWords(w) + '</b>' + (Object.keys(h).length ? ' · la alimenta: ' + tagWords(h) : '') + (p.hx ? ' · empeora con: ' + p.hx.split(',').map(x => nameOf(x).f).join(', ') : '') + '. Construye en vivo sustancias con esas propiedades y alterna para evitar la resistencia.'); }
}
function flee() { if (!BT) return; BT.b.over = true; BT.b.win = false; BT.b.why = 'Huiste de la batalla.'; battleUI(); }

/* ============================================================
   PANEL LATERAL: misión + análisis
   ============================================================ */
function renderSide() {
  const box = $('#mis'); if (!box) return;
  if (BT) {
    const b = BT.b;
    box.innerHTML = `<div class="pag">☣ Batalla · N${BT.L}·${BT.i + 1} · lanzadas ${b.launches}</div><div class="m sm">Construye y pulsa <b class="hl">⚗ LANZAR</b>. Lo que repites pierde fuerza (resistencia).</div>` + (b.p.v ? `<p class="bmodo"><b>${MODO[b.p.v][0]}</b> <span>${MODO[b.p.v][1]}</span></p>` : '') + (b.deck.length ? `<div class="sec-t">Munición preparada · teclas 1–4</div><div class="ars">${b.deck.map((c, k) => `<button class="dk" data-act="throw" data-arg="${k}"><span class="f">${fHTML(c.f)}</span><span class="nm">${esc(c.name)}</span><span class="am">${'●'.repeat(b.ammo[c.id] || 0)}${'○'.repeat(BAT.AMMO - (b.ammo[c.id] || 0))}</span><i class="cd" id="cd${k}" style="height:0"></i></button>`).join('')}</div>` : '<p class="m sm">Sin munición preparada: todo depende de lo que construyas.</p>') + (b.crit ? '<p class="m sm">Lanza cuando el anillo dorado toca la amenaza: CRÍTICO ×1,5.</p>' : '');
    analysis(); return;
  }
  if (MIS && MIS.ch) {
    const c = DB.comp[MIS.p.id], cnt = D.countOf(toGraph()), rv = CH.rival;
    box.innerHTML = `<div class="pag">${{ daily: '🔥 Reto diario', duel: '⚔ Duelo LAN', async: '⚔ Duelo Bluetooth', sprint: '⏱ Contrarreloj', custom: '🎓 ' + esc(CH.title || 'Reto del profe') }[CH.kind]} · ${CH.idx + 1}/${CH.list.length}</div><div class="mt">${esc(c.name)}</div><div class="obj"><b>${fHTML(c.f)}</b></div><div class="chk">${Object.keys(c.cnt).map(e => `<span class="${(cnt[e] || 0) === c.cnt[e] ? 'ok' : (cnt[e] || 0) > c.cnt[e] ? 'bad' : ''}">${e} ${cnt[e] || 0}/${c.cnt[e]}</span>`).join('')}</div><div class="tbar"><i style="width:${CH.idx * 20}%;background:var(--grn)"></i></div>${rv ? `<div class="m sm">Rival ${esc(rv.name || '')}: ${rv.done ? '✓ ' + fmtT(rv.el) : (rv.idx || 0) + '/5'}</div><div class="tbar"><i style="width:${(rv.done ? 5 : rv.idx || 0) * 20}%;background:var(--mag)"></i></div>` : ''}<div class="row"><span class="tm" id="mT">${fmtT(CH.el + CH.skips * 30)}</span><button class="btn gh sm" data-act="chskip">Saltar +30 s</button><button class="btn gh sm" data-act="chquit">Rendirse</button></div>`;
    analysis(); return;
  }
  if (!MIS) {
    const nx = nextOpen(), ready = D.levelDone(S, 1);
    box.innerHTML = `<div class="pag">Sin misión activa</div>${nx ? `<button class="btn pri wide" data-act="go" data-arg="${nx[0]},${nx[1]}">▶ ${esc(LEVELS[nx[0] - 1].P[nx[1]].t)}</button><span class="m sm">Nivel ${nx[0]} · problema ${nx[1] + 1}</span>` : '<span class="ok">¡Temporada completada!</span>'}<div class="row"><button class="btn gh sm" data-act="antena">📡 Retos y duelos${S.daily.streak ? ' · 🔥' + S.daily.streak : ''}</button><button class="btn gh sm" data-act="nave">◂ Nave</button></div>`;
  } else {
    const p = MIS.p, L = MIS.L, g = dOf(L).g, kind = { m: '⚗ Síntesis', p: '⛓ Polímero', f: '☢ Forja', r: '⇄ Reacción' }[p.k];
    let obj = '', list = '';
    if (p.k === 'm') {
      const c = DB.comp[p.id], show = g >= 1 || MIS.hint;
      obj = `<div class="obj">${esc(c.name)}${show ? ' · <b>' + fHTML(c.f) + '</b>' : ''}</div>`;
      if (show) { const cnt = D.countOf(toGraph()); list = '<div class="chk">' + Object.keys(c.cnt).map(e => `<span class="${(cnt[e] || 0) === c.cnt[e] ? 'ok' : (cnt[e] || 0) > c.cnt[e] ? 'bad' : ''}">${e} ${cnt[e] || 0}/${c.cnt[e]}</span>`).join('') + '</div>'; }
      else list = '<button class="btn gh sm" data-act="hint">Pista: fórmula ⚡20</button>';
    } else if (p.k === 'p') obj = `<div class="obj">${esc(DB.poly[p.id].name)} · ${DB.poly[p.id].ms.map(m => fHTML(DB.comp[m].f)).join(' + ')}</div><div class="m sm">Bloques en la bandeja → 3 o más en cadena</div>`;
    else if (p.k === 'f') obj = `<div class="obj">Z ${p.z}${p.a ? ' · A ' + p.a : ''} · ${esc(D.elem(p.z).name)}</div>` + (g >= 1 ? `<div class="m sm">Receta: ${esc(p.r.replace(/\+/g, ' + '))}</div>` : '');
    else if (p.k === 'r') { const rx = REACT.rx[p.id]; obj = `<div class="obj">${esc(rx.name)}</div><div class="m sm">${rx.L.map(t => fHTML(REACT.form(t[1]))).join(' + ')} → ${rx.R.map(t => fHTML(REACT.form(t[1]))).join(' + ')}</div>` + (!dOf(L).bal && !MIS.hint ? '<button class="btn gh sm" data-act="hint">Pista: balancear ⚡15</button>' : ''); }
    const low = MIS.t < 15 && dOf(L).fail;
    box.innerHTML = `<div class="pag">${kind} · N${L}·${MIS.i + 1}</div><div class="mt">${esc(p.t)}</div>${obj}${list}<p class="dsc">${esc(p.d)}</p><div class="tbar"><i id="mBar" style="width:${100 * Math.max(0, MIS.t) / MIS.T}%"></i></div><div class="row"><span class="tm${low ? ' low' : ''}" id="mT">${MIS.late ? 'sin prisa' : Math.ceil(MIS.t) + ' s'}</span><button class="btn gh sm" data-act="abandon">Abandonar</button></div>`;
  }
  analysis();
}
function updTimer() { if (!MIS) return; if (MIS.ch) { const t = $('#mT'); if (t) t.textContent = fmtT(CH.el + CH.skips * 30); return; } const b = $('#mBar'), t = $('#mT'); if (b) b.style.width = (100 * Math.max(0, MIS.t) / MIS.T) + '%'; if (t) { t.textContent = MIS.late ? 'sin prisa' : Math.ceil(MIS.t) + ' s'; t.classList.toggle('low', MIS.t < 15 && dOf(MIS.L).fail); } }

/* ============================================================
   FRASCOS · MAPA · TRANSMISIONES
   ============================================================ */
let FF = 'all';
/* diario de descubrimientos (v3.5): cada temporada con sus sustancias; lo que falta aparece como hueco con una pista */
function renderDiario(box) {
  const first = {}; LEVELS.forEach(L => L.P.forEach(p => { const ids = p.k === 'm' || p.k === 'p' ? [p.id] : p.k === 'r' && REACT.rx[p.id] ? REACT.rx[p.id].R.map(t => t[1]) : []; ids.forEach(id => { if ((DB.comp[id] || DB.poly[id]) && !first[id]) first[id] = L.n; }); }));
  const secret = Object.keys(DB.comp).filter(id => !first[id]), seasons = [...new Set(LEVELS.map(L => SEASON(L.n).join('|')))];
  const card = (id, lv) => { const have = !!S.fr[id], c = DB.comp[id] || DB.poly[id], f = DB.poly[id] ? '[' + fHTML(DB.poly[id].ms.map(m => DB.comp[m].f).join('/')) + ']ₙ' : fHTML(c.f);
    if (have) return `<button class="card ${DB.poly[id] ? 'poly' : 'mol'}" data-act="det" data-arg="${esc(id)}"><span class="k">✓</span><span class="f">${f}</span><span class="nm">${esc(c.name)}</span></button>`;
    const open = lv && lv <= S.unl; return `<div class="card off" aria-label="Sin descubrir"><span class="k">${lv ? 'Nivel ' + lv : 'Secreto'}</span><span class="f">${open ? f : '??'}</span><span class="nm">${open ? '¿Cuál será?' : lv ? '???' : 'Experimenta'}</span><span class="tg">${lv ? '' : tagChips(c.tags || {}, 2)}</span></div>`; };
  const sec = (title, ids, lvOf) => { const got = ids.filter(id => S.fr[id]).length; return `<div class="sec-t">${esc(title)} · ${got} de ${ids.length}${got === ids.length && ids.length ? ' ✓' : ''}</div><div class="grid">${ids.map(id => card(id, lvOf(id))).join('')}</div>`; };
  const ids = Object.keys(first), have = ids.concat(secret).filter(id => S.fr[id]).length;
  box.innerHTML = `<div class="sect"><span class="outline">${have}</span><div><div class="pag">de ${ids.length + secret.length} sustancias · los huecos muestran su fórmula cuando abres su nivel</div><h2 class="mega">Diario</h2></div></div>` +
    seasons.map(sn => { const [n, t] = sn.split('|'); return sec('Temporada ' + n + ' · ' + t, ids.filter(id => SEASON(first[id]).join('|') === sn).sort((a, b) => first[a] - first[b]), id => first[id]); }).join('') +
    sec('Secretos (no los pide ninguna misión: descúbrelos experimentando)', secret, () => 0);
}
function renderFr() {
  const box = $('#frBody'); if (!box) return;
  $$('#t-fr .filt button').forEach(b => b.classList.toggle('on', b.dataset.arg === FF));
  if (FF === 'tab') { box.innerHTML = DE.nave.tableHTML(); return; }
  if (FF === 'rec') { box.innerHTML = DE.nave.bookHTML(); return; }
  if (FF === 'diario') return renderDiario(box);
  const items = [];
  if (FF === 'all' || FF === 'el') Object.keys(S.el).filter(s => S.el[s] === 1).sort((a, b) => (D.SYM[a] || 126) - (D.SYM[b] || 126)).forEach(s => { const z = D.SYM[s] || 126, e = D.elem(z); items.push(`<button class="card el" style="--c:${colOf(D.SYM[s] ? s : 'Og')}" data-act="det" data-arg="el:${s}"><span class="k">Z ${z}</span><span class="f">${esc(s)}</span><span class="nm">${esc(z === 126 && S.eternio ? 'Eternio' : e.name)}</span><span class="tg">${tagChips(D.parseTags(ELTAGS[s] || ''), 2)}</span></button>`); });
  Object.keys(S.fr).sort((a, b) => S.fr[a].t - S.fr[b].t).forEach(id => {
    const kind = DB.comp[id] ? 'mol' : DB.poly[id] ? 'poly' : 'hyb', t = (DB.comp[id] || DB.poly[id] || S.hyb[id] || {}).tags || {};
    if (FF === 'med' ? !(t.med || t.bio) : FF !== 'all' && FF !== kind) return;
    const n = nameOf(id);
    items.push(`<button class="card ${kind}" data-act="det" data-arg="${esc(id)}"><span class="k">${{ mol: 'MOL', poly: 'POLI', hyb: 'HÍBR' }[kind]} ×${S.fr[id].c}</span><span class="f">${DB.poly[id] ? '[' + fHTML(DB.poly[id].ms.map(m => DB.comp[m].f).join('/')) + ']ₙ' : fHTML(n.f)}</span><span class="nm">${esc(n.name)}</span><span class="tg">${tagChips(t, 3)}</span></button>`);
  });
  const tot = Object.keys(DB.comp).length + Object.keys(DB.poly).length, have = Object.keys(S.fr).filter(id => DB.comp[id] || DB.poly[id]).length;
  box.innerHTML = `<div class="sect"><span class="outline">${have}</span><div><div class="pag">descubiertos de ${tot} · ${Object.keys(S.hyb).length} híbridos · ${Object.values(S.el).filter(v => v === 1).length} elementos</div><h2 class="mega">Frascos</h2></div></div>` + (items.length ? `<div class="grid">${items.join('')}</div>` : '<p class="m">Aún no hay nada aquí. Sintetiza en el laboratorio.</p>');
}
function drawMini(cv, lay) {
  const c = cv.getContext('2d'), W = cv.width, H = cv.height, xs = lay.a.map(a => a[1]), ys = lay.a.map(a => a[2]);
  const w = Math.max(...xs) - Math.min(...xs) + 70, h = Math.max(...ys) - Math.min(...ys) + 70, s = Math.min(W / w, H / h, 1.4), mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2;
  const P = a => [W / 2 + (a[1] - mx) * s, H / 2 + (a[2] - my) * s];
  c.fillStyle = '#16292c'; c.fillRect(0, 0, W, H);
  lay.b.forEach(([i, j, o]) => { const [x1, y1] = P(lay.a[i]), [x2, y2] = P(lay.a[j]); c.strokeStyle = '#e6d3a8'; c.lineWidth = 2; const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L; (o === 1 ? [0] : o === 2 ? [-3, 3] : [-5, 0, 5]).forEach(f => { c.beginPath(); c.moveTo(x1 + nx * f, y1 + ny * f); c.lineTo(x2 + nx * f, y2 + ny * f); c.stroke(); }); });
  lay.a.forEach(a => { const [x, y] = P(a), mono = a[0][0] === '*', el = mono ? a[0].slice(1) : a[0]; if (mono) { c.fillStyle = '#16292c'; c.strokeStyle = '#8ccf8a'; c.lineWidth = 2; c.beginPath(); c.rect(x - 30 * s, y - 12 * s, 60 * s, 24 * s); c.fill(); c.stroke(); } else inkAtom(c, x, y, (el === 'H' ? 10 : 15) * s, colOf(el), s * .8); c.fillStyle = mono ? '#fbf2dd' : '#12121f'; c.font = (mono ? 13 : el === 'H' ? 15 : 20) * s + 'px Titulos,Signos,Arial Narrow,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(mono ? D.fUni(DB.comp[el].f) : el, x, y + 1); });
}
function detail(id) {
  let html, lay = null;
  if (id.startsWith('el:')) {
    const s = id.slice(3), z = D.SYM[s] || 126, e = D.elem(z), st = S.el[s], pos = D.tablePos(z);
    html = `<div class="pag">Elemento · Z ${z}</div><div class="sect"><span class="outline">${z}</span><h2 class="mega">${esc(z === 126 && S.eternio ? 'Eternio' : e.name)}</h2></div><div class="kv"><b>Símbolo</b><span class="w">${esc(s)}</span><b>Masa atómica</b><span>${String(e.mass).replace('.', ',')} u</span><b>Familia</b><span style="color:${D.CAT[D.catOf(z)][1]}">${D.CAT[D.catOf(z)][0]}</span><b>Periodo</b><span>${pos[0] > 7 ? pos[0] - 3 : pos[0]}</span><b>Valencia (manos)</b><span>${D.valence(s).join(' o ')}</span><b>Estado</b><span class="${st === 1 ? 'ok' : st === 'det' ? 'gold' : 'm'}">${st === 1 ? 'Descubierto' : st === 'det' ? 'Detectado (inestable)' : 'Sin descubrir'}</span></div><p>${esc(DE.rec.fact(z))}</p><button class="btn pri" data-act="rec" data-arg="${z}">⚒ Cómo se crea</button>` + (st === 1 ? `<div class="tg" style="margin-top:10px">${tagChips(D.parseTags(ELTAGS[s] || ''))}</div>` : '') + (z === 126 ? '<p>Ficción casi real: los físicos predicen que el 126 con 184 neutrones sería “doblemente mágico” y viviría mucho más que sus vecinos.</p>' : '');
  } else {
    const c = DB.comp[id] || DB.poly[id] || S.hyb[id]; if (!c) return; const e = S.fr[id] || {}, n = nameOf(id);
    lay = e.lay || (DB.comp[id] ? (() => { const b = bpOf(id, true); return { a: b.atoms.map(a => [a.el, a.x, a.y]), b: b.bonds.map(x => [x.a, x.b, x.o]) }; })() : null);
    html = `<div class="pag">${DB.comp[id] ? 'Compuesto real' : DB.poly[id] ? 'Polímero real' : 'Híbrido · ficción casi real'} · creado ×${e.c || 0}</div><h2 class="mega">${esc(n.name)}</h2><div class="mega" style="font-size:30px;color:var(--wht)">${DB.poly[id] ? '[' + fHTML(DB.poly[id].ms.map(m => DB.comp[m].f).join('/')) + ']ₙ' : fHTML(n.f)}</div><div class="det2">` + (lay ? '<canvas class="mini" id="miniCv" width="300" height="170"></canvas>' : '') + `<div><p>${esc(c.desc)}</p><div class="tg">${tagChips(c.tags)}</div>` +
      (c.mass ? `<div class="kv" style="margin-top:10px"><b>Masa molar</b><span>${c.mass.toFixed(2).replace('.', ',')} g/mol</span>${c.groups && c.groups.length ? `<b>Grupos</b><span>${esc(c.groups.join(', '))}</span>` : ''}${DB.comp[id] && DB.comp[id].mono ? '<b>Uso</b><span class="ok">Monómero: bloque para polímeros</span>' : ''}</div>` : '') + (DB.comp[id] ? `<div class="row" style="margin-top:10px"><button class="btn pri" data-act="recC" data-arg="${esc(id)}">⚒ Cómo se crea</button></div>` : '') + '</div></div>';
  }
  modal(html); const m = $('#miniCv'); if (m && lay) drawMini(m, lay);
}
const ICON = { m: '⚗', p: '⛓', f: '☢', b: '☣', r: '⇄', s: '⚱', g: '⚭', o: '❀', e: '✺', d: '✧', v: '🚀', n: '🛡' }, icOf = p => p.k === 'd' ? { quiz: '✧', sim: '📶', dil: '⚖' }[p.mode] : p.ic || ICON[p.k];
const KIND = p => p.boss ? 'Jefe' : { m: 'Síntesis', p: 'Polímero', f: 'Forja', b: 'Batalla', r: 'Reacción', s: 'Destilación', g: 'Genética', o: p.room === 'obs' ? 'Observatorio' : 'Cultivo', e: 'Observatorio', d: { quiz: 'Pregunta', sim: 'Señales', dil: 'Decisión' }[p.mode], v: 'Vuelo', n: 'Defensa' }[p.k];
