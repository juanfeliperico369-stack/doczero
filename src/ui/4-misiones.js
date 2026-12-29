/* ============================================================
   MISIONES, RECOMPENSAS, FALLOS
   ============================================================ */
let MIS = null;
function giftLevel(L) { (LEVELS[L - 1].gift || []).forEach(s => { if (S.el[s] !== 1) S.el[s] = 1; }); }
function nextAfter(L, i) { if (L > S.unl || (DE.eco.full() && L !== S.unl)) for (let l = L; l <= LEVELS.length; l++) for (let q = l === L ? i + 1 : 0; q < 10; q++) if (!S.prog[D.pk(l, q)]) return [l, q]; return nextOpen(); }
function nextOpen() { for (let L = 1; L <= S.unl; L++) for (let i = 0; i < 10; i++) if (!S.prog[D.pk(L, i)]) return [L, i]; return null; }
/* todo abierto (web, versión completa o aula): al saltar adelante se entrega lo que ya tendrías a esa altura */
function kit(L, i) {
  LEVELS.forEach(l => { if (l.n > L) return; (l.gift || []).forEach(s => { S.el[s] = 1; }); l.P.forEach((p, q) => { if (l.n === L && q >= i) return;
    if (p.k === 'f') { p.r.split('+').forEach(k => { if (!/^\d+n$/.test(k) && NUC.parse(k)) S.nuc[k] = 1; }); const c = DE.rec.CANON[p.z], sy = D.elem(p.z).sym; if (c) S.nuc[c] = 1; if (S.el[sy] !== 1) S.el[sy] = p.det ? 'det' : 1; if (p.z === 126) S.eternio = 1; }
    else if (p.k === 'r') REACT.rx[p.id].R.forEach(([, x]) => { if (x[0] === '@') S.el[x.slice(1)] = 1; else if (!S.fr[x]) S.fr[x] = { c: 1, t: 1 }; });
    else if (p.k === 'm' && !S.fr[p.id]) S.fr[p.id] = { c: 1, t: 1 }; }); }); renderTray();
}
function startProblem(L, i) {
  closeModal(); const p = LEVELS[L - 1].P[i]; if (!p) return;
  if (!D.problemOpen(S, L, i)) return toast('Resuelve primero el problema anterior', 'bad');
  BOOST = QUIET || !S.set.adap ? null : DE.lab.boost(L, i);
  if (CH) chalEnd(true);
  { const n = +SEASON(L)[0], sk = 's' + n + 'i'; if (n > 1 && L % 10 === 1 && !S.seen[sk]) { S.seen[sk] = 1; save(); if (!QUIET && STORY[sk]) { slides(STORY[sk], () => { levelTalk(L); startProblem(L, i); }); return; } } }
  if (L > S.unl) kit(L, i);
  { const k = D.pk(L, i), t = S.pt[k] || (S.pt[k] = {}); t.a = (t.a || 0) + 1; PT0[k] = Date.now(); }
  S.cur = L; hud();
  if (p.k === 'b') return openDeck(L, i);
  endMission();
  if (p.k === 's') { startSort(L, i); return; }
  if (p.k === 'g') { DE.genes.start(L, i); return; }
  if (p.k === 'o') { DE.org.start(L, i); return; }
  if (p.k === 'e') { DE.obs.start(L, i); return; }
  if (p.k === 'd' || p.k === 'v' || p.k === 'n') { DE.retos.start(L, i); return; }
  MIS = { L, i, p, t: p.T, T: p.T, hint: false, late: false };
  const g = dOf(L).g;
  setTab('lab');
  if (p.k === 'f') setMode('forge');
  else if (p.k === 'r') { React_.L = []; React_.R = []; React_.auto = false; setMode('react'); }
  else {
    setMode('mol'); clearLab(true); Lab.view = { x: 0, y: 0, z: 1 }; Lab.ghost = null;
    if (p.k === 'm' && g >= 2) { const bp = bpOf(p.id, g === 3); Lab.ghost = { atoms: bp.atoms.map(a => ({ ...a, f: null })), bonds: bp.bonds, withH: g === 3 }; const gh = Lab.ghost; requestAnimationFrame(() => { resize(); if (gh && Lab.ghost === gh) fit(gh.atoms); }); }
  }
  renderSide(); renderTray();
}
function endMission() { MIS = null; Lab.ghost = null; redraw(); renderSide(); }
function completeMission() { const m = MIS; if (!m) return; if (m.ch) return chalNext(); const used = 1 - m.t / m.T, stars = m.late ? 1 : used <= .4 ? 3 : used <= .7 ? 2 : 1; endMission(); DE.lab.medals(m); win(m.L, m.i, stars, Math.round(Math.max(0, m.t)) * 2); }
function failMission(why) {
  const m = MIS; if (!m) return; if (m.ch) { chalEnd(true); return; } endMission(); const p = m.p;
  const hint = p.k === 'f' ? 'Receta posible: ' + esc(p.r.replace(/\+/g, ' + ')) : p.k === 'r' ? 'Ecuación: ' + esc(REACT.rx[p.id].eq.replace(/@/g, '').replace(/\+/g, ' + ').replace('=', ' → ')) : DE.i18n.t('Fórmula: {}.').replace(/\{\}.*$/, '') + fHTML(DB.comp[p.id] ? DB.comp[p.id].f : DB.poly[p.id] ? DB.poly[p.id].mk : p.id) + '. <span>Cuenta las manos de cada átomo.</span>';
  lose(m.L, m.i, why, hint);
}
function missionCheck(made) { if (!MIS || (MIS.p.k !== 'm' && MIS.p.k !== 'p')) return; if (made.some(r => r.id === MIS.p.id)) completeMission(); }
function useHint() {
  if (!MIS) return; const c = MIS.p.k === 'r' ? 15 : 20; if (S.en < c) return toast('Necesitas ⚡' + c, 'bad');
  S.en -= c; MIS.hint = true; if (MIS.i >= 0) { const t = S.pt[D.pk(MIS.L, MIS.i)] || (S.pt[D.pk(MIS.L, MIS.i)] = {}); t.h = (t.h || 0) + 1; } if (MIS.p.k === 'r') { React_.auto = true; syncRx(true); renderReact(); } hud(); renderSide(); sfx('tap');
}
/* ---------- desafíos: reto diario y duelos (5 moléculas con semilla) ---------- */
function dateKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function chalList(seed) {
  const r = D.mulberry(seed), cand = Object.values(DB.comp).filter(c => !c.s2 && c.atoms >= 2 && c.atoms <= 16 && Object.keys(c.cnt).every(e => COMMON.includes(e))), out = [];
  [[2, 3], [3, 5], [4, 7], [6, 10], [8, 16]].forEach(([a, b]) => { const pool = cand.filter(c => c.atoms >= a && c.atoms <= b && !out.includes(c.id)); out.push(pool[Math.floor(r() * pool.length)].id); });
  return out;
}
function startChallenge(kind, seed, opt) {
  closeModal(); if (BT) { BT = null; document.body.classList.remove('inbattle'); $('#bstrip').hidden = true; synT('Crear'); } if (SO) { SO = null; $('#sortOv').hidden = true; } endMission();
  CH = Object.assign({ kind, seed, list: chalList(seed), idx: 0, el: 0, skips: 0, rival: null }, opt || {});
  setTab('lab'); setMode('mol'); chalTarget();
  showLine(['eter', 'feliz', kind === 'daily' ? 'Reto diario: cinco moléculas, todos los elementos comunes. El reloj corre.' : kind === 'sprint' ? 'Contrarreloj: cinco moléculas al azar. Bate tu récord.' : kind === 'custom' ? 'Reto del profe: ' + CH.list.length + ' moléculas. ¡A construir!' : 'Duelo: las mismas cinco moléculas para los dos. Que gane la mejor química.']);
}
function chalTarget() { const id = CH.list[CH.idx]; clearLab(true); Lab.ghost = null; Lab.view = { x: 0, y: 0, z: 1 }; MIS = { L: S.cur, i: -1, ch: 1, p: { k: 'm', id, t: 'Reto ' + (CH.idx + 1) + '/' + CH.list.length, d: 'Construye ' + DB.comp[id].name + ' con cualquier elemento común.', T: 1 }, t: 1, T: 1, hint: true }; renderTray(); renderSide(); }
function chalNext() { MIS = null; CH.idx++; sfx('win'); vib(30); if (CH.onProg) CH.onProg(CH.idx, CH.el + CH.skips * 30); if (CH.idx >= CH.list.length) return chalEnd(); toast('✓ ' + CH.idx + '/' + CH.list.length + ' · ' + fmtT(CH.el + CH.skips * 30), 'ok'); chalTarget(); }
function chalSkip() { if (!CH) return; CH.skips++; toast('+30 s de penalización', 'bad'); chalNext(); }
function chalEnd(quit) {
  const c = CH; if (!c) return; CH = null; MIS = null; Lab.ghost = null; renderTray(); renderSide();
  if (quit) { if (c.kind === 'duel' && c.onEnd) c.onEnd(9999); toast('Reto abandonado'); return; }
  const total = c.el + c.skips * 30;
  if (c.kind === 'daily') {
    const today = dateKey(), y = dateKey(new Date(Date.now() - 864e5)), d = S.daily, first = d.last !== today;
    if (first) { d.streak = d.last === y ? d.streak + 1 : 1; d.last = today; S.en = D.clamp(S.en + 50, 0, MAXE); S.sc += 300; }
    d.best[today] = Math.min(d.best[today] || 1e9, total); const ks = Object.keys(d.best).sort(); while (ks.length > 60) delete d.best[ks.shift()];
    save(true); hud(); sfx('win'); say('win');
    const txt = '🔥 Reto diario de Doc Element (' + today + '): 5 moléculas en ' + fmtT(total) + ' · racha ' + d.streak + ' días. ¿Me ganas? ' + CFG.URL;
    modal(`<div class="res"><div class="por big">${D.CH.doc('loco', rankN())}</div><div><div class="pag">Reto diario · ${today}</div><h2 class="mega">${fmtT(total)}</h2><p>Racha: <b class="gold">🔥 ${d.streak} día(s)</b> · mejor de hoy ${fmtT(d.best[today])}${c.skips ? ' · ' + c.skips + ' salto(s)' : ''}${first ? ' · ⚡ +50' : ''}</p><p class="m sm">Vuelve mañana: cada día hay cinco moléculas nuevas, iguales para todo el mundo.</p><div class="row"><button class="btn pri" data-act="dshare" data-arg="${esc(txt)}">⇪ Compartir resultado</button><button class="btn gh" data-act="close">Cerrar</button></div></div></div>`);
    return;
  }
  if (c.onEnd) c.onEnd(total);
}
function win(L, i, stars, bonus) {
  BOOST = null;
  const k = D.pk(L, i), was = D.levelDone(S, L), prev = S.prog[k] || 0;
  S.prog[k] = Math.max(prev, stars); { const t = S.pt[k] || (S.pt[k] = {}); t.w = (t.w || 0) + 1; if (PT0[k]) { t.s = (t.s || 0) + (Date.now() - PT0[k]) / 1000; delete PT0[k]; } }
  const sc = 100 * stars + bonus, done = !was && D.levelDone(S, L); S.sc += sc; S.en = D.clamp(S.en + 20 + 10 * stars, 0, MAXE); S.st.win++;
  const g = DE.eco.gain(L, i, stars, prev, done);
  let up = false; while (S.unl < LEVELS.length && D.levelDone(S, S.unl)) { S.unl++; giftLevel(S.unl); up = true; }
  save(true); hud(); sfx('win'); vib([30, 40, 60]);
  if (up) S.cur = S.unl;
  if (DE.lab.onResult(L, i, stars)) { renderMap(); renderTray(); renderSide(); return; }
  const lvl = LEVELS[L - 1], isEnd = L % 10 === 0 && done, nx = nextAfter(L, i), rm = nx && roomOfP(LEVELS[nx[0] - 1].P[nx[1]]), same = nx && rm === roomOfP(lvl.P[i]), r = rm && DE.ship.ROOM[rm];
  if (!(lvl.P[i].k === 'd' && lvl.P[i].mode === 'dil')) say(done ? 'level' : 'win');
  const show = () => modal(`<div class="res win"><div class="por big">${D.CH.doc(stars === 3 ? 'loco' : 'feliz', rankN())}</div><div><div class="pag">Nivel ${L} · reto ${i + 1} de 10</div><h2 class="mega">${esc(lvl.P[i].t)}</h2><div class="stars">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : 'off'}" style="animation-delay:${.15 + k * .18}s">★</span>`).join('')}</div><div class="gains"><span>✦ +${g.xp} exp</span><span>🪙 +${g.co}</span><span>⚡ +${20 + 10 * stars}</span></div>` +
    (done ? `<div class="film">Nivel ${L} completado: ${esc(lvl.t)}.${up && S.unl > L ? ' Se abre el nivel ' + S.unl + ': ' + esc(LEVELS[S.unl - 1].t) + '.' : ''}</div>` : '') +
    g.got.map(it => `<button class="gotit" data-act="shop" data-arg="${it.cat}"><b>🎁 ${esc(it.n)}</b><small>${esc(it.lore)}</small></button>`).join('') +
    `<div class="row" style="margin-top:10px">${isEnd ? `<button class="btn pri" data-act="ending" data-arg="${L / 10}">Final de temporada ▸</button>` : nx ? same ? `<button class="btn pri" data-act="go" data-arg="${nx[0]},${nx[1]}">Siguiente ▸</button>` : `<button class="btn pri" data-act="travel" data-arg="${nx[0]},${nx[1]}">${r.ic} Ir ${esc(r.a)} ▸</button><button class="btn gh" data-act="go" data-arg="${nx[0]},${nx[1]}">⏩ Empezar ya</button>` : ''}<button class="btn gh" data-act="toship">⌂ Nave</button></div></div></div>`);
  if (done && !QUIET) DE.eco.inter(L, show); else show();
  renderMap(); renderTray(); renderSide(); if (up) levelTalk(S.unl);
}
function lose(L, i, why, hint) {
  BOOST = null;
  S.st.fail++; { const t = S.pt[D.pk(L, i)] || (S.pt[D.pk(L, i)] = {}); t.f = (t.f || 0) + 1; } save(); sfx('lose'); vib(120); say('lose');
  if (DE.lab.onResult(L, i, 0, why)) return;
  modal(`<div class="res"><div class="por big">${D.CH.doc('triste', rankN())}</div><div><div class="pag">Nivel ${L} · Problema ${i + 1} / 10</div><div class="boxed spaced bad-b">Fallo</div><h2 class="mega">${esc(LEVELS[L - 1].P[i].t)}</h2><p class="w">${esc(why)}</p><div class="film">ÉTER: ${hint}</div><div class="row" style="margin-top:10px"><button class="btn pri" data-act="go" data-arg="${L},${i}">Reintentar ▸</button><button class="btn gh" data-act="toship">⌂ Nave</button></div></div></div>`);
}

