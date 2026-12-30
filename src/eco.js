/* ============================================================
   DOC ELEMENT · ECONOMÍA (v4): nivel, monedas, cosméticos, anuncios, compras y canales
   Reglas del autor:
   - Todo se consigue jugando desde cero: cada objeto tiene un nivel de la historia (lv) en el que se regala, con su motivo.
     Las monedas o el dinero solo lo adelantan. Al terminar el nivel 100 se tiene absolutamente todo.
   - Un anuncio por nivel completado (la primera vez): 100 por jugador como máximo.
   - Canales (CFG.CANAL): 'web' = página oficial, gratis y con todo abierto, con anuncios y donación ·
     'tienda' = Play Store / iOS, gratis y por etapas, con anuncios, objetos sueltos y versión completa (5 USD) ·
     'premium' = Steam, Epic, Microsoft, Amazon y GOG (5 USD), sin anuncios y con todo abierto.
   - Nunca se entrega una compra sin confirmación de la tienda, y antes de pagar o salir del juego hay un control de adulto.
   ============================================================ */
'use strict';
(function () {
const Q = new URLSearchParams(location.search), CANAL = (Q.has('test') && Q.get('canal')) || (Q.has('test') ? 'tienda' : CFG.CANAL);
const K = () => DE.k, S = () => DE.k.S(), esc = DE.esc, $ = s => document.querySelector(s);
/* [id, nombre, nivel en que lo regala la historia, monedas, USD, motivo en la historia] · id = categoría:valor */
const RAW = [
 ['pet:gota', 'Gota', 3, 150, .49, 'Una gota de tu primer tubo no quiso evaporarse. Te sigue desde entonces.'],
 ['hair:trenzas', 'Trenzas', 5, 120, .49, 'ÉTER encontró una foto: alguien, en la Tierra, te enseñaba a trenzar.'],
 ['trail:burbujas', 'Estela de burbujas', 7, 150, .49, 'Una fuga en la destilería. Vega dice que se arregla; tú le pediste que no.'],
 ['theme:atardecer', 'Interfaz Atardecer', 9, 160, .49, 'La nave guardaba un cielo de Medellín a las seis de la tarde.'],
 ['acc:flor', 'Flor', 12, 140, .49, 'La primera que abrió en Cultivo. Duró nueve días; esta es su copia.'],
 ['hull:coral', 'Casco Coral', 15, 260, .99, 'Pintura anticorrosiva. Sobraba de este color, y a la nave le sienta.'],
 ['suit:7', 'Traje Coral', 18, 200, .49, 'Cosido con el sobrante de la vela solar.'],
 ['pet:gato', 'Gato Schrödinger', 20, 380, .99, 'Estaba en la cápsula 6. Nadie sabe si subió a bordo o siempre estuvo.'],
 ['trail:chispas', 'Estela de chispas', 22, 200, .49, 'Las botas de la forja nunca dejaron de brillar.'],
 ['hair:cresta', 'Cresta', 24, 160, .49, 'Un experimento con electricidad estática que salió bien.'],
 ['hc:8', 'Pelo dorado', 26, 160, .49, 'Una pizca de oro forjado en el tinte. Una pizca.'],
 ['theme:bosque', 'Interfaz Bosque', 28, 200, .49, 'Nakamura programó el verde que echaba de menos.'],
 ['hull:selva', 'Casco Selva', 30, 320, .99, 'Líquenes que crecieron por fuera. Son inofensivos y testarudos.'],
 ['acc:audifonos', 'Audífonos', 33, 180, .49, 'Todavía suena la última canción que oíste en casa.'],
 ['trail:hojas', 'Estela de hojas', 36, 240, .49, 'Un otoño programado para que no se te olvide.'],
 ['acc:gorro', 'Gorro de criogenia', 38, 180, .49, 'Lo tejió Adeyemi mientras esperaba un cultivo.'],
 ['pet:dron', 'Dron Chispa', 40, 420, .99, 'Era el dron de limpieza. Ahora limpia solo si tú vas con él.'],
 ['eyes:estrella', 'Gafas de estrellas', 43, 260, .49, 'Ríos las usa para mirar supernovas y para ir a fiestas.'],
 ['suit:8', 'Traje Selva', 46, 240, .49, 'Fibras de la primera cosecha de la nave.'],
 ['hull:noche', 'Casco Noche', 48, 420, .99, 'Absorbe la luz: así te esconde ÉTER cuando tiene miedo.'],
 ['trail:electrones', 'Estela de electrones', 50, 360, .99, 'Tu tesis te dejó cargado. Literalmente.'],
 ['hair:llama', 'Pelo de llama', 53, 260, .49, 'Te asomaste demasiado al Big Bang.'],
 ['theme:papel', 'Interfaz Cuaderno', 55, 240, .49, 'El cuaderno de laboratorio de la primera capitana.'],
 ['pet:ajolote', 'Ajolote', 58, 520, .99, 'Se regenera. En una nave así, conviene tener cerca a quien sabe hacerlo.'],
 ['suit:9', 'Traje Nebulosa', 60, 320, .99, 'Lo tiñó la semilla del universo que sembraste.'],
 ['acc:antenas', 'Antenas de Duarte', 63, 240, .49, 'El radista jura que con ellas se oye el fondo del cosmos.'],
 ['trail:petalos', 'Estela de pétalos', 66, 320, .49, 'Alguien, en otra nave, los soltó en tu honor.'],
 ['hull:cafe', 'Casco Café', 68, 420, .99, 'Huele a la cocina de tu abuela cuando se calienta.'],
 ['acc:medalla', 'Medalla', 70, 260, .49, 'Por completar la tabla: noventa y dos vecinos y todos los demás.'],
 ['pet:colibri', 'Colibrí', 74, 620, .99, 'Lo hizo una especie que nunca vio uno, solo con tu descripción.'],
 ['acc:sombrero', 'Sombrero vueltiao', 78, 420, .99, 'Venía en tu cápsula, envuelto en papel. No recordabas de quién era.'],
 ['theme:neon', 'Interfaz Neón', 80, 260, .49, 'La primera interfaz de ÉTER, de cuando todavía era joven.'],
 ['hull:oro', 'Casco Dorado', 84, 720, 1.49, 'Un regalo de los Lumen por no disparar primero.'],
 ['pet:atomito', 'Atomito', 88, 720, .99, 'Un Vinculio que decidió tener forma.'],
 ['acc:corona', 'Corona', 90, 620, .99, 'Te nombraron embajador de la Tierra. No había nadie más.'],
 ['trail:cosmos', 'Estela del cosmos', 94, 720, 1.49, 'Ya empiezas a dejar partículas al caminar.'],
 ['hull:eterna', 'Casco Eterna', 97, 900, 1.49, 'La nave se quitó la pintura: así era ella, debajo de todo.'],
 ['acc:halo', 'Halo', 99, 800, .99, 'No es un premio. Es la luz que vas soltando.']
];
/* objetos de la expansión: los regala un capítulo de El Jardín (v) o de La Caída (g) */
const DRAW = [
 ['trail:polen', 'Estela de polen', 'v2', 220, .49, 'La abeja no sabía que te estaba usando de flor.'],
 ['pet:ranita', 'Rana', 'v4', 420, .99, 'Tiene dos vidas y ha decidido pasar las dos contigo.'],
 ['theme:herbario', 'Interfaz Herbario', 'v6', 260, .49, 'Hojas prensadas entre las páginas de alguien que supo esperar.'],
 ['pet:abejita', 'Abeja', 'v8', 520, .99, 'Baila para decirte dónde está el azúcar. Casi nunca se equivoca.'],
 ['hull:corteza', 'Casco Corteza', 'v10', 780, 1.49, 'La Ceiba abrazó la nave por fuera. Nadie se atrevió a cortarla.'],
 ['trail:letras', 'Estela de letras', 'v11', 320, .49, 'A, T, G y C. Con cuatro te escribieron.'],
 ['hull:primas', 'Casco Primas', 'v12', 820, 1.49, 'Verde hoja y rojo sangre: dos maneras de decir lo mismo.'],
 ['trail:tiza', 'Estela de tiza', 'g2', 220, .49, 'Todas las cuentas que borraste, siguiéndote.'],
 ['theme:plano', 'Interfaz Plano', 'g4', 260, .49, 'El plano original de la nave, con las dudas del ingeniero al margen.'],
 ['pet:brujulita', 'Brujulita', 'g6', 520, .99, 'Apunta a donde le da la gana. Es de familia.'],
 ['hull:nadir', 'Casco Nadir', 'g8', 620, .99, 'Morado de tanto mirar un mundo sin sol.'],
 ['pet:luna', 'Luna de bolsillo', 'g10', 780, 1.49, 'Cae a tu alrededor todo el tiempo. Nunca llega.'],
 ['trail:espuma', 'Estela de espuma', 'g11', 320, .49, 'Sube sola. Es lo que hacen las cosas cuando pesan menos que su duda.'],
 ['hull:faro', 'Casco Faro', 'g12', 820, 1.49, 'Para que alguien, allá abajo, sepa que hay alguien aquí arriba.'],
 ['trail:hebra', 'Estela de hebra', 'h2', 220, .49, 'Para que siempre sepas por dónde viniste.'],
 ['pet:carrete', 'Carrete', 'h4', 520, .99, 'Se desenrolla cuando corre. Hay que esperarlo un poquito.'],
 ['theme:telar', 'Interfaz Telar', 'h6', 260, .49, 'Tejida a mano por una máquina que tenía tiempo.'],
 ['hull:remiendo', 'Casco Remiendo', 'h8', 620, .99, 'Se nota dónde se rompió. Ahí es donde más aguanta.'],
 ['pet:puertita', 'Puertita', 'h10', 780, 1.49, 'Va contigo a todas partes y siempre está abierta.'],
 ['trail:tinta', 'Estela de tinta', 'h11', 320, .49, 'De todas las cartas que alguien por fin se animó a mandar.'],
 ['hull:manana', 'Casco Mañana', 'h12', 820, 1.49, 'Color de las seis de la mañana de un día cualquiera. De los buenos.']
];
const CAT = { pet: 'Mascotas', acc: 'Accesorios', hair: 'Peinados', hc: 'Color de pelo', eyes: 'Ojos', suit: 'Trajes', trail: 'Estelas', hull: 'Pintura de la nave', theme: 'Interfaz' };
const ITEM = {}; RAW.forEach(r => { ITEM[r[0]] = { id: r[0], cat: r[0].split(':')[0], v: r[0].split(':')[1], n: r[1], lv: r[2], co: r[3], usd: r[4], lore: r[5] }; });
DRAW.forEach(r => { if ((r[2][0] === 'h' ? CFG.DLC2 : CFG.DLC) === false) return; ITEM[r[0]] = { id: r[0], cat: r[0].split(':')[0], v: r[0].split(':')[1], n: r[1], lv: 0, dl: r[2], co: r[3], usd: r[4], lore: r[5] }; });
const from = it => it.dl ? ({ v: 'El Jardín', g: 'La Caída', h: 'El Bucle' }[it.dl[0]]) + ', capítulo ' + it.dl.slice(1) : 'nivel ' + it.lv;
const full = () => CANAL !== 'tienda' || !!S().full || !!(S().set && S().set.aula);
const fin = () => DE.levelDone(S(), LEVELS.length);
const owned = id => { const it = ITEM[id]; if (!it) return true; return full() || !!S().own[id] || (it.dl ? DE.dlc.done(it.dl[0], +it.dl.slice(1)) : fin() || DE.levelDone(S(), it.lv)); };
/* ---------- experiencia y monedas ---------- */
const lvOf = xp => Math.floor(Math.sqrt(xp / 25)) + 1, need = l => 25 * (l - 1) * (l - 1);
function gain(L, i, stars, prev, lvlDone) { // la llama win(): solo paga lo que mejora
  const s = S(), a = lvOf(s.xp), up = Math.max(0, stars - prev), co = 10 * up + (lvlDone ? 50 : 0), xp = prev ? 6 + 10 * up : 20 + 10 * stars; s.co += co; s.xp += xp;
  const b = lvOf(s.xp); if (b > a) { s.co += 20 * (b - a); s.en = Math.min(CFG.MAX_ENERGY, s.en + 30); K().toast('⬆ Subiste a nivel ' + b + ' · 🪙 +' + 20 * (b - a) + ' · ⚡ +30', 'ok'); }
  const got = lvlDone ? RAW.filter(r => r[2] === L && !s.own[r[0]]) : []; got.forEach(r => { s.own[r[0]] = 1; }); return { co, xp, got: got.map(r => ITEM[r[0]]) };
}
const dlcGifts = k => DRAW.filter(r => r[2] === k && ITEM[r[0]] && !S().own[r[0]]).map(r => { S().own[r[0]] = 1; return ITEM[r[0]]; });
/* partidas anteriores a la v4: reciben la experiencia, las monedas y los objetos que ya se habían ganado */
function migrate(s) { if (s.v4) return s; s.v4 = 1; if (!s.xp) { let st = 0, n = 0; for (const k in s.prog) { st += s.prog[k]; n++; } s.xp = n * 20 + st * 10; s.co += st * 10; LEVELS.forEach(l => { if (DE.levelDone(s, l.n)) { s.co += 50; RAW.forEach(r => { if (r[2] === l.n) s.own[r[0]] = 1; }); } }); } return s; }
/* ---------- control de adulto (antes de pagar o de salir del juego) ---------- */
let GATE = null;
function gate(cb) { const r = 6 + Math.floor(Math.random() * 4), q = 7 + Math.floor(Math.random() * 6); GATE = { a: r * q, cb }; K().modal(`<div class="pag">Para personas adultas</div><h2 class="mega">¿Cuánto es ${r} × ${q}?</h2><p>Esta parte sale del juego o usa dinero. Pide ayuda a una persona adulta.</p><div class="row"><input id="gateIn" class="inp" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Respuesta"><button class="btn pri" data-act="gateGo">Continuar</button><button class="btn gh" data-act="close">Cancelar</button></div>`); }
/* ---------- compras: solo funcionan dentro de la tienda, con el complemento nativo y los identificadores del autor ---------- */
const PAY = {
  plug: () => { const c = window.Capacitor; return CFG.IAP && c && c.Plugins && c.Plugins.NativePurchases; },
  sku: id => 'docelement.' + id.replace(':', '.'),
  async buy(id) { // devuelve true solo si la tienda entrega una transacción
    const p = PAY.plug(); if (!p) return null;
    try { const t = await p.purchaseProduct({ productIdentifier: PAY.sku(id), productType: 'inapp', quantity: 1 }); return !!(t && t.transactionId); } catch (e) { return false; }
  },
  async restore() { const p = PAY.plug(); if (!p) return null; try { await p.restorePurchases(); const r = await p.getPurchases({ productType: 'inapp' }), list = (r && r.purchases || []).map(x => x.productIdentifier); if (list.includes(PAY.sku('full'))) S().full = 1; [...RAW, ...DRAW].forEach(q => { if (list.includes(PAY.sku(q[0]))) S().own[q[0]] = 1; }); K().save(true); return list.length; } catch (e) { return false; } }
};
function buyUSD(id) {
  gate(async () => { K().closeModal(); const r = await PAY.buy(id);
    if (r === null) return K().modal(`<div class="pag">Tienda</div><h2 class="mega">Muy pronto</h2><p>Las compras se activan cuando el juego esté publicado en la tienda de tu celular. Mientras tanto, <b class="w">todo se consigue jugando</b>.</p><div class="row"><button class="btn pri" data-act="shop">Volver a la tienda</button></div>`);
    if (!r) return K().toast('La compra no se completó. No se cobró nada.', 'bad');
    if (id === 'full') S().full = 1; else S().own[id] = 1; K().save(true); K().sfx('win'); K().toast('¡Gracias! Ya es tuyo para siempre.', 'ok'); sheet(); DE.ui.refresh(); });
}
function buyCo(id) { const it = ITEM[id], s = S(); if (!it || owned(id)) return; if (s.co < it.co) { K().sfx('bad'); return K().toast('Te faltan 🪙 ' + (it.co - s.co) + '. También lo regala la historia: ' + from(it) + '.', 'bad'); } s.co -= it.co; s.own[id] = 1; K().save(true); K().sfx('win'); K().toast('Conseguiste: ' + esc(it.n), 'ok'); wear(id); }
/* ---------- ponerse o usar ---------- */
const LOOKC = ['acc', 'hair', 'hc', 'eyes', 'suit'];
const isOn = it => LOOKC.includes(it.cat) ? String(S().look[it.cat]) === it.v : S().eq[it.cat] === it.v;
function wear(id) {
  const it = ITEM[id]; if (!it || !owned(id)) return; const s = S(), on = isOn(it);
  if (LOOKC.includes(it.cat)) s.look = DE.CH.setLook(Object.assign({}, s.look, { [it.cat]: on ? DE.CH.LOOK0[it.cat] : /^\d+$/.test(it.v) ? +it.v : it.v })); else s.eq[it.cat] = on ? '' : it.v;
  K().save(); apply(); K().sfx('tap'); if ($('#shopB')) sheet(it.cat); 
}
const theme = () => 'th-' + (S().eq.theme || 'nave');
function apply() { const b = document.body.classList; [...b].filter(x => /^th-/.test(x)).forEach(x => b.remove(x)); b.add(theme()); if (DE.world) DE.world.flush(); }
/* dibujo de cada objeto en la tienda */
function paint() {
  document.querySelectorAll('canvas[data-it]').forEach(cv => { const it = ITEM[cv.dataset.it], c = cv.getContext('2d'), F = DE.fig; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 96, 84); c.save();
    if (it.cat === 'pet') { c.translate(46, it.v === 'dron' ? 92 : 66); c.scale(1.35, 1.35); F.PET[it.v](c, 1.2, 0); }
    else if (LOOKC.includes(it.cat)) { c.translate(46, 80); c.scale(.86, .86); F.person(c, DE.CH.clean(Object.assign({}, S().look, { [it.cat]: /^\d+$/.test(it.v) ? +it.v : it.v })), 'd', 0, 0, { t: .3, coat: 1 }); }
    else if (it.cat === 'trail') { const q = DE.world.TRAIL[it.v]; for (let i = 0; i < 16; i++) F.circ(c, 14 + i * 4.6, 56 - Math.sin(i * .5) * 18 - (i * 7) % 11, 2 + i * .32, q[i % q.length], 0); }
    else if (it.cat === 'hull') { const h = DE.world.HULLS[it.v]; c.translate(6, 14); c.beginPath(); c.moveTo(4, 8); c.lineTo(58, 4); c.quadraticCurveTo(84, 14, 86, 28); c.quadraticCurveTo(84, 42, 58, 52); c.lineTo(4, 48); c.closePath(); F.fs(c, h[0], 3); F.box(c, 10, 40, 48, 5, 2, h[1], 0); F.box(c, 6, 20, 5, 16, 2, h[2], 2); F.circ(c, 66, 28, 8, '#a5dcd6', 3); }
    else { const q = { atardecer: ['#3a1d4a', '#ff9a56', '#ffd86b'], bosque: ['#14352b', '#5ec27a', '#f0e08a'], papel: ['#f3ead6', '#c2503f', '#2f4a7a'], neon: ['#12191c', '#7a62b0', '#6cc0c4'], herbario: ['#e6efd8', '#4f8a4a', '#d9a04a'], plano: ['#173a6a', '#ffcf4a', '#a8d8ff'], telar: ['#4a2f4a', '#ff8a6f', '#ffd9a8'] }[it.v]; F.box(c, 10, 12, 76, 54, 8, q[0], 3); F.box(c, 18, 22, 40, 9, 4, q[2], 2); F.box(c, 18, 38, 26, 14, 5, q[1], 2); F.box(c, 50, 38, 28, 14, 5, F.mix(q[0], .15), 2); } c.restore(); });
}
let CATN = 'pet';
function sheet(cat) {
  if (cat && CAT[cat]) CATN = cat; const s = S(), l = lvOf(s.xp), its = [...RAW, ...DRAW].filter(r => ITEM[r[0]] && r[0].startsWith(CATN + ':')).map(r => ITEM[r[0]]), tn = CANAL === 'tienda', all = full();
  K().modal(`<div class="shoph"><div><div class="pag">Camarote · ropero</div><h2 class="mega">Tienda</h2></div><span class="coin">🪙 ${s.co}</span><span class="coin lv">Nivel ${l}</span></div>
   ${!all ? `<button class="fullb" data-act="shopFull"><b>Versión completa · 5 USD</b><small>Todo abierto para siempre y sin anuncios. O gratis: jugando se consigue exactamente lo mismo.</small></button>` : `<div class="fullb on"><b>${CANAL === 'web' ? 'Versión web: todo está abierto' : 'Versión completa'}</b><small>${CANAL === 'web' ? 'Gratis, de principio a fin. Si te gusta, puedes apoyar al equipo.' : 'Gracias por apoyar al equipo.'}</small></div>`}
   <div class="stabs" id="shopB">${Object.keys(CAT).map(c => `<button class="${c === CATN ? 'on' : ''}" data-act="shop" data-arg="${c}">${CAT[c]}</button>`).join('')}</div>
   <div class="items">${its.map(it => { const o = owned(it.id), on = isOn(it); return `<div class="item${o ? ' own' : ''}${on ? ' on' : ''}"><canvas data-it="${it.id}" width="192" height="168"></canvas><b>${esc(it.n)}</b><p>${esc(it.lore)}</p>${o ? `<button class="btn sm ${on ? 'gh' : 'pri'}" data-act="wear" data-arg="${it.id}">${on ? 'Quitar' : 'Usar'}</button>` : `<small>Gratis en la historia: ${from(it)}</small><div class="row"><button class="btn sm pri" data-act="buyCo" data-arg="${it.id}">🪙 ${it.co}</button>${tn ? `<button class="btn sm gh" data-act="buyUSD" data-arg="${it.id}">${it.usd.toFixed(2).replace('.', ',')} USD</button>` : ''}</div>`}</div>`; }).join('')}</div>
   <div class="row" style="margin-top:12px"><button class="btn gh sm" data-act="custom">🪞 Espejo</button><button class="btn gh sm" data-act="donate">☕ Apoyar al equipo</button>${tn ? '<button class="btn gh sm" data-act="restore">↻ Restaurar compras</button>' : ''}</div>`);
  const b = $('#ov .sheet'); if (b) b.classList.add('shop'); paint();
}
/* ---------- anuncios: uno por nivel completado ---------- */
const adsOn = () => CFG.ADS && !S().set.kids && CANAL !== 'premium' && !S().full && !Q.has('test');
async function admob() { const c = window.Capacitor, p = c && c.Plugins && c.Plugins.AdMob; if (!p || !CFG.ADMOB) return false;
  try { await p.initialize({ tagForChildDirectedTreatment: false, tagForUnderAgeOfConsent: true, maxAdContentRating: 'General' }); await p.prepareInterstitial({ adId: CFG.ADMOB, npa: true }); await p.showInterstitial(); return true; } catch (e) { return false; } }
const HOUSE = [['¿Te gusta la Ouroboros?', 'La hace un equipo muy pequeño. Contarle a alguien del juego también es apoyar.'], ['Doc Element, sin anuncios', 'La versión completa cuesta 5 USD una sola vez y es para siempre.'], ['Haz una pausa', 'Mira algo que esté a más de seis metros durante 20 segundos. Tus ojos lo agradecen.'], ['Toma agua', 'Dos de hidrógeno, uno de oxígeno. Ya sabes hacerla; ahora bébela.']];
function inter(L, cb) {
  if (!adsOn() || S().seen['ad' + L] || Object.keys(S().seen).filter(k => /^ad[vg]?\d/.test(k)).length >= 100) return cb(); S().seen['ad' + L] = 1; K().save();
  admob().then(ok => { if (ok) return cb(); const h = HOUSE[(parseInt(String(L).replace(/\D/g, ''), 10) || 0) % HOUSE.length], d = document.createElement('div'); d.id = 'adOv'; d.innerHTML = `<div class="adb"><span class="pag">Publicidad · del propio equipo</span><h2 class="mega">${h[0]}</h2><p>${h[1]}</p><div class="tbar"><i id="adT"></i></div><button class="btn gh" id="adX" disabled>Continuar en 4</button></div>`; document.body.appendChild(d); let n = 4; const x = d.querySelector('#adX'), t = setInterval(() => { n--; x.textContent = n > 0 ? 'Continuar en ' + n : 'Continuar ▸'; if (n <= 0) { clearInterval(t); x.disabled = false; } }, 1000); x.onclick = () => { d.remove(); cb(); }; });
}
/* ---------- enlaces: descargas, tiendas y apoyo (solo la página oficial muestra descargas) ---------- */
function links() {
  const st = CFG.STORES || {}, one = ([k, n, d]) => st[k] ? `<button class="btn" data-act="out" data-arg="${esc(st[k])}">${n}</button>` : `<span class="btn gh soon">${n}<small>${d}</small></span>`;
  K().modal(`<div class="pag">Página oficial</div><h2 class="mega">Apoya y descarga</h2><p>Aquí el juego es gratis y completo. Si quieres apoyar al equipo, cómpralo en tu tienda favorita (5 USD, sin anuncios) o deja una donación.</p>
  <div class="sec-t">Tiendas</div><div class="row">${[['play', 'Google Play', 'pronto'], ['ios', 'App Store', 'pronto'], ['steam', 'Steam', 'pronto'], ['epic', 'Epic Games', 'pronto'], ['ms', 'Microsoft Store', 'pronto'], ['amazon', 'Amazon', 'pronto'], ['gog', 'GOG', 'pronto']].map(one).join('')}</div>
  ${CANAL === 'web' ? `<div class="sec-t">Descarga gratis</div><div class="row">${[['Windows', 'windows'], ['Mac', 'mac'], ['Linux', 'linux'], ['Android (APK)', 'android']].map(([n, k]) => `<button class="btn" data-act="out" data-arg="${CFG.URL}descargas/#${k}">⇩ ${n}</button>`).join('')}</div>` : ''}
  <div class="sec-t">Donación</div><div class="row"><button class="btn pri" data-act="donateGo">☕ Donar</button></div>`);
}
Object.assign(DE.ACTX = DE.ACTX || {}, {
  shop: c => sheet(c), wear: id => wear(id), buyCo: id => buyCo(id), buyUSD: id => buyUSD(id), shopFull: () => buyUSD('full'), gateGo: () => { const v = +($('#gateIn') || {}).value; if (!GATE) return; if (v === GATE.a) { const f = GATE.cb; GATE = null; f(); } else { K().toast('No coincide', 'bad'); K().closeModal(); } },
  restore: async () => { const n = await PAY.restore(); K().toast(n === null ? 'Disponible cuando el juego esté en la tienda' : n === false ? 'No se pudo consultar la tienda' : 'Compras restauradas: ' + n, n ? 'ok' : ''); if (n) sheet(); },
  links: () => links(), out: u => { if (/^https:\/\//.test(u)) gate(() => { K().closeModal(); try { window.open(u, '_blank', 'noopener'); } catch (e) { } }); }, donateGo: () => { if (CFG.DONATE_URL) DE.ACTX.out(CFG.DONATE_URL); else K().toast('Las donaciones se abren muy pronto en la página oficial', ''); }
});
const origOpen = DE.problemOpen; DE.problemOpen = (s, L, i) => (DE.k && L <= LEVELS.length && full()) || origOpen(s, L, i);
DE.eco = { CANAL, RAW, ITEM, CAT, full, fin, owned, lvOf, need, gain, dlcGifts, from, migrate, gate, PAY, wear, apply, sheet, inter, adsOn, links };
})();
