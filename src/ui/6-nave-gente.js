/* ============================================================
   LA NAVE: cada sala es un botón dibujado (ship.js)
   ============================================================ */
/* ---------- tripulación: un tripulante despierta al terminar cada temporada ---------- */
const CREW = [
  { n: 'Ingeniera Vega', s: 1, room: 'forja', at: [146, 296], look: { skin: 3, hair: 'mono', hc: 5, eyes: 'antiparras', suit: 4, acc: 'nada', fl: 3 }, tips: ['Fusionar núcleos ligeros da energía; los pesados la cuestan.', 'Z es el número de protones: decide qué elemento sale de la forja.', 'Los neutrones extra no cambian el elemento, solo su masa.'] },
  { n: 'Farmacéutico Ibarra', s: 2, room: 'bodega', at: [212, 474], look: { skin: 1, hair: 'corto', hc: 4, eyes: 'gafas', suit: 5, acc: 'insignia', fl: 1 }, tips: ['La dosis hace el veneno: hasta el agua en exceso daña.', 'Un antídoto no siempre es lo contrario: a veces bloquea un receptor.', 'Repetir la misma medicina en batalla la hace menos eficaz: varía.'] },
  { n: 'Bióloga Nakamura', s: 3, room: 'gen', at: [872, 296], look: { skin: 0, hair: 'largo', hc: 5, eyes: 'nada', suit: 2, acc: 'nada', fl: 2 }, tips: ['A con T, G con C. En el ARN, la T se cambia por U.', 'Los codones se leen de tres en tres, como palabras de tres letras.', 'Una sola letra cambiada puede cambiar toda una proteína.'] },
  { n: 'Doctor Adeyemi', s: 4, room: 'cult', at: [962, 474], look: { skin: 5, hair: 'calvo', hc: 0, eyes: 'gafas', suit: 1, acc: 'bufanda', fl: 1 }, tips: ['Los antibióticos no sirven contra virus.', 'En un brote, cierra primero los pasos estrechos.', 'De cada cien tipos de bacterias, menos de uno enferma.'] },
  { n: 'Astrónoma Ríos', s: 5, room: 'obs', at: [700, 112], look: { skin: 2, hair: 'rizos', hc: 6, eyes: 'visor', suit: 0, acc: 'orbitas', fl: 2 }, tips: ['Cada elemento tiene su código de barras de luz.', 'Los electrones llenan primero el piso de abajo.', 'El hierro es el último elemento que una estrella fabrica sin explotar.'] },
  { n: 'Cosmólogo Quispe', s: 6, room: 'puente', at: [1130, 296], look: { skin: 4, hair: 'corto', hc: 1, eyes: 'visor', suit: 3, acc: 'orbitas', fl: 3 }, tips: ['El universo es casi todo hidrógeno y helio: lo demás lo cocinaron las estrellas.', 'Las piezas de la vida se forman solas con energía: rayos, calor o luz.', 'Una copia con pequeños errores, más un ambiente que elige: evolución.'] },
  { n: 'Radista Duarte', s: 7, room: 'antena', look: { skin: 3, hair: 'rizos', hc: 1, eyes: 'nada', suit: 9, acc: 'audifonos', fl: 1 }, tips: ['La luz de una estrella es una carta vieja.', 'Si alguien repite un número primo, no es ruido: es un saludo.', 'Escucha primero. Contesta después.'] }
];
const seasonDone = n => { for (let l = n * 10 - 9; l <= n * 10; l++) if (!D.levelDone(S, l)) return false; return true; };
/* en la temporada 10 se descubre que la tripulación eran voces de ÉTER: se vuelven translúcidos y se despiden (91–96); tras el final siguen a bordo como recuerdos */
const GONE = [91, 92, 93, 94, 95, 95, 96];
const crewAwake = () => { const rev = !!S.seen.s10i, fin = S.end >= 10; return CREW.map((c, i) => Object.assign({ i, ghost: rev ? 1 : 0 }, c)).filter(c => seasonDone(c.s) && (fin || !rev || !D.levelDone(S, GONE[c.i]))); };
/* ---------- logros (S.ach = { id: fecha }) ---------- */
const ACH = [
  ['enlace', '⚛', 'Primer enlace', 'Crea tu primera molécula.', () => S.st.synth >= 1],
  ['quimico', '⚗', 'Químico', 'Crea 25 moléculas.', () => S.st.synth >= 25, () => [S.st.synth, 25]],
  ['alquimista', '✦', 'Alquimista', 'Crea 100 moléculas.', () => S.st.synth >= 100, () => [S.st.synth, 100]],
  ['forja', '☢', 'Forjador', 'Haz 20 fusiones en la forja.', () => S.st.fuse >= 20, () => [S.st.fuse, 20], 'Casco de forja'],
  ['inventor', '✷', 'Inventor', 'Crea 5 híbridos que no existían.', () => S.st.hyb >= 5, () => [S.st.hyb, 5]],
  ['coleccion', '⚱', 'Coleccionista', 'Reúne 50 sustancias en la Bodega.', () => Object.keys(S.fr).length >= 50, () => [Object.keys(S.fr).length, 50]],
  ['perfecto', '★', 'Perfeccionista', 'Consigue 3 estrellas en 100 problemas.', () => Object.values(S.prog).filter(v => v === 3).length >= 100, () => [Object.values(S.prog).filter(v => v === 3).length, 100]],
  ['escuela', '⚗', 'Primeros pasos', 'Termina la Escuela de ÉTER.', () => S.seen.school === 1],
  ['estilo', '🪞', 'Con estilo', 'Cambia el aspecto de tu personaje.', () => JSON.stringify(DE.CH.clean(S.look)) !== JSON.stringify(DE.CH.LOOK0)],
  ['explorador', '🧭', 'Explorador', 'Entra a 10 salas distintas de la nave.', () => (S.seen.rooms || '').split(',').filter(Boolean).length >= 10, () => [(S.seen.rooms || '').split(',').filter(Boolean).length, 10]],
  ['racha', '🔥', 'Constante', 'Juega el reto diario 3 días seguidos.', () => (S.daily.streak || 0) >= 3, () => [S.daily.streak || 0, 3]],
  ['cuantico', 'ψ', 'Cuántico', 'Resuelve 10 problemas de orbitales.', () => orbDone() >= 10, () => [orbDone(), 10], 'Órbitas'],
  ['eternio', '♾', 'Eternio', 'Forja el elemento 126 en la isla de estabilidad.', () => !!S.eternio],
  ['t1', '①', 'Temporada 1', 'Termina NÚCLEO. Despierta la Ingeniera Vega.', () => seasonDone(1)],
  ['t2', '②', 'Temporada 2', 'Termina FÁRMACOS. Despierta el Farmacéutico Ibarra.', () => seasonDone(2)],
  ['t3', '③', 'Temporada 3', 'Termina GENES. Despierta la Bióloga Nakamura.', () => seasonDone(3)],
  ['t4', '④', 'Temporada 4', 'Termina ORGANISMOS. Despierta el Doctor Adeyemi.', () => seasonDone(4)],
  ['t5', '⑤', 'Tesis aprobada', 'Termina TESIS. Despierta la Astrónoma Ríos.', () => seasonDone(5), null, 'Traje dorado'],
  ['t6', '⑥', 'Génesis', 'Termina GÉNESIS. Despierta el Cosmólogo Quispe.', () => seasonDone(6)],
  ['t7', '⑦', 'Alfabeto', 'Termina TABLA. Despierta el Radista Duarte.', () => seasonDone(7)],
  ['t8', '⑧', 'La isla', 'Termina ISLA y crea lo imposible.', () => seasonDone(8)],
  ['t9', '⑨', 'Embajador', 'Termina CONTACTO.', () => seasonDone(9)],
  ['t10', '⑩', 'Disolución', 'Llega al final de la historia.', () => seasonDone(10)],
  ['tabla', '▦', 'Tabla completa', 'Consigue los 118 elementos.', () => Object.keys(S.el).filter(k => D.SYM[k]).length >= 118, () => [Object.keys(S.el).filter(k => D.SYM[k]).length, 118]],
  ['espejo', '☾', 'El Espejo', 'Mira de frente todo lo que hizo daño.', () => DE.sombra.ids.every(x => S.seen['esp_' + x]), () => [DE.sombra.ids.filter(x => S.seen['esp_' + x]).length, DE.sombra.ids.length]],
  ...(CFG.DLC === false ? [] : [
  ['brote', '❦', 'Primer brote', 'Crea 25 especies en El Jardín.', () => DE.vida.count() >= 25, () => [DE.vida.count(), 25]],
  ['arca', '❀', 'El arca', 'Completa el herbario.', () => DE.vida.count() >= DE.VD.LIST.length, () => [DE.vida.count(), DE.VD.LIST.length]],
  ['jardinero', '♣', 'Quien riega', 'Termina los diez primeros capítulos de El Jardín.', () => DE.dlc.done('v', 10)],
  ['calculo', '∠', 'Cuentas claras', 'Consigue 100 estrellas en La Caída.', () => DE.dlc.stars('g') >= 100, () => [DE.dlc.stars('g'), 100]],
  ['orbita', '⊕', 'Caer sin chocar', 'Termina los diez primeros capítulos de La Caída.', () => DE.dlc.done('g', 10)],
  ['puerta', '⇥', 'La puerta', 'Termina los diez primeros capítulos de El Bucle.', () => DE.dlc.done('h', 10)],
  ['familia', 'Y', 'Todos primos', 'Termina los doce capítulos de El Jardín.', () => DE.dlc.done('v', 12)],
  ['vigia', '☼', 'Quien se quedó mirando', 'Termina los doce capítulos de La Caída.', () => DE.dlc.done('g', 12)],
  ['cartero', '✉', 'Hoy no conté', 'Termina los doce capítulos de El Bucle.', () => DE.dlc.done('h', 12)],
  ['ocho', '∞', 'Tres que bailan', 'Mira las tres lunas que bailan en ocho, en el Patio de órbitas.', () => !!S.seen.ocho],
  ['tejedor', '⌗', 'Red propia', 'Dibuja una red en el Taller y resuélvela.', () => !!S.seen.redm],
  ['programa', '⚙', 'Primero piensa, después corre', 'Consigue 100 estrellas en El Bucle.', () => DE.dlc.stars('h') >= 100, () => [DE.dlc.stars('h'), 100]],
  ['sinfin', '∞', 'Un poco más', 'Llega a 20 aciertos seguidos en un modo sin fin.', () => SF() >= 20, () => [SF(), 20]]]),
  ['ente', '◉', 'Ente de la Creación', 'Llega al rango máximo.', () => rankN() >= 4]
];
const orbDone = () => LEVELS.reduce((a, l) => a + l.P.filter((p, i) => p.k === 'e' && p.mode === 'orb' && S.prog[D.pk(l.n, i)]).length, 0);
function checkAch() {
  if (!S.ach) S.ach = {}; const nw = ACH.filter(a => !S.ach[a[0]] && a[4]());
  nw.forEach(a => { S.ach[a[0]] = Date.now(); if (!QUIET) { toast(`🏅 Logro: <b>${esc(a[2])}</b>${a[6] ? ' · premio: ' + esc(a[6]) : ''}`, 'ok'); sfx('win'); } });
  if (nw.length) save();
}
function achSheet() {
  checkAch(); const got = ACH.filter(a => S.ach[a[0]]).length;
  modal(`<div class="pag">Ouroboros · vitrina</div><h2 class="mega">🏅 Logros</h2><p class="kick">${got} de ${ACH.length} · los premios aparecen en el espejo de tu personaje</p>
    <div class="achs">${ACH.map(a => { const ok = !!S.ach[a[0]], pr = !ok && a[5] ? a[5]() : null; return `<div class="ach${ok ? ' ok' : ''}"><i>${a[1]}</i><div><b>${esc(a[2])}</b><small>${esc(a[3])}</small>${a[6] ? `<em>Premio: ${esc(a[6])}</em>` : ''}${pr ? `<span class="tbar"><i style="width:${Math.min(100, 100 * pr[0] / pr[1])}%"></i></span><small>${Math.min(pr[0], pr[1])} / ${pr[1]}</small>` : ''}</div>${ok ? '<span class="ok">✓</span>' : ''}</div>`; }).join('')}</div>
    <div class="sec-t">Tripulación despierta · ${crewAwake().length} de ${CREW.length}</div><div class="row">${CREW.map((c, i) => { const on = seasonDone(c.s); return `<div class="crewc${on ? '' : ' off'}"><div class="por">${on ? D.CH.doc('feliz', 0, c.look) : ''}</div><small>${on ? esc(c.n) : '❄ Temporada ' + c.s}</small></div>`; }).join('')}</div>`);
}
/* ---------- voz: lee en voz alta (sintetizador del dispositivo, funciona sin internet si tiene voces) ---------- */
const VOZ = {
  ok: () => 'speechSynthesis' in window && !TEST && !QUIET,
  say(text, who, force) {
    if (!(force || S.set.voz) || !VOZ.ok()) return;
    try { const ss = speechSynthesis; ss.cancel(); const u = new SpeechSynthesisUtterance(DE.i18n.t(String(text)).replace(/<[^>]+>/g, '').replace(/[⚗⚛☢⇄☣✺❀⚭⚱▸▶◂★⚡]/g, ''));
      const vs = ss.getVoices().filter(v => v.lang.toLowerCase().startsWith(DE.i18n.lang.slice(0, 2))); u.lang = DE.i18n.speech; if (vs.length) u.voice = vs.find(v => /es-(MX|US|419|CO|AR)/i.test(v.lang)) || vs[0];
      u.rate = .96; u.volume = (S.set.vv == null ? 8 : S.set.vv) / 10; u.pitch = who === 'eter' ? .72 : who === 'doc' ? 1.18 : 1; ss.speak(u); } catch (e) { }
  }
};
const ROOM_OF = { m: 'lab', p: 'lab', r: 'react', f: 'forge', s: 'destil', g: 'gen', o: 'cult', b: 'puente', e: 'obs', v: 'puente', n: 'puente' };
const TYPED = ['destil', 'gen', 'cult', 'obs'], roomOfP = p => p.room || (p.k === 'd' ? { quiz: 'eter', sim: 'antena', dil: 'camarote' }[p.mode] : ROOM_OF[p.k]) || 'lab';
const SF = () => Math.max(...['v', 'g', 'h'].map(m => DE.dlc.st(m).b || 0));
const ENTER = { lab: () => { setTab('lab'); setMode('mol'); }, react: () => { setTab('lab'); setMode('react'); }, forge: () => { setTab('lab'); setMode('forge'); }, bodega: () => setTab('fr'), puente: () => DE.nave.bridge(), tx: () => setTab('tx'), eter: () => DE.nave.eterSheet(), cryo: () => cryoSheet(), antena: () => antenaSheet(), camarote: () => DE.eco.sheet(), jardin: () => DE.dlc.home('v'), grav: () => DE.dlc.home('g'), telar: () => DE.dlc.home('h') };
const ROOM_INFO = { lab: 'Arrastra átomos al centro y únelos por sus manos. Cuando ninguna mano quede libre, pulsa CREAR.', react: 'Mezcla sustancias de tus frascos y balancea la receta: los átomos de los dos lados deben ser iguales.', forge: 'Une núcleos en el acelerador: los protones (Z) dicen qué elemento sale. Así nacen los elementos nuevos.', destil: 'Separa líquidos: vierte capa por capa hasta dejar un solo color por tubo.', gen: 'El ADN se escribe con A, T, G y C. Aquí lo copias, lo traduces y lo reparas.', cult: 'Estudia seres vivos sin tocarlos: partes de la célula, microbios, defensas y brotes.', obs: 'El techo de cristal de la nave: aquí ves los átomos por dentro (orbitales) y la luz de las estrellas (espectros).', camarote: 'Tu cuarto. Aquí te cambias, eliges mascota, pintas la nave y piensas con calma.', puente: 'Aquí se pilota la nave, se eligen misiones y se organiza la defensa.', bodega: 'Todo lo que has creado: elementos, compuestos, polímeros e híbridos.', tx: 'Los guiones de video que narra Doc, uno por nivel.', eter: 'La mente de la nave: guía, ajustes, créditos y más.', cryo: 'Aquí despertaste. Los demás durmientes siguen en sus cápsulas. En el espejo de tu cápsula puedes cambiar tu aspecto.', antena: 'Reto diario y duelos con amigos por LAN o Bluetooth.' };
/* cada cuarto se abre en el nivel de la historia que lo usa por primera vez */
const OPENAT = {}; ['forge', 'react', 'destil', 'gen', 'cult', 'obs', 'puente'].forEach(r => { const l = LEVELS.find(l => l.P.some(p => roomOfP(p) === r)); OPENAT[r] = l ? l.n : 1; }); OPENAT.tx = 2; OPENAT.antena = 2;
function roomLocks() { const lk = {}; if (S.set.sandbox || DE.eco.full()) return lk; Object.keys(OPENAT).forEach(id => { if (S.unl < OPENAT[id]) lk[id] = 'Se abre en el nivel ' + OPENAT[id]; }); return lk; }
function nextInfo() { const nx = nextOpen(); if (!nx) return null; const p = LEVELS[nx[0] - 1].P[nx[1]]; return { L: nx[0], i: nx[1], p, room: roomOfP(p) }; }
function renderHub() { if (DE.nave) DE.nave.render(); }
const LABR = { mol: 'lab', react: 'react', forge: 'forge' };
function roomBar() {
  const el = $('#hRoom'); if (!el) return; if (TAB === 'nave') { el.innerHTML = ''; return; }
  const RM = DE.ship.ROOM, cur = TAB === 'lab' ? LABR[Lab.mode] : { fr: 'bodega', bt: 'puente', tx: 'tx' }[TAB], r = RM[cur];
  const doors = TAB === 'lab' ? Object.keys(LABR).filter(m => m !== Lab.mode && !roomLocks()[LABR[m]]).map(m => `<button class="door" data-act="mode" data-arg="${m}" aria-label="Ir a ${esc(RM[LABR[m]].n)}"><i>${RM[LABR[m]].ic}</i><span>${esc(RM[LABR[m]].n)}</span></button>`).join('') : '';
  el.innerHTML = `<span class="rname">${r.ic} ${esc(r.n)}</span>${doors}`;
}
let TRAVEL = null; // misión a la que se camina: al llegar empieza sola
function travel(L, i) { closeModal(); if (BT) return; const p = LEVELS[L - 1].P[i], r = roomOfP(p); if (!D.problemOpen(S, L, i)) return toast('Resuelve primero el reto anterior', 'bad'); if (roomLocks()[r]) return startProblem(L, i); setTab('nave'); TRAVEL = [L, i]; if (!DE.world.go(r, 1)) { TRAVEL = null; startProblem(L, i); } }
function openRoom(id) {
  const r = DE.ship.ROOM[id]; if (!r) return; const lk = roomLocks()[id];
  if (lk) { sfx('bad'); return toast(esc(r.n) + ': ' + esc(lk), 'bad'); }
  { const v = (S.seen.rooms || '').split(',').filter(Boolean); if (!v.includes(id)) { v.push(id); S.seen.rooms = v.join(','); save(); checkAch(); } }
  sfx('tap'); const n = TRAVEL && LEVELS[TRAVEL[0] - 1] ? { L: TRAVEL[0], i: TRAVEL[1], p: LEVELS[TRAVEL[0] - 1].P[TRAVEL[1]], room: roomOfP(LEVELS[TRAVEL[0] - 1].P[TRAVEL[1]]) } : nextInfo(), here = n && n.room === id, k = TYPED.includes(id);
  if (TRAVEL && here) { TRAVEL = null; return startProblem(n.L, n.i); }
  if (!here && !k && ENTER[id]) return ENTER[id]();
  const done = k ? LEVELS.flatMap(l => l.P.map((p, i) => [l.n, i, p])).filter(([L, i, p]) => roomOfP(p) === id && S.prog[D.pk(L, i)]).slice(-6).reverse() : [];
  modal(`<div class="pag">Ouroboros · cuarto</div><h2 class="mega">${r.ic} ${esc(r.n)}</h2><p class="kick">${esc(r.s)}</p><p>${esc(ROOM_INFO[id] || '')}</p>
    ${here ? `<button class="btn pri wide" data-act="go" data-arg="${n.L},${n.i}">▶ Misión: ${esc(n.p.t)} · nivel ${n.L}</button>` : ''}
    <div class="row" style="margin-top:8px">${ENTER[id] ? `<button class="btn gh" data-act="roomin" data-arg="${id}">Entrar sin misión</button>` : ''}${!here && n ? `<button class="btn gh" data-act="travel" data-arg="${n.L},${n.i}">Ir a la misión: ${esc(n.p.t)} (${esc(DE.ship.ROOM[n.room].n)})</button>` : ''}</div>
    ${done.length ? `<div class="sec-t">Repetir</div><div class="row">${done.map(([L, i, p]) => `<button class="btn sm" data-act="go" data-arg="${L},${i}">N${L}·${i + 1} ${esc(p.t)} ${'★'.repeat(S.prog[D.pk(L, i)])}</button>`).join('')}</div>` : k && !here ? '<p class="m sm">Todavía no resuelves problemas de esta sala.</p>' : ''}`);
}
function cryoSheet() {
  const eps = [['intro', 'El despertar', 1], ['ending', 'Final de la temporada 1', S.end >= 1]]; for (let n = 2; n <= SNAME.length; n++) eps.push(['s' + n + 'i', 'Temporada ' + n + ' · ' + SNAME[n - 1], S.seen['s' + n + 'i']], ['s' + n + 'e', 'Final de la temporada ' + n, S.end >= n]);
  for (let q = eps.length - 1; q >= 0; q--) if (!eps[q][2] || !STORY[eps[q][0]]) eps.splice(q, 1);
  modal(`<div class="res"><div class="por big">${D.CH.doc('triste', rankN())}</div><div><div class="pag">Ouroboros · cubierta B</div><h2 class="mega">❄ Criogenia</h2><p>${esc(ROOM_INFO.cryo)}</p><div class="row"><button class="btn pri" data-act="school">⚗ Química desde cero (1 min)</button><button class="btn" data-act="custom">🪞 Espejo: tu personaje</button></div>${S.seen.s10i ? '<p class="m">Las siete cápsulas están vacías. Siempre lo estuvieron.</p>' : ''}</div></div>
    <div class="sec-t">Recuerdos · la historia hasta ahora</div><div class="row">${eps.map(e => `<button class="btn sm" data-act="story" data-arg="${e[0]}">▶ ${esc(e[1])}</button>`).join('')}</div>`);
}
/* Lo que Duarte oye de lejos: ecos de las otras historias del autor. No cambian nada ni hacen falta para entender esta (docs/PUENTE.md) */
const LEJOS = [
  [62, 'Cada once minutos, una máquina muy vieja pregunta si ya puede soltar. No nos pregunta a nosotros. Ojalá alguien le conteste.'],
  [66, 'Alguien cuenta con nudos: dos, tres, cinco, siete, once. Le mandé trece. Lo que tarde.'],
  [72, 'Una voz sola, sin antena: «¿Quién anda ahí?». Lleva repitiéndose desde antes de que existiera la radio.'],
  [78, 'Dos orillas gritan a la vez y nadie oye a la otra. Debajo hay un ruido constante, de piedra: algo las está sosteniendo.'],
  [84, 'Una mujer mayor lee nombres en voz baja. Después de cada uno hace una pausa, por si alguien responde.'],
  [90, 'Agua. Solo agua, y algo pequeño que se mueve cuando bajo el volumen. No subí más la ganancia.']
];
function antenaSheet() {
  const oye = LEJOS.filter(e => D.levelDone(S, e[0]));
  const ready = D.levelDone(S, 1);
  modal(`<div class="pag">Ouroboros · techo</div><h2 class="mega">📡 Antena</h2><p>${esc(ROOM_INFO.antena)}</p><div class="row"><button class="btn pri" data-act="daily" ${ready ? '' : 'disabled'}>🔥 Reto diario${S.daily.streak ? ' · racha ' + S.daily.streak : ''}</button><button class="btn" data-act="duel" ${ready ? '' : 'disabled'}>⚔ Duelo LAN / Bluetooth</button></div>${ready ? '' : '<p class="m sm">Se activa al completar el nivel 1.</p>'}${oye.length ? `<div class="sec-t">Otras frecuencias</div><p class="m">No todo lo que oigo es para nosotros. Lo anoto igual, por si algún día alguien pregunta quién estaba escuchando.</p>${oye.map(e => `<p>${esc(e[1])}</p>`).join('')}` : ''}`);
}
