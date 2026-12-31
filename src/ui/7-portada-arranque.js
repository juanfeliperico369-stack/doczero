/* ============================================================
   ESPEJO: personalizar a Doc (aspecto guardado en S.look, nombre en S.name)
   ============================================================ */
let CUST_CB = null;
const lookLocked = (k, v) => { if (S.set.sandbox) return 0; const it = DE.eco.ITEM[k + ':' + v]; if (it) return DE.eco.owned(it.id) ? 0 : 'Nivel ' + it.lv; if (DE.eco.full()) return 0; const O = DE.CH.OPT[k] || {}, a = (O.ach || {})[v]; if (a && !(S.ach || {})[a]) { const x = ACH.find(z => z[0] === a); return '🏅 ' + (x ? x[2] : a); } const r = (O.req || {})[v] || 0; return r && D.totalStars(S) < r ? '★' + r : 0; };
function custom(cb) {
  CUST_CB = cb || null; S.look = DE.CH.setLook(S.look);
  modal(`<div class="pag">Ouroboros · espejo de la cápsula</div><h2 class="mega">🪞 Tu personaje</h2>
   <div class="cust"><div class="cprev" id="cPrev"></div><div class="copts"><label class="cname"><span>Nombre</span><input id="lookName" class="inp" maxlength="14" autocomplete="off" spellcheck="false" value="${esc(S.name || 'Doc')}"></label><div id="cRows"></div></div></div>
   <div class="row sticky"><button class="btn gh" data-act="lookRand">🎲 Al azar</button><button class="btn gh" data-act="lookReset">↺ Original</button><span class="sp"></span><button class="btn pri" data-act="lookDone">${cb ? 'Listo ▸' : 'Listo'}</button></div>`, !cb);
  lookRender();
}
function lookRender() {
  const O = DE.CH.OPT, L = S.look, rk = rankN(), box = $('#cRows'); if (!box) return;
  box.innerHTML = Object.keys(O).map(k => { const q = O[k];
    const items = (q.k || q.c).map((x, i) => { const v = q.k ? x : i, lk = lookLocked(k, v), on = L[k] === v ? ' on' : '', lab = esc(q.t + ': ' + q.n[i] + (lk ? ' · se desbloquea con ' + lk : ''));
      return q.k ? `<button class="swk${on}${lk ? ' lock' : ''}" data-act="look" data-arg="${k}:${v}" aria-label="${lab}" aria-pressed="${!!on}"><span class="mini">${DE.CH.doc('feliz', rk, Object.assign({}, L, { [k]: v }))}</span><small>${esc(q.n[i])}</small>${lk ? `<i>${lk}</i>` : ''}</button>`
        : `<button class="swc${on}${lk ? ' lock' : ''}" style="--c:${x}" data-act="look" data-arg="${k}:${v}" aria-label="${lab}" title="${esc(q.n[i])}" aria-pressed="${!!on}">${lk ? '🔒' : ''}</button>`; }).join('');
    return `<div class="crow"><b>${esc(q.t)}</b><div class="opts2">${items}</div></div>`; }).join('');
  const pv = $('#cPrev'); if (pv) pv.innerHTML = `<div class="full">${DE.CH.full('feliz', rk)}</div><div class="por big">${D.CH.doc('loco', rk)}</div>`;
}
function lookSet(k, v) {
  const q = DE.CH.OPT[k]; if (!q) return; if (!q.k) v = +v;
  const lk = lookLocked(k, v); if (lk) { sfx('bad'); return toast('Se consigue con: ' + esc(lk) + (lk[0] === '★' ? ' (tienes ★' + D.totalStars(S) + ')' : lk[0] === 'N' ? ' de la historia, o con monedas en la tienda' : ''), 'bad'); }
  S.look = DE.CH.setLook(Object.assign({}, S.look, { [k]: v })); sfx('tap'); vib(8); lookRender();
}
function lookDone() {
  const inp = $('#lookName'); if (inp) S.name = inp.value.trim().slice(0, 14) || 'Doc';
  save(); const cb = CUST_CB; CUST_CB = null; closeModal(); sfx('ok');
  if (LASTL && LASTL[0] === 'doc') showLine(LASTL); hud(); if (TAB === 'nave') renderHub();
  toast('¡Así te ves, ' + esc(S.name) + '!', 'ok'); cb && cb();
}
function renderMap() {
  const box = $('#mapBody'); if (!box) return; const L = S.cur, lv = LEVELS[L - 1];
  $('#lvls').innerHTML = LEVELS.map(l => `<button class="${l.n === L ? 'on' : ''} ${D.levelDone(S, l.n) ? 'done' : ''} ${l.n > S.unl && !DE.eco.full() ? 'lock' : ''}" data-act="lvl" data-arg="${l.n}" aria-label="Nivel ${l.n}">${l.n > S.unl && !DE.eco.full() ? '·' : l.n}</button>`).join('');
  const pts = lv.P.map((p, i) => [60 + i * 96, 112 + Math.sin(i * 1.3) * 56]);
  const nodes = lv.P.map((p, i) => { const k = D.pk(L, i), st = S.prog[k] || 0, open = D.problemOpen(S, L, i), nx = open && !st; return `<button class="node ${p.boss ? 'boss' : ''} ${st ? 'done' : ''} ${open ? '' : 'lock'} ${nx ? 'next' : ''}" style="left:${pts[i][0]}px;top:${pts[i][1]}px" data-act="open" data-arg="${L},${i}" aria-label="Problema ${i + 1}"><span class="ic">${p.boss ? '✹' : icOf(p)}</span><span class="nn">${i + 1}</span><span class="st">${st ? '★'.repeat(st) : ''}</span></button>`; }).join('');
  const d = dOf(L), lvlTag = d.g === 3 ? 'Guiado' : d.g === 2 ? 'Aprendiz' : d.g === 1 ? (d.rg <= 1 ? 'Medio' : 'Difícil') : 'Experto', se = SEASON(L);
  box.innerHTML = `<div class="sect"><span class="outline">${L}</span><div><div class="pag">Temporada ${se[0]} · ${se[1]} · ${D.starsOf(S, L)}/30 ★ · dificultad: ${lvlTag}</div><h2 class="mega">${esc(lv.t)}</h2><p class="kick">${esc(lv.s)}</p></div></div>
  <div class="map"><div class="mapin"><svg viewBox="0 0 1020 230" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#34575a" stroke-width="3" stroke-dasharray="8 7"/></svg>${nodes}</div></div>
  <div class="row" style="margin-top:8px"><button class="btn" data-act="txl" data-arg="${L}">▶ Transmisión ${L}</button><span class="m sm">⚗ síntesis · ⇄ reacción · ⛓ polímero · ☢ forja · ⚱ destilación · ⚭ genética · ❀ cultivo · ✺ observatorio · ✧ pregunta · 📶 señales · ⚖ decisión · 🚀 vuelo · 🛡 defensa · ☣ batalla · ✹ jefe · ayudas: ${['solo nombre', 'lista de átomos', 'plano sin H', 'plano completo'][d.g]}</span></div>`;
  const lc = $('#lvls .on'); if (lc && lc.scrollIntoView) lc.scrollIntoView({ inline: 'center', block: 'nearest' });
  const map = $('.map', box), nx = $('.node.next', box); if (map && nx) map.scrollLeft = Math.max(0, parseFloat(nx.style.left) - map.clientWidth / 2);
}
function openProblem(L, i) {
  const p = LEVELS[L - 1].P[i]; if (!D.problemOpen(S, L, i)) return toast('Resuelve primero el problema anterior');
  const st = S.prog[D.pk(L, i)] || 0, kind = KIND(p);
  const tgt = p.k === 'b' ? `Escáner: ${esc(p.sc)}<br>Amenaza ${p.hp}` : p.k === 'f' ? `Objetivo: Z = ${p.z}${p.a ? ' · A = ' + p.a : ''} · ${esc(D.elem(p.z).name)}${p.det ? ' ' + DE.i18n.t('(basta detectarlo)') : ''}` : p.k === 'r' ? `Reacción: ${esc(REACT.rx[p.id].name)}` : p.k === 's' ? `${p.n} sustancias · ${p.n + 2} tubos` : p.k === 'g' ? { pair: 'Completar la doble hélice', rna: 'Transcribir el ADN a ARN', fix: p.tgt ? 'Editar el gen hacia el objetivo' : 'Encontrar y corregir la mutación', trad: 'Traducir los codones a proteína' }[p.mode] : p.k === 'o' ? { cel: 'Señalar las partes de: ' + esc(ORG.CELL[p.cel || 'bact'][0]), ord: 'Ordenar: ' + esc(p.rule || ''), cls: 'Clasificar: ' + esc(p.rule || ''), epi: 'Contener el brote · a salvo ' + p.save + ' o más' }[p.mode] : p.k === 'e' ? (p.mode === 'orb' ? 'Llenar los orbitales de ' + esc(D.elem(p.z).name) : 'Identificar ' + (p.mix.length > 1 ? p.mix.length + ' elementos' : 'el elemento') + ' por su espectro') : p.k === 'd' ? { quiz: 'Responde ' + (p.q || []).length + ' preguntas de ÉTER', sim: 'Repite señales de hasta ' + p.n + ' sonidos', dil: 'Una decisión. No hay respuesta correcta' }[p.mode] : p.k === 'v' ? 'Pilota y reúne ' + p.z + ' p⁺ y ' + (p.nn != null ? p.nn : p.z) + ' n' : p.k === 'n' ? 'Neutraliza ' + (p.n + (p.boss ? 1 : 0)) + ' invasores dentro de la nave' : `Objetivo: ${dOf(L).g ? nameOf(p.id).html : esc(nameOf(p.id).name)}`;
  modal(`<div class="res"><div class="por big">${D.CH.eter(p.k === 'b' ? 'enojado' : 'neutral')}</div><div><div class="pag">Nivel ${L} · Problema ${i + 1} / 10${dOf(L).fail ? '' : ' · sin prisa'}</div><div class="boxed spaced">${spaced(kind)}</div><h2 class="mega">${esc(p.t)}</h2><p>${esc(p.d)}</p><div class="film">${tgt}<br>Tiempo: ${p.T} s</div>${st ? `<div class="stars" style="font-size:22px">${'★'.repeat(st)}</div>` : ''}<div class="row" style="margin-top:10px"><button class="btn pri" data-act="go" data-arg="${L},${i}">${p.k === 'b' ? 'Preparar mazo' : 'Iniciar'} ▸</button><button class="btn gh" data-act="close">Cerrar</button></div></div></div>`);
}
function renderTx() {
  $('#txBody').innerHTML = `<div class="sect"><span class="outline">${S.unl}</span><div><div class="pag">Guiones de video narrados por Doc · 1 por nivel</div><h2 class="mega">Transmisiones</h2></div></div><div class="txg">` + LEVELS.map(l => `<button class="tx-card ${l.n > S.unl && !DE.eco.full() ? 'lock' : ''}" data-act="txl" data-arg="${l.n}"><span class="outline">${String(l.n).padStart(2, '0')}</span><span><span class="mega" style="font-size:24px">${esc(l.t)}</span><br><span class="m sm">${l.n > S.unl && !DE.eco.full() ? 'Señal cifrada' : esc(l.s)}</span></span></button>`).join('') + '</div>';
}
function txLevel(L) {
  const l = LEVELS[L - 1]; if (L > S.unl && !DE.eco.full()) return toast('Señal cifrada: llega al nivel ' + L);
  modal(`<div class="pag">Transmisión ${String(L).padStart(2, '0')} · Guion de video · Narra: Doc</div><h2 class="mega">${esc(l.t)}</h2><p class="kick">${esc(l.s)}</p><div class="tx3"><div><div class="sec-t">Teoría</div><div class="film">${esc(l.tx.teo)}</div></div><div><div class="sec-t">Dato curioso</div><div class="film">${esc(l.tx.dato)}</div></div><div><div class="sec-t">Ficción · bitácora de Doc</div><div class="film">${esc(l.tx.fic)}</div></div></div><div class="row" style="margin-top:10px"><button class="btn pri" data-act="channel">▶ Ver el video</button><button class="btn gh" data-act="close">Cerrar</button></div>`);
}

/* ============================================================
   PORTADA · HISTORIA · MENÚ
   ============================================================ */
function cover() { // la portada es la nave de verdad: detrás se ve el mundo del juego, alejado
  const c = document.createElement('div'); c.className = 'cover home'; c.id = 'cover'; const has = S.intro || Object.keys(S.prog).length, web = DE.eco.CANAL === 'web'; setTab('nave');
  c.innerHTML = `<div class="hm-d">${DE.CH.full("feliz", 3, S.look)}</div><div class="hm-t"><span class="hm-s">${esc(CFG.STUDIO)} presenta</span><h1 translate="no"><span>Doc</span> Element</h1><p>Despiertas solo, a años luz de casa.<br>La nave te enseña a crearlo todo.</p>
  <div class="hm-b">${has ? '<button class="btn pri big" data-act="cont">Continuar ▸</button>' : '<button class="btn pri big" data-act="newgame">Despertar ▸</button>'}${has ? '<button class="btn gh" data-act="newgame">Nueva partida</button>' : ''}${web ? '<button class="btn gh" data-act="links">⇩ Descargas y tiendas</button>' : ''}</div></div>
  <div class="hm-f"><span><b class="a13">13+</b> 100 niveles · 118 elementos reales y 8 imaginarios</span><span>${esc(CFG.STUDIO)} · ${esc(CFG.PUBLISHER)} · v${CFG.VERSION}</span></div>`;
  document.body.appendChild(c); document.body.classList.add('oncover');
}
let SLIDES = null, SI = 0, AFTER = null;
function slides(list, after) { SLIDES = list; SI = 0; AFTER = after; const o = $('#story'); if (o) o.remove(); const el = document.createElement('div'); el.className = 'cover tale'; el.id = 'story'; document.body.appendChild(el); slide(); }
function slide() { // [quien, ánimo, título, texto] · decisión: ['dec', clave, título, pregunta, [[eje, opción, respuesta], …]]
  const el = $('#story'); if (!el) return; const q = SLIDES[SI], dec = q[0] === 'dec', cr = /^c\d$/.test(q[0]) && CREW[+q[0][1]], last = SI === SLIDES.length - 1;
  const art = dec ? `<div class="full">${D.CH.full('neutral', rankN())}</div>` : cr ? `<div class="full">${D.CH.full(q[1], 0, cr.look)}</div>` : q[0] === 'doc' ? `<div class="full">${D.CH.full(q[1], rankN())}</div>` : `<div class="por huge">${DE.VOCES[q[0]] ? DE.VOCES[q[0]].svg(q[1]) : D.CH.eter(q[1])}</div>`;
  el.innerHTML = `<canvas class="pgc" aria-hidden="true"></canvas><div class="tl-b">${SLIDES.map((_, i) => `<i class="${i <= SI ? 'on' : ''}"></i>`).join('')}</div><div class="sgrid">${art}<div class="stext"><div class="pag">${dec ? 'Tú decides' : cr ? esc(cr.n) : q[0] === 'doc' ? esc(S.name || 'Doc') : DE.VOCES[q[0]] ? esc(DE.VOCES[q[0]].n) : 'ÉTER · la nave'}</div><h2 class="mega">${esc(tx(q[2]))}</h2><p class="tl-p">${esc(tx(q[3]))}</p>${dec ? `<div class="qzo" id="decO">${q[4].map((o, i) => `<button class="btn" data-act="sdec" data-arg="${i}">${esc(o[1])}</button>`).join('')}</div>` : `<div class="row"><button class="btn pri" data-act="snext">${last ? 'Continuar ▸' : 'Siguiente ▸'}</button><button class="btn gh" data-act="sskip">Saltar</button></div>`}</div></div>`;
  const pg = DE.tinta.page(el.firstChild, SI, q[0]); el.className = 'cover tale pg' + pg + (q[0] === 'eter' ? ' ett' : '');
  VOZ.say(tx(q[3]), q[0]);
}
function decide(i) { const q = SLIDES && SLIDES[SI]; if (!q || q[0] !== 'dec') return; const o = q[4][+i]; if (!o) return; const nw = !S.dec[q[1]]; S.dec[q[1]] = o[0]; if (nw) { S.en = D.clamp(S.en + 25, 0, MAXE); S.co += 5; } save(); sfx('bond'); const b = $('#decO'); if (b) b.outerHTML = `<p class="tl-p gold">${esc(o[2])}</p><div class="row"><button class="btn pri" data-act="snext">Continuar ▸</button></div>`; }
/* saltar nunca se salta una decisión */
function skipSlides() { const n = SLIDES ? SLIDES.findIndex((q, i) => i > SI && q[0] === 'dec') : -1; if (n > 0) { SI = n; slide(); } else endSlides(); }
function endSlides() { const el = $('#story'); if (el) el.remove(); SLIDES = null; const f = AFTER; AFTER = null; f && f(); }
function levelTalk(L) { if (S.seen['t' + L]) return; S.seen['t' + L] = 1; save(); const t = LEVELS[L - 1].talk; if (t) talk(t); }
const firstSteps = () => { levelTalk(1); setTab('nave'); DE.nave.coach(); };
function enterGame() {
  const c = $('#cover'); if (c) c.remove(); document.body.classList.remove('oncover'); if (S.intro) TAB = 'nave'; if (!S.intro) DE.world.tele('cryo'); hud(); renderTray(); setTab(TAB); requestAnimationFrame(resize);
  if (!S.intro) { S.intro = 1; save(); slides(STORY.intro, () => custom(() => { const go = () => firstSteps(); if (DE.school && !S.seen.school) DE.school.start(go); else go(); })); }
  else { levelTalk(S.cur); if (!TQ.length) say('win'); }
}
function menu() { modal(`<div class="pag">Ouroboros</div><h2 class="mega">Menú</h2><div class="mgrid">${[['mapa', '🗺', 'Mapa de la nave'], ['misiones', '☣', 'Niveles'], ['tabla', '▦', 'Tabla periódica'], ['recetas', '⚒', 'Recetario'], ['jardin', '❦', 'El Jardín'], ['caida', '⊕', 'La Caída'], ['bucle', '∞', 'El Bucle'], ['shop', '🎁', 'Tienda y ropero'], ['logros', '🏅', 'Logros'], ['custom', '🪞', 'Tu personaje'], ['espejo', '☾', 'El Espejo'], ['orbita', '🛰', 'La Órbita'], ['guide', '📖', 'Guía'], ['school', '⚗', 'Química desde cero'], ['labQuiz', '🧠', 'Repaso rápido'], ['daily', '🔥', 'Reto diario'], ['duel', '⚔', 'Duelo cercano'], ['labAbout', '🎓', 'Para docentes'], ['settings', '⚙', 'Ajustes'], ['links', '☕', DE.eco.CANAL === 'web' ? 'Apoyar y descargar' : 'Apoyar'], ['credits', '✦', 'Créditos'], ['tocover', '⌂', 'Portada']].map(([a, i, t]) => `<button data-act="${a}"><i>${i}</i><span>${t}</span></button>`).join('')}</div><p class="m sm">${esc(D.rankOf(S))} · ${D.totalStars(S)} ★ · síntesis ${S.st.synth} · fusiones ${S.st.fuse} · victorias ${S.st.win}</p>`); }
function guide() { modal(`<div class="pag">Manual de ÉTER</div><h2 class="mega">Guía</h2><div class="gcols">` + GUIDE.map(([t, x]) => `<div><div class="sec-t">${esc(t)}</div><p>${esc(x)}</p></div>`).join('') + '</div>'); }
function credits() {
  modal(`<div class="pag">Doc Element · v${CFG.VERSION} · 10 temporadas: ${SNAME.map(x => DE.i18n.t(x)).join(', ')}</div><h2 class="mega">Créditos</h2><div class="boxed" style="text-align:center"><div class="mega" style="font-size:42px">${esc(CFG.STUDIO)}</div><div class="spaced" style="font-size:12px;margin:6px 0">por</div><div class="mega" style="font-size:34px;color:var(--grn)">${esc(CFG.PUBLISHER)}</div></div>
  <div class="gcols"><div><div class="sec-t">Idea, historia y dirección</div><p>${esc(CFG.STUDIO)} · ${esc(CFG.PUBLISHER)}</p><div class="sec-t">Personajes</div><p>Doc, el científico despierto · ÉTER, la inteligencia de la Ouroboros · la tripulación: Vega, Ibarra, Nakamura, Adeyemi, Ríos, Quispe y Duarte.</p></div><div><div class="sec-t">Ciencia</div><p>Datos públicos de química y física nuclear (IUPAC, energías de enlace nuclear de referencia, fórmula semiempírica de Weizsäcker). Los híbridos, los elementos 119 a 126, las especies y la historia son ficción.</p></div><div><div class="sec-t">Tipografías y librerías</div><p>Yanone Kaffeesatz (Yanone, SIL OFL 1.1) · Alegreya Sans (Juan Pablo del Peral, SIL OFL 1.1) · qrcode-generator (Kazuhiko Arase, MIT) · jsQR (Cosmo Wolfe, Apache-2.0).</p><div class="sec-t">Apoyo</div><p>Todo se consigue jugando. Comprarlo o donar solo ayuda al equipo.</p></div></div><div class="row"><button class="btn pri" data-act="donate">☕ Apoyar</button><button class="btn gh" data-act="close">Cerrar</button></div>`);
}
const settings = t => DE.set.sheet(t);
function importSave(f) { if (!f) return; const rd = new FileReader(); rd.onload = () => { try { const o = D.sanitize(JSON.parse(rd.result)); if (!o.intro && !Object.keys(o.prog).length) throw 0; S = DE.eco.migrate(o); S.seen = S.seen || {}; S.look = DE.CH.setLook(S.look); if (DE.kids) DE.kids.apply(!!S.set.kids); save(true); closeModal(); hud(); renderTray(); setTab(TAB); DE.eco.apply(); DE.set.apply(); toast('Partida importada', 'ok'); } catch (x) { toast('Archivo inválido', 'bad'); } }; rd.readAsText(f); }
function download(text, fname, mime) { try { const b = new Blob([text], { type: mime || 'text/plain' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fname; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); toast('Archivo: ' + esc(fname), 'ok'); return true; } catch (e) { toast('No se pudo guardar el archivo', 'bad'); return false; } }
function exportSave() { download(JSON.stringify(S), 'doc-element-partida-' + dateKey() + '.json', 'application/json'); }
async function shareOut(text, fname) { // Compartir del sistema (Bluetooth, Quick Share, AirDrop, WhatsApp…) → portapapeles → archivo
  const C = window.Capacitor;
  try { if (C && C.Plugins && C.Plugins.Share) { await C.Plugins.Share.share({ title: 'Doc Element', text, dialogTitle: 'Enviar por Bluetooth, Quick Share o WhatsApp' }); return 'share'; } } catch (e) { }
  try { if (navigator.share) { if (fname && navigator.canShare) { const f = new File([text], fname, { type: 'text/plain' }); if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Doc Element', text }); return 'share'; } } await navigator.share({ title: 'Doc Element', text }); return 'share'; } } catch (e) { if (e && e.name === 'AbortError') return 'abort'; }
  try { await navigator.clipboard.writeText(text); toast('Copiado: pégalo donde quieras', 'ok'); return 'copy'; } catch (e) { }
  if (fname) download(text, fname); return 'file';
}
function reportCSV() {
  const rows = [['nivel', 'problema', 'titulo', 'tipo', 'intentos', 'victorias', 'fallos', 'pistas', 'segundos_promedio', 'estrellas']];
  LEVELS.forEach(L => L.P.forEach((p, i) => { const k = D.pk(L.n, i), t = S.pt[k] || {}; rows.push([L.n, i + 1, p.t, p.boss ? 'jefe' : p.k, t.a || 0, t.w || 0, t.f || 0, t.h || 0, t.w ? Math.round((t.s || 0) / t.w) : '', S.prog[k] || 0]); }));
  return rows.map(r => r.map(x => /[",;\n]/.test(String(x)) ? '"' + String(x).replace(/"/g, '""') + '"' : x).join(',')).join('\n');
}
function cardsHTML() {
  const cards = D.allCards(S), K = { el: 'Elemento', mol: 'Molécula', poly: 'Polímero', hyb: 'Híbrido' };
  const desc = c => c.kind === 'el' ? 'Elemento puro de la tabla periódica.' : ((DB.comp[c.id] || DB.poly[c.id] || S.hyb[c.id] || {}).desc || '');
  const one = c => `<div class="c ${c.kind}"><div class="k">${K[c.kind]} · ×${c.pow.toFixed(1)}</div><div class="f">${fHTML(c.f)}</div><div class="n">${esc(c.name)}</div><div class="s">${Object.keys(c.tags).map(t => `<span>${TAGS[t][1]} ${TAGS[t][0]} ${'●'.repeat(c.tags[t])}${'○'.repeat(3 - c.tags[t])}</span>`).join('')}</div><div class="d">${esc(desc(c))}</div><div class="p">DOC ELEMENT · ${esc(CFG.STUDIO)}</div></div>`;
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Cartas · Doc Element</title><style>@page{size:A4;margin:8mm}*{box-sizing:border-box}body{margin:0;background:#fff;font-family:Arial,Helvetica,sans-serif}.g{display:grid;grid-template-columns:repeat(3,63mm);gap:3mm;justify-content:center}.c{width:63mm;height:88mm;border:2.4mm solid #7a62b0;background:#12191c;color:#f6ecd6;padding:3mm;display:flex;flex-direction:column;gap:1.4mm;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}.c.poly{border-color:#8ccf8a}.c.hyb{border-color:#ef5f54;border-style:dashed}.c.el{border-color:#6cc0c4}.k{font-size:7pt;letter-spacing:.2em;text-transform:uppercase;color:#f0b435}.f{font:700 24pt 'Arial Narrow',Impact,sans-serif;color:#6cc0c4}.n{font-size:10pt;font-weight:700}.s{display:flex;flex-direction:column;gap:.6mm;font-size:7.5pt}.d{font-size:7pt;color:#b9cfc4;flex:1;overflow:hidden}.p{font-size:6pt;letter-spacing:.3em;color:#7f9c98;text-align:center}sub{font-size:.6em}</style></head><body><div class="g">${cards.map(one).join('')}</div><script>setTimeout(function(){print()},500)<\/script></body></html>`;
}
function printCards() { const html = cardsHTML(); let w = null; try { w = window.open('', '_blank'); } catch (e) { } if (w && w.document) { w.document.write(html); w.document.close(); } else download(html, 'cartas-doc-element.html', 'text/html'); }
function diag() {
  modal('<div class="pag">Diagnóstico</div><h2 class="mega">Bot de pruebas</h2><p id="dg">Validando datos y jugando partidas simuladas…</p>');
  setTimeout(() => { const t0 = performance.now(), a = DE.test.selfTest(), b = DE.test.monkey(15, 7); const el = $('#dg'); if (!el) return; el.innerHTML = `<div class="film">Validación: ${a.errors.length ? '<span class="bad">' + a.errors.length + ' errores</span>' : '<span class="ok">0 errores</span>'} · ${a.warnings.length} avisos<br>${a.stats}<br>Partidas simuladas: ${b.games} · acciones ${b.actions} · <span class="${b.errors.length ? 'bad' : 'ok'}">${b.errors.length} errores</span><br>Tiempo: ${Math.round(performance.now() - t0)} ms</div>` + [...a.errors, ...b.errors].slice(0, 12).map(x => '<p class="bad">' + esc(x) + '</p>').join(''); }, 30);
}
function fullscreen() { const d = document.documentElement; try { const f = d.requestFullscreen || d.webkitRequestFullscreen; const p = f && f.call(d); if (p && p.then) p.then(() => { try { screen.orientation.lock('landscape').catch(() => { }); } catch (e) { } }).catch(() => { }); } catch (e) { } document.body.classList.add('vok'); }

/* ============================================================
   ACCIONES
   ============================================================ */
const two = s => s.split(',').map(Number);
const ACT = {
  close: () => closeModal(), noop() { }, tab: t => { closeModal(); setTab(t); }, mode: m => setMode(m),
  nave: () => { if (BT) return toast('Termina la batalla o huye primero', 'bad'); closeModal(); setTab('nave'); }, room: id => openRoom(id), roomin: id => { closeModal(); const f = ENTER[id]; if (f) f(); }, travel: a => { const [L, i] = two(a); travel(L, i); }, jardin: () => { if (BT) return toast('Termina la batalla o huye primero', 'bad'); DE.dlc.home('v'); }, caida: () => { if (BT) return toast('Termina la batalla o huye primero', 'bad'); DE.dlc.home('g'); }, bucle: () => { if (BT) return toast('Termina la batalla o huye primero', 'bad'); DE.dlc.home('h'); }, misiones: () => { closeModal(); if (!BT) setTab('bt'); }, sdec: i => decide(i),
  resume: () => { closeModal(); if (!MIS) return setTab('nave'); setTab('lab'); setMode(MIS.ch ? 'mol' : { r: 'react', f: 'forge' }[MIS.p.k] || 'mol'); },
  look: a => { const i = a.indexOf(':'); lookSet(a.slice(0, i), a.slice(i + 1)); }, lookRand: () => { const O = DE.CH.OPT, o = {}; Object.keys(O).forEach(k => { const q = O[k], vs = (q.k || q.c).map((x, i) => q.k ? x : i).filter(v => !lookLocked(k, v)); o[k] = vs[Math.floor(Math.random() * vs.length)]; }); S.look = DE.CH.setLook(o); sfx('tap'); lookRender(); },
  lookReset: () => { S.look = DE.CH.setLook({}); sfx('tap'); lookRender(); }, lookDone: () => lookDone(), custom: () => custom(),
  logros: () => achSheet(), speak: () => { if (LASTL) VOZ.say(LASTL[2], LASTL[0], true); },
  crew: i => DE.ACTX.crewTalk(i),
  hubgo: () => { if (MIS) return ACT.resume(); const nx = nextOpen(); if (nx) startProblem(nx[0], nx[1]); else openRoom('lab'); }, story: k => { closeModal(); slides(STORY[k] || STORY.intro, () => { if (/e$|ending/.test(k)) credits(); }); }, cryo: () => cryoSheet(), antena: () => antenaSheet(),
  spawn: s => spawn(s), mono: id => spawnMono(id), synth: () => synth(), autoH: () => autoH(), undo: () => undo(), del: () => delSel(), clear: () => { clearLab(); toast('Laboratorio limpio'); },
  zin: () => zoom(1.2), zout: () => zoom(1 / 1.2), fit: () => fit(Lab.ghost && !Lab.atoms.length ? Lab.ghost.atoms : null),
  nuc: k => addNuc(k), unslot: i => { Forge.slots[+i] = null; renderForge(); }, flux: d => { Forge.flux = D.clamp(Forge.flux + (+d), 0, 40); renderForge(); }, fuse: () => fuse(), fclear: () => { Forge.slots = [null, null, null]; Forge.flux = 0; renderForge(); },
  rxadd: id => rxAdd(id), rxdel: i => { React_.L.splice(+i, 1); React_.route = 0; syncRx(true); renderReact(); }, rxc: a => { const [s, i, d] = a.split(','); rxCoef(s, +i, +d); }, react: () => react(), rxclear: () => { React_.L = []; React_.R = []; renderReact(); }, rxroute: () => { React_.route++; syncRx(true); renderReact(); }, rxhint: () => useHint(), hint: () => useHint(),
  stube: k => sortTap(+k), sundo: () => { if (SO && SO.hist.length) { if (MIS) MIS.u = (MIS.u || 0) + 1; SO.st = SO.hist.pop(); SO.moves++; SO.sel = null; renderSort(); } }, sreset: () => { if (SO) { SO.st = SO.init.map(t => t.slice()); SO.hist = []; SO.sel = null; renderSort(); } }, squit: () => { if (SO) { const s = SO; SO = null; $('#sortOv').hidden = true; lose(s.L, s.i, 'Abandonaste la destilación.', 'Primero libera un tubo vacío; luego agrupa colores de a uno.'); } },
  lvl: L => { L = +L; if (L > S.unl && !DE.eco.full()) return toast('Completa el nivel ' + (L - 1)); closeModal(); S.cur = L; if (L > S.unl) kit(L, 0); giftLevel(L); save(); hud(); setTab('bt'); levelTalk(L); },
  open: a => { const [L, i] = two(a); closeModal(); openProblem(L, i); }, go: a => { const [L, i] = two(a); startProblem(L, i); },
  pick: (id, el) => pick(id, el), fight: a => { const [L, i] = two(a); startBattle(L, i); }, throw: k => throwCard(+k), flee: () => flee(),
  abandon: () => { if (MIS) failMission('Abandonaste la misión.'); }, tomap: () => { closeModal(); setTab('bt'); }, toship: () => { closeModal(); setTab('nave'); },
  det: id => detail(id), filt: f => { FF = f; renderFr(); }, txl: L => txLevel(+L), talk: () => nextLine(),
  menu: () => menu(), orbita: () => { closeModal(); DE.orbita.open(); }, controles: () => DE.mando.hoja(), guide: () => guide(), credits: () => credits(), diag: () => diag(), fs: () => fullscreen(), vok: () => document.body.classList.add('vok'),
  set: k => { if (k === 'aula' && !S.set.aula && !DE.lab.aula(true)) return; S.set[k] = S.set[k] ? 0 : 1; save(); settings(); if (k === 'ntf' && S.set.ntf) DE.orbita.permiso().then(ok => { if (!ok) settings(); }); if (k === 'aula') { hud(); renderTray(); } if (k === 'voz' && S.set.voz) VOZ.say('Voz activada. Leeré lo que digan ÉTER y la tripulación.', 'eter'); if (k === 'sandbox') renderTray(); if (k === 'kids' && DE.kids) { DE.kids.apply(!!S.set.kids); hud(); }; DE.set.apply(); },
  daily: () => { if (!D.levelDone(S, 1)) return toast('Completa el nivel 1 primero'); closeModal(); const d = new Date(); startChallenge('daily', d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()); },
  chskip: () => chalSkip(), chquit: () => chalEnd(true), cards: () => printCards(), report: () => download(reportCSV(), 'informe-doc-element-' + dateKey() + '.csv', 'text/csv'), dshare: t => shareOut(t),
  export: () => exportSave(), reset: () => { if (confirm(DE.i18n.t('¿Borrar toda tu partida? No se puede deshacer.'))) { S = D.newState(); save(true); location.reload(); } },
  donate: () => DE.eco.links(), channel: () => { if (CFG.CHANNEL_URL) DE.ACTX.out(CFG.CHANNEL_URL); else toast('Los videos llegan pronto a la página oficial'); },
  tocover: () => { closeModal(); cover(); }, cont: () => enterGame(), 
  newgame: () => { if ((S.intro || Object.keys(S.prog).length) && !confirm(DE.i18n.t('¿Empezar de cero? Se borrará tu partida actual.'))) return; { const keep = [S.own, S.eq, S.full, S.set]; S = D.newState(); S.seen = {}; S.v4 = 1; [S.own, S.eq, S.full, S.set] = keep; } save(true); clearLab(true); Forge.log = []; DE.eco.apply(); enterGame(); },
  snext: () => { if (SI < SLIDES.length - 1) { SI++; slide(); } else endSlides(); }, sskip: () => skipSlides(),
  ending: n => { closeModal(); n = +n || 1; S.end = Math.max(S.end || 0, n); save(); hud(); slides(n === 1 ? STORY.ending : STORY['s' + n + 'e'], () => { setTab('nave'); if (n >= 10) return credits(); const nx = nextOpen(); modal(`<div class="pag">Fin de la temporada ${n}</div><h2 class="mega">${esc(SNAME[n])}</h2><p>${CREW[n - 1] ? 'Alguien más despertó: <b class="w">' + esc(CREW[n - 1].n) + '</b> te espera a bordo.' : ''} La historia sigue en la temporada ${n + 1}.</p><div class="row">${nx ? `<button class="btn pri" data-act="travel" data-arg="${nx}">Seguir ▸</button>` : ''}<button class="btn gh" data-act="close">Pasear por la nave</button></div>`); }); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) { if (e.target.id === 'ov' && modalClose) closeModal(); return; } const f = ACT[b.dataset.act] || (DE.ACTX && DE.ACTX[b.dataset.act]); if (f) f(b.dataset.arg, b, e); });
document.addEventListener('input', e => { if (e.target.id === 'lookName') { S.name = e.target.value.trim().slice(0, 14) || 'Doc'; save(); } });
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') { if (!$('#ov').hidden && modalClose) closeModal(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('role') === 'button' && e.target.dataset.act) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
  if (BT && /^[1-4]$/.test(e.key)) { throwCard(+e.key - 1); return; }
  if (TAB !== 'lab' || Lab.mode !== 'mol' || !$('#ov').hidden) return;
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); delSel(); }
  else if (e.key === 'Enter') synth();
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
  else { const s = labEls().find(x => x.toLowerCase() === e.key.toLowerCase()); if (s && !e.ctrlKey && !e.metaKey) spawn(s); }
});

/* ---------- bucle ---------- */
let last = 0, regen = 0;
function tick(dt) {
  if (DE.school && DE.school.blocking()) return;
  if (MIS && MIS.ch) { CH.el += dt; updTimer(); }
  else if (MIS && TAB === 'lab') { MIS.t -= dt; if (MIS.t <= 0 && !MIS.late) { if (dOf(MIS.L).fail) failMission('Se acabó el tiempo.'); else { MIS.late = true; MIS.t = 0; toast('Sin prisa: sigue a tu ritmo (1 ★)'); } } updTimer(); }
  if (SO) { SO.t -= dt; const e = $('#soT'); if (e) e.textContent = Math.max(0, Math.ceil(SO.t)); if (SO.t <= 0 && !SO.late) { if (dOf(SO.L).fail) { const s = SO; SO = null; $('#sortOv').hidden = true; lose(s.L, s.i, 'Se acabó el tiempo.', 'Deja siempre un tubo vacío para maniobrar.'); } else SO.late = true; } }
  if (BT) { BAT.step(BT.b, dt); battleUI(); }
  if (DE.genes) DE.genes.tick(dt);
  if (DE.org) DE.org.tick(dt);
  if (DE.obs) DE.obs.tick(dt);
  DE.retos.tick(dt); DE.vida.tick(dt); DE.grav.tick(dt); DE.bucle.tick(dt); DE.patio.tick(dt);
  regen += dt; if (regen >= 2) { regen = 0; if (S.en < 100) { S.en++; hud(); } }
}
let anaT = 0, sceT = 0; let tinT = 0;
let wdt = 0;
function frame(t) {
  if (S.set.f30 && t - last < 30) return requestAnimationFrame(frame);
  DE.set.meter((t - (last || t)) / 1000); const dt = Math.min(.1, (t - (last || t)) / 1000); last = t;
  if (!TEST) tick(dt);
  if (DE.school) DE.school.frame(t);
  if (TAB === 'nave' && !document.getElementById('story')) { wdt += dt; if (wdt > .03 || !(DE.set.slow || !$('#ov').hidden || document.getElementById('cover'))) { DE.world.frame(Math.min(.1, wdt)); wdt = 0; } } DE.retos.frame(); // detrás de una ventana o de la portada bastan 30 cuadros; detrás del cómic, ninguno
  if (DE.audio.on && (sceT -= dt) < 0) { sceT = .25; DE.audio.go(scene()); DE.audio.dim(!$('#ov').hidden && !DE.audio.solo_()); DE.audio.heat(BT ? 1 - Math.min(BT.b.hp / BT.b.max, BT.b.integ / 100) : 0); }
  if ((tinT -= dt) < 0) { tinT = .5; DE.tinta.apply(); }
  luzMesa(t / 1000, dt);
  if (TAB === 'lab' && Lab.mode === 'mol' && (Lab.dirty || Lab.ghost || Lab.sel != null || t / 1000 < Lab.animT || BT)) { const d = Lab.dirty; Lab.dirty = false; draw(); if (d || (anaT += dt) > .5) { anaT = 0; analysis(); if (MIS && MIS.p.k === 'm' && d) renderSide(); } }
  requestAnimationFrame(frame);
}

/* ---------- arranque ---------- */
function boot() {
  load(); giftLevel(1); if (DE.kids) DE.kids.apply(!!S.set.kids); setTimeout(() => DE.set.apply(), 0);
  document.body.innerHTML = `<div id="app">
  <header id="hud"><button class="back" data-act="nave" aria-label="Volver a la nave">◂ Nave</button><div class="brand">Doc<b>Element</b></div><div id="hRoom"></div><span class="chip" id="hLv"></span><span class="chip en" id="hEn"></span><span class="chip" id="hSc"></span><button class="chip rk" id="hRk" data-act="logros" aria-label="Logros"></button><span class="sp"></span><button class="hb2" data-act="fs" aria-label="Pantalla completa">⛶</button><button class="hb2" data-act="menu" aria-label="Menú">☰</button></header>
  <main id="stage">
   <div class="tab" id="t-nave">${DE.nave.html()}</div>
   <div class="tab" id="t-lab">
    <div class="pane" id="molPane"><div id="bstrip" hidden></div><div id="cvWrap"><canvas id="cv" role="img" aria-label="Laboratorio"></canvas><div id="coach"></div><div class="cvb panel"><button data-act="zin" aria-label="Acercar"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6.5 6.5M10 7v6M7 10h6"/></svg><span>Acercar</span></button><button data-act="zout" aria-label="Alejar"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6.5 6.5M7 10h6"/></svg><span>Alejar</span></button><button data-act="fit" aria-label="Centrar"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/></svg><span>Centrar</span></button></div><div class="tools-v panel"><button data-act="undo" aria-label="Deshacer"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M8 8H3V3"/><path d="M3.6 8A9 9 0 1 1 5 17"/></svg><span>Deshacer</span></button><button data-act="del" aria-label="Quitar"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M6 2l5 15h2l5-15"/><path d="M9.5 12h5"/><circle cx="12" cy="20.5" r="2"/></svg><span>Quitar</span></button><button data-act="clear" aria-label="Vaciar"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M3 9h18l-2.2 9.5a2 2 0 0 1-2 1.5H7.2a2 2 0 0 1-2-1.5z"/><path d="M12 20v2M8 5.5l4-3 4 3"/></svg><span>Vaciar</span></button><button data-act="autoH" id="bAH" aria-label="+H"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M9 3h6M12 3v2"/><rect x="6.5" y="5" width="11" height="17" rx="3"/><path d="M10 10v7M14 10v7M10 13.5h4"/></svg><span>+H</span></button></div><button class="syn" id="bSyn" data-act="synth" aria-label="Crear la molécula"><span class="sico"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M9 2.5h6M10 2.5v6.5L4.6 18.4A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.7-3.1L14 9V2.5"/><path d="M6.5 15.5h11"/></svg></span><span class="t">Crear</span></button></div><div id="tray"></div></div>
    <div class="pane" id="reactPane" hidden></div><div class="pane" id="forgePane" hidden></div></div>
   <div class="tab" id="t-fr"><div class="filt">${[['all', 'Todos'], ['el', 'Elementos'], ['mol', 'Compuestos'], ['med', 'Bio y fármacos'], ['poly', 'Polímeros'], ['hyb', 'Híbridos'], ['diario', '📖 Diario'], ['rec', '⚒ Recetario'], ['tab', '▦ Tabla']].map(([k, t]) => `<button data-act="filt" data-arg="${k}">${t}</button>`).join('')}<button data-act="espejo">☾ El Espejo</button></div><div class="scroll" id="frBody"></div></div>
   <div class="tab" id="t-bt"><div class="lvls" id="lvls"></div><div class="scroll" id="mapBody"></div></div>
   <div class="tab" id="t-tx"><div class="scroll" id="txBody"></div></div>
  </main>
  <aside id="side"><div id="comms" data-act="talk"><button id="cVoz" data-act="speak" aria-label="Escuchar en voz alta">🔊</button><div class="por" id="cPor"></div><div class="cb"><b id="cWho"></b><p id="cTxt"></p></div><button id="cNext" hidden>▸</button></div><div id="mis"></div><div id="ana"></div></aside></div>
  <div class="ov" id="ov" hidden></div><div id="sortOv" class="fullov" hidden></div><div id="geneOv" class="fullov" hidden></div><div id="orgOv" class="fullov" hidden></div><div id="obsOv" class="fullov" hidden></div><div id="retoOv" class="fullov" hidden></div><div id="toast" aria-live="polite"></div>
  <div id="rotate"><div class="phone"></div><h2 class="mega">Gira tu dispositivo</h2><p>Doc Element se juega en horizontal.</p><div class="row"><button class="btn pri" data-act="fs">⛶ Pantalla completa</button><button class="btn gh" data-act="vok">Seguir en vertical</button></div></div>`;
  bindCanvas(); window.addEventListener('resize', resize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  DE.nave.mount(); DE.eco.apply(); hud(); setTab('nave'); renderTray(); showLine(['eter', 'neutral', 'Muévete arrastrando el dedo o con las flechas. La flecha amarilla te lleva a tu misión.']); cover(); requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { save(true); DE.audio.sleep(); } else DE.audio.start(); });
  document.addEventListener('pointerdown', () => DE.audio.start()); document.addEventListener('keydown', () => DE.audio.start());
  if (window.Capacitor) document.body.classList.add('native', 'vok');
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.Capacitor && !TEST) { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('./sw.js').catch(() => { }); if (DE.leng.f) caches.open('doc-element-v' + CFG.VERSION).then(async c => { if (!await c.match(DE.leng.f)) await c.add(DE.leng.f); }).catch(() => { }); /* tu idioma, guardado para abrir sin internet */ navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || document.querySelector('.upd')) return; const u = document.createElement('button'); u.className = 'upd'; u.textContent = '✦ Nueva versión de Doc Element lista · toca para actualizar'; u.onclick = () => { save(true); location.reload(); }; document.body.appendChild(u); }); }
}
function freeGhost(id) { if (MIS || BT) return; clearLab(true); const bp = bpOf(id, true); Lab.view = { x: 0, y: 0, z: 1 }; Lab.ghost = { free: id, atoms: bp.atoms.map(a => ({ ...a, f: null })), bonds: bp.bonds, withH: true }; const g = Lab.ghost; redraw(); requestAnimationFrame(() => { resize(); if (Lab.ghost === g) fit(g.atoms); }); }
const layOf = id => { const b = bpOf(id, true); return { a: b.atoms.map(a => [a.el, a.x, a.y]), b: b.bonds.map(x => [x.a, x.b, x.o]) }; };
DE.k = { importSave, resize: () => { resize(); DE.world.size(); }, freeGhost, layOf, renderForge, line: showLine, nextInfo, roomLocks, roomOfP, KIND, icOf, SEASON, SNAME, axis, crewAwake, CREW, rankN, travel, openRoom, bpOf, drawMini, colOf, known: id => id[0] === '@' ? S.el[id.slice(1)] === 1 : !!S.fr[id], setTravel: v => { TRAVEL = v; }, talking: () => TQ.length > 0, setFilt: f => { FF = f; }, voz: (t, w) => VOZ.say(t, w), win, lose, dOf, S: () => S, save, toast, modal, closeModal, sfx, vib, say, talk, renderSide, startChallenge, shareOut, download, hud, Lab, Forge, React: React_, fxBurst, setTab, setMode, clearLab, startProblem, quiet: () => QUIET, MIS: () => MIS, BT: () => BT, SO: () => SO, TAB: () => TAB,
  atomRect: id => { const a = A(id), cv = $('#cv'); if (!a || !cv) return null; const c = cv.getBoundingClientRect(), [x, y] = w2s(a.x, a.y), r = (rad(a) || 30) * Lab.view.z + 6; return { left: c.left + x - r, top: c.top + y - r, width: 2 * r, height: 2 * r }; },
  bondRect: b => { const p = A(b.a), q = A(b.b), cv = $('#cv'); if (!p || !q || !cv) return null; const c = cv.getBoundingClientRect(), [x, y] = w2s((p.x + q.x) / 2, (p.y + q.y) / 2); return { left: c.left + x - 16, top: c.top + y - 16, width: 32, height: 32 }; } };
DE.ui = { achSheet, checkAch, ACH, CREW, crewAwake, VOZ, custom, lookSet, openRoom, renderHub, roomLocks, TAB: () => TAB, startChallenge, CH: () => CH, chalSkip, chalEnd, chalList, labEls, cardsHTML, reportCSV, shareOut, Lab, Forge, React: React_, spawn, spawnMono, tapAtom, tapBond, dropAtom, synth, autoH, clearLab, buildSmiles, addNuc, fuse, rxAdd, rxCoef, react, startProblem, startBattle, throwCard, openProblem, setTab, setMode, closeModal, renderMap, renderFr, renderSide, detail, txLevel, menu, guide, credits, settings, endBattle, sortTap, SO: () => SO,
  guideStep, tick, delSel, undo, flee, failMission, useHint, render: () => { draw(); analysis(); }, quiet: v => { QUIET = !!v; }, slides, decide, kit, nextOpen, refresh: () => { hud(); renderTray(); if (TAB === 'nave') renderHub(); else setTab(TAB); }, state: () => S, setState: s => { S = D.sanitize(s); S.seen = S.seen || {}; S.look = DE.CH.setLook(S.look); hud(); renderTray(); renderSide(); }, MIS: () => MIS, BT: () => BT, squit: () => ACT.squit(), enterGame, identify, toGraph, KEY, TEST, talk, say };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
