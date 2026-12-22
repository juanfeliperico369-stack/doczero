/* ============================================================
   DOC ELEMENT · EDICIÓN LAB (solo activa si CFG.ED === 'lab'; la compila tools/build.mjs --edition lab)
   Mismo juego, misma historia y mismos 600 problemas, con mejoras propuestas:
   1. Ayuda adaptativa: si fallas un problema, ÉTER sube la ayuda y quita la presión del reloj en ese problema.
   2. Accesibilidad: letra grande, alto contraste y sin animaciones.
   3. Repaso rápido: 8 preguntas sobre lo que ya descubriste (repetición espaciada sencilla).
   4. Copias de seguridad automáticas de la partida (3 últimas) y restauración.
   5. Modo aula: abre todos los niveles, elementos y núcleos en el dispositivo del profe.
   6. Trae sola la partida de la edición original la primera vez.
   7. Contrarreloj (v3.5): cinco moléculas al azar contra tu récord.
   9. Medallas de eficiencia (v3.5): sin pistas, sin deshacer y veloz, por problema (DE.lab.medals en completeMission).
   10. Editor de retos para docentes (v3.5): código RETO-DOC|1|título|ids, validado con parseCode.
   8. Expedición (v3.5): 5 problemas resueltos al azar, 3 vidas y racha (gancho DE.lab.onResult en win/lose).
   ============================================================ */
'use strict';
(function () {
if (CFG.ED !== 'lab') { DE.lab = null; return; }
const K = () => DE.k, esc = DE.esc;
const BAK = 'docelement.lab.bak';
/* 1. ayuda adaptativa: devuelve cambios de dificultad para este problema según cuántas veces falló */
function boost(L, i) {
  const S = K().S(), t = S.pt[DE.pk(L, i)] || {}, f = t.f || 0; if (f < 2) return null;
  const d = DIFF[L - 1] || DIFF[0], n = f >= 4 ? 2 : 1;
  K().toast(`ÉTER ajustó la ayuda (fallaste ${f} veces): ${n > 1 ? 'plano completo y' : 'más pistas y'} sin prisa.`, 'ok');
  return { L, d: { g: Math.min(3, d.g + n), fail: 0, rg: (d.rg || 0) * (n > 1 ? .4 : .65), crit: d.crit } };
}
/* 2. accesibilidad */
function apply() { const s = K().S().set, b = document.body.classList; b.toggle('a-big', !!s.big); b.toggle('a-hc', !!s.hc); b.toggle('a-calm', !!s.calm); }
/* 3. repaso rápido: preguntas generadas con lo que el jugador ya conoce */
let QZ = null;
const shuffle = (a, r) => { for (let q = a.length - 1; q > 0; q--) { const j = Math.floor(r() * (q + 1)); [a[q], a[j]] = [a[j], a[q]]; } return a; };
function questions() {
  const S = K().S(), r = DE.mulberry(Date.now() & 0xffff), out = [];
  const els = Object.keys(S.el).filter(s => S.el[s] === 1 && DE.SYM[s]), comps = Object.keys(S.fr).filter(id => DE.DB.comp[id]);
  const pick = (arr, n, not) => shuffle(arr.filter(x => x !== not), r).slice(0, n);
  for (let q = 0; q < 24 && out.length < 8; q++) {
    const kind = Math.floor(r() * 4);
    if (kind === 0 && els.length >= 4) { const s = els[Math.floor(r() * els.length)], e = DE.elem(DE.SYM[s]); out.push({ q: `¿Qué elemento tiene el símbolo <b>${esc(s)}</b>?`, ok: e.name, opts: shuffle([e.name, ...pick(els, 3, s).map(x => DE.elem(DE.SYM[x]).name)], r) }); }
    else if (kind === 1 && els.length >= 2) { const s = els.filter(x => DE.valence(x)[0] > 0)[Math.floor(r() * els.length)] || 'O', v = Math.max(...DE.valence(s)); out.push({ q: `¿Cuántas manos (enlaces) suele tener <b>${esc(DE.elem(DE.SYM[s]).name)}</b>?`, ok: String(v), opts: shuffle([...new Set([String(v), '1', '2', '3', '4'])].slice(0, 4), r) }); }
    else if (kind === 2 && comps.length >= 4) { const id = comps[Math.floor(r() * comps.length)], c = DE.DB.comp[id]; out.push({ q: `¿Cómo se llama <b>${DE.fHTML(c.f)}</b>?`, ok: c.name, opts: shuffle([c.name, ...pick(comps, 3, id).map(x => DE.DB.comp[x].name)], r) }); }
    else if (kind === 3 && comps.length >= 4) { const id = comps[Math.floor(r() * comps.length)], c = DE.DB.comp[id], tg = Object.keys(c.tags)[0]; if (!tg) continue; const others = Object.keys(TAGS).filter(t => !c.tags[t]); out.push({ q: `${esc(c.name)} es sobre todo…`, ok: TAGS[tg][0], opts: shuffle([TAGS[tg][0], ...pick(others, 3).map(t => TAGS[t][0])], r) }); }
  }
  const seen = new Set(); return out.filter(x => !seen.has(x.q) && seen.add(x.q)).slice(0, 8);
}
function quiz() { const qs = questions(); if (qs.length < 3) return K().toast('Descubre más elementos y compuestos para tener repaso', 'bad'); QZ = { qs, i: 0, ok: 0 }; qview(); }
function qview(fb) {
  const k = K(), z = QZ; if (!z) return; const q = z.qs[z.i];
  if (!q) { const S = k.S(), en = z.ok * 5; S.en = Math.min(CFG.MAX_ENERGY, S.en + en); k.save(); k.hud(); QZ = null;
    return k.modal(`<div class="pag">Repaso rápido</div><h2 class="mega">${z.ok} / ${z.qs.length}</h2><p>${z.ok === z.qs.length ? '¡Perfecto! Lo tienes dominado.' : z.ok >= z.qs.length / 2 ? 'Bien. Repasa lo que fallaste en la Bodega.' : 'Vuelve a la Bodega y mira tus frascos: mañana te irá mejor.'}</p><p class="ok">+⚡${en} de energía</p><div class="row"><button class="btn pri" data-act="labQuiz">Otro repaso</button><button class="btn gh" data-act="close">Cerrar</button></div>`); }
  k.modal(`<div class="pag">Repaso rápido · ${z.i + 1} de ${z.qs.length} · aciertos ${z.ok}</div><h2 class="mega" style="font-size:clamp(24px,4.6vw,38px)">${q.q}</h2>${fb ? `<p class="${fb[0]}">${fb[1]}</p>` : ''}<div class="grid">${q.opts.map(o => `<button class="btn" data-act="labAns" data-arg="${esc(o)}">${esc(o)}</button>`).join('')}</div>`);
}
function answer(o) { const z = QZ, k = K(); if (!z) return; const q = z.qs[z.i]; const good = o === q.ok; if (good) { z.ok++; k.sfx('ok'); } else { k.sfx('bad'); k.vib(40); } z.i++; qview(good ? ['ok', '✓ ¡Correcto!'] : ['bad', '✕ Era: ' + esc(q.ok)]); }
/* 4. copias de seguridad: guarda una instantánea cada 5 min si la partida cambió (máximo 3) */
let lastSnap = '';
function snapshot(force) {
  try { const S = JSON.stringify(K().S()); if (!force && S === lastSnap) return; const list = JSON.parse(localStorage.getItem(BAK) || '[]').filter(x => x && x.t && x.d);
    list.unshift({ t: Date.now(), d: S }); localStorage.setItem(BAK, JSON.stringify(list.slice(0, 3))); lastSnap = S; } catch (e) { }
}
function backups() {
  let list = []; try { list = JSON.parse(localStorage.getItem(BAK) || '[]'); } catch (e) { }
  K().modal(`<div class="pag">Copias automáticas · se guardan cada 5 minutos</div><h2 class="mega">Copias</h2>${list.length ? list.map((x, j) => { let s = {}; try { s = JSON.parse(x.d); } catch (e) { } return `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--pur2);padding:6px 0"><span>${new Date(x.t).toLocaleString()} · nivel ${(+s.unl) | 0} · ${Object.keys(s.prog || {}).length} problemas</span><button class="btn sm" data-act="labRestore" data-arg="${j}">Restaurar</button></div>`; }).join('') : '<p class="m">Todavía no hay copias: se crean solas mientras juegas.</p>'}<div class="row" style="margin-top:8px"><button class="btn gh" data-act="labSnap">Guardar copia ahora</button></div>`);
}
function restore(j) {
  let list = []; try { list = JSON.parse(localStorage.getItem(BAK) || '[]'); } catch (e) { } const x = list[+j]; if (!x) return;
  if (!confirm('¿Volver a esta copia? Perderás lo que hiciste después.')) return;
  snapshot(true); try { DE.ui.setState(JSON.parse(x.d)); K().save(true); K().closeModal(); K().toast('Copia restaurada', 'ok'); } catch (e) { K().toast('Copia dañada', 'bad'); }
}
/* 5. modo aula */
function aula(on) {
  const k = K(), S = k.S();
  if (on) {
    if (!confirm('Modo aula abre TODOS los niveles, elementos y núcleos en este dispositivo para enseñar. Úsalo en el equipo del profe. ¿Activar?')) return false;
    S.unl = LEVELS.length; Object.keys(DE.SYM).forEach(s => { if (DE.valence(s).length && DE.SYM[s] <= 92) S.el[s] = 1; }); LEVELS.forEach(l => (l.gift || []).forEach(s => S.el[s] = 1));
    LEVELS.forEach(l => l.P.forEach(p => { if (p.k === 'f') p.r.split('+').filter(x => !/^\d+n$/.test(x)).forEach(x => { if (DE.NUC.parse(x)) S.nuc[x] = 1; }); }));
  }
  return true;
}
const origOpen = DE.problemOpen; DE.problemOpen = (S, L, i) => !!(S.set && S.set.aula) || origOpen(S, L, i);
/* 6. contrarreloj (v3.5): cinco moléculas al azar con el motor del reto diario; el récord vive en este dispositivo */
const SPR = 'docelement.lab.sprint';
function sprintBest() { try { const v = +localStorage.getItem(SPR); return v > 0 && v < 1e6 ? v : 0; } catch (e) { return 0; } }
function sprint() {
  const k = K(), seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
  k.startChallenge('sprint', seed, { onEnd: total => {
    const best = sprintBest(), rec = !best || total < best; if (rec) try { localStorage.setItem(SPR, String(Math.round(total * 10) / 10)); } catch (e) { }
    const S = k.S(); S.en = Math.min(CFG.MAX_ENERGY, S.en + 15); k.save(); k.hud(); k.sfx('win');
    const f = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
    k.modal(`<div class="pag">Contrarreloj · Edición Lab</div><h2 class="mega">${f(total)}</h2><p>${rec ? '<b class="gold">¡Nuevo récord!</b>' : 'Tu récord: ' + f(best)} · ⚡ +15</p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="labSprint">⏱ Otra vez</button><button class="btn gh" data-act="toship">⌂ Nave</button></div>`);
  } });
}
/* 7. expedición (v3.5): cadena de 5 problemas ya resueltos, al azar y de dificultad creciente, con 3 vidas y multiplicador por racha */
const EXK = 'docelement.lab.exp';
let EX = null;
const exBest = () => { try { const v = +localStorage.getItem(EXK); return v > 0 ? v : 0; } catch (e) { return 0; } };
function expedition() {
  const k = K(), S = k.S(), pool = [];
  LEVELS.forEach(L => L.P.forEach((p, i) => { if ((S.prog[DE.pk(L.n, i)] || 0) > 0) pool.push([L.n, i]); }));
  if (pool.length < 5) return k.toast('Resuelve al menos 5 problemas para abrir la Expedición', 'bad');
  const r = DE.mulberry((Date.now() ^ (Math.random() * 1e9)) >>> 0), pick = shuffle(pool.slice(), r).slice(0, 5).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  EX = { list: pick, idx: 0, lives: 3, score: 0, streak: 0 };
  k.toast('Expedición: 5 problemas, 3 vidas. La racha multiplica los puntos.', 'ok'); next();
}
function next() { const k = K(); k.closeModal(); const [L, i] = EX.list[EX.idx]; k.startProblem(L, i); }
function onResult(L, i, stars, why) {
  if (!EX) return false; const cur = EX.list[EX.idx]; if (!cur || cur[0] !== L || cur[1] !== i) { EX = null; return false; }
  const k = K(), hearts = () => '♥'.repeat(EX.lives) + '♡'.repeat(3 - EX.lives);
  if (stars) { EX.streak++; const pts = stars * 100 * EX.streak; EX.score += pts; EX.idx++;
    if (EX.idx >= EX.list.length) return end(true);
    k.modal(`<div class="pag">Expedición · ${EX.idx} de ${EX.list.length} · ${hearts()}</div><h2 class="mega">+${pts}</h2><p>${'★'.repeat(stars)} · racha ×${EX.streak} · total <b class="gold">${EX.score}</b></p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="labExNext">Siguiente ▸</button><button class="btn gh" data-act="labExQuit">Terminar</button></div>`);
  } else { EX.lives--; EX.streak = 0;
    if (EX.lives <= 0) return end(false);
    k.modal(`<div class="pag">Expedición · ${hearts()}</div><h2 class="mega">Fallo</h2><p class="w">${esc(why || '')}</p><p>Pierdes una vida y la racha. Te quedan ${EX.lives}.</p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="labExNext">↻ Reintentar</button><button class="btn gh" data-act="labExQuit">Terminar</button></div>`);
  }
  return true;
}
function end(done) {
  const k = K(), sc = EX ? EX.score : 0, best = exBest(), rec = sc > best; EX = null;
  if (rec) try { localStorage.setItem(EXK, String(sc)); } catch (e) { }
  const S = k.S(), en = Math.round(sc / 40); S.en = Math.min(CFG.MAX_ENERGY, S.en + en); k.save(); k.hud();
  k.modal(`<div class="pag">Expedición · Edición Lab</div><h2 class="mega">${sc}</h2><p>${done ? 'Expedición completa.' : 'Te quedaste sin vidas.'} ${rec ? '<b class="gold">¡Nuevo récord!</b>' : 'Récord: ' + best} · ⚡ +${en}</p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="labExp">🧭 Otra expedición</button><button class="btn gh" data-act="toship">⌂ Nave</button></div>`);
  return true;
}
/* 8. medallas de eficiencia (v3.5): 🎯 sin pistas · ↺ sin deshacer · ⚡ veloz (menos del 25 % del tiempo). Se guardan por problema */
const MDK = 'docelement.lab.med', MED = [['🎯', 'Sin pistas'], ['↺', 'Sin deshacer'], ['⚡', 'Veloz']];
const medGet = () => { try { const o = JSON.parse(localStorage.getItem(MDK) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
function medals(m) {
  if (!m || m.i < 0 || m.late) return; const got = (!m.hint ? 1 : 0) | (!m.u ? 2 : 0) | (m.T && m.t / m.T >= .75 ? 4 : 0); if (!got) return;
  const o = medGet(), k = DE.pk(m.L, m.i), prev = (o[k] | 0) & 7, nw = got & ~prev; o[k] = prev | got;
  try { localStorage.setItem(MDK, JSON.stringify(o)); } catch (e) { }
  if (nw) setTimeout(() => K().toast('Medallas nuevas: ' + MED.filter((_, j) => nw & (1 << j)).map(x => x[0] + ' ' + x[1]).join(' · '), 'ok'), 400);
}
const medCount = () => Object.values(medGet()).reduce((a, v) => a + ((v & 1) + (v >> 1 & 1) + (v >> 2 & 1)), 0);
/* 10. editor de retos para docentes (v3.5): el profe elige hasta 10 moléculas y comparte un código; el alumno lo pega y juega */
let ED = null;
const edPool = () => Object.values(DE.DB.comp).filter(c => !c.s2 && c.atoms >= 2 && Object.keys(c.cnt).every(e => DE.COMMON.includes(e))).sort((a, b) => a.atoms - b.atoms);
const cleanT = t => String(t || '').replace(/[|<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
function parseCode(code) {
  const m = /^RETO-DOC\|1\|([^|]{0,30})\|([A-Za-z0-9_,]{1,200})$/.exec(String(code || '').trim()); if (!m) return null;
  const ok = new Set(edPool().map(c => c.id)), list = m[2].split(',').filter(id => ok.has(id)).slice(0, 10);
  return list.length && list.length === m[2].split(',').length ? { title: cleanT(m[1]) || 'Reto del profe', list } : null;
}
function editor() {
  ED = ED || { sel: [], title: '' }; const pool = edPool(), k = K();
  k.modal(`<div class="pag">Edición Lab · Editor de retos para docentes</div><h2 class="mega">Crear reto</h2>
   <p class="m sm">Elige de 1 a 10 moléculas (solo elementos comunes). Se juegan en orden con el reloj del reto diario.</p>
   <label class="m sm">Nombre del reto <input id="edT" maxlength="30" value="${esc(ED.title)}" placeholder="Química de 7.º B"></label>
   <div class="sec-t">Elegidas · ${ED.sel.length} de 10</div><div class="row">${ED.sel.map((id, j) => `<button class="btn sm" data-act="labEdDel" data-arg="${j}">${j + 1}. ${esc(DE.DB.comp[id].name)} ✕</button>`).join('') || '<span class="m sm">Toca moléculas abajo.</span>'}</div>
   <div class="row" style="margin-top:8px"><button class="btn pri" data-act="labEdCode" ${ED.sel.length ? '' : 'disabled'}>⇪ Crear código</button><button class="btn" data-act="labEdPlay">▶ Jugar un código</button></div>
   <div class="sec-t">Moléculas</div><div class="row">${pool.map(c => `<button class="btn gh sm" data-act="labEdAdd" data-arg="${c.id}" ${ED.sel.length >= 10 ? 'disabled' : ''}>${DE.fHTML(c.f)} · ${esc(c.name)}</button>`).join('')}</div>`);
  const inp = document.getElementById('edT'); if (inp) inp.addEventListener('input', () => { ED.title = cleanT(inp.value); });
}
function edCode() {
  const code = 'RETO-DOC|1|' + (cleanT(ED.title) || 'Reto del profe') + '|' + ED.sel.join(','), k = K();
  k.modal(`<div class="pag">Código del reto</div><h2 class="mega">Listo</h2><p class="m sm">Compártelo con tus alumnos: en la edición Lab, Editor de retos → Jugar un código.</p><textarea readonly rows="3" style="width:100%">${esc(code)}</textarea><div class="row" style="margin-top:8px"><button class="btn pri" data-act="labEdShare">Compartir</button><button class="btn gh" data-act="labEditor">◂ Editor</button></div>`);
  ED.code = code;
}
function edPlay() {
  K().modal(`<div class="pag">Reto del profe</div><h2 class="mega">Pega el código</h2><textarea id="edIn" rows="3" style="width:100%" placeholder="RETO-DOC|1|…"></textarea><div class="row" style="margin-top:8px"><button class="btn pri" data-act="labEdGo">▶ Jugar</button><button class="btn gh" data-act="labEditor">◂ Editor</button></div>`);
}
function edGo(code) {
  const k = K(), r = parseCode(code); if (!r) return k.toast('Código inválido', 'bad');
  k.startChallenge('custom', 0, { list: r.list, title: r.title, onEnd: total => {
    const f = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'), txt = '🎓 «' + r.title + '» en Doc Element Lab: ' + r.list.length + ' moléculas en ' + f(total) + '.';
    k.sfx('win'); k.modal(`<div class="pag">🎓 ${esc(r.title)}</div><h2 class="mega">${f(total)}</h2><p>${r.list.length} moléculas. Muéstrale este tiempo a tu profe.</p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="labEdRes" data-arg="${esc(txt)}">Compartir resultado</button><button class="btn gh" data-act="toship">⌂ Nave</button></div>`);
  } });
}
/* novedades de la edición */
function about() {
  K().modal(`<div class="pag">Doc Element · Edición Lab</div><h2 class="mega">Edición Lab</h2><p class="kick">El mismo juego, con mejoras para aprender mejor</p>
   <div class="achs">${[['🎓', 'Editor de retos (nuevo)', 'El profe elige hasta 10 moléculas y comparte un código; los alumnos lo pegan y compiten por tiempo.'], ['🏅', 'Medallas de eficiencia (nuevo)', 'Además de las estrellas: 🎯 sin pistas, ↺ sin deshacer y ⚡ veloz. Llevas ' + medCount() + ' de ' + LEVELS.length * 30 + '.'], ['🧭', 'Expedición (nuevo)', 'Cinco problemas que ya resolviste, al azar, con 3 vidas: la racha multiplica los puntos.'], ['⏱', 'Contrarreloj (nuevo)', 'Cinco moléculas al azar contra tu propio récord. Ideal para competir en clase.'], ['🧭', 'Ayuda adaptativa', 'Si fallas un problema dos veces, ÉTER sube la ayuda y quita la presión del reloj solo en ese problema.'], ['🔠', 'Accesibilidad', 'Letra grande, alto contraste y modo sin animaciones en Ajustes.'], ['🧠', 'Repaso rápido', 'Ocho preguntas sobre lo que ya descubriste. Cada acierto da energía.'], ['💾', 'Copias automáticas', 'Tu partida se respalda sola cada 5 minutos (3 copias).'], ['🎓', 'Modo aula', 'Para profes: abre todos los niveles en el equipo de clase.'], ['⇄', 'Tu partida viaja', 'La primera vez trae sola tu avance de la edición original.']].map(a => `<div class="ach ok"><i>${a[0]}</i><div><b>${a[1]}</b><small>${a[2]}</small></div></div>`).join('')}</div>
   <div class="row" style="margin-top:10px"><button class="btn pri" data-act="labQuiz">🧠 Repaso rápido</button><button class="btn" data-act="labSprint">⏱ Contrarreloj</button><button class="btn" data-act="labExp">🧭 Expedición</button><button class="btn" data-act="labEditor">🎓 Editor de retos</button><button class="btn" data-act="labBak">💾 Copias</button><button class="btn gh" data-act="settings">⚙ Ajustes</button></div>`);
}
Object.assign(DE.ACTX = DE.ACTX || {}, { labQuiz: () => quiz(), labSprint: () => sprint(), labEditor: () => editor(), labEdAdd: id => { if (ED && ED.sel.length < 10 && DE.DB.comp[id]) ED.sel.push(id); editor(); }, labEdDel: j => { if (ED) ED.sel.splice(+j, 1); editor(); }, labEdCode: () => ED && ED.sel.length && edCode(), labEdShare: () => ED && ED.code && K().shareOut(ED.code, 'reto-doc-element.txt'), labEdPlay: () => edPlay(), labEdGo: () => { const t = document.getElementById('edIn'); edGo(t ? t.value : ''); }, labEdRes: t => K().shareOut(t, 'resultado-reto.txt'), labExp: () => expedition(), labExNext: () => EX && next(), labExQuit: () => { K().closeModal(); end(false); }, labAns: o => answer(o), labBak: () => backups(), labSnap: () => { snapshot(true); backups(); K().toast('Copia guardada', 'ok'); }, labRestore: j => restore(j), labAbout: () => about() });
setInterval(() => { if (K() && !K().quiet()) snapshot(false); }, 300000);
DE.lab = { boost, apply, quiz, questions, backups, snapshot, aula, about, sprint, sprintBest, expedition, onResult, medals, medCount, editor, parseCode, edGo };
})();
