/* ============================================================
   DOC ELEMENT · UI (horizontal primero)
   Laboratorio guiado · Reactor · Forja · Destilación · Frascos · Batalla · Personajes
   ============================================================ */
'use strict';
(function () {
const D = DE, { DB, NUC, BAT, REACT, SORT, esc, fHTML } = D;
const Q = new URLSearchParams(location.search);
const TEST = Q.has('test'), FAST = TEST || Q.has('fast');
const KEY = TEST ? 'docelement.test' : CFG.SAVE_KEY, OLDLAB = 'docelement.lab.v1', MAXE = CFG.MAX_ENERGY;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let S = D.newState(), QUIET = false;
let BOOST = null; // ayuda adaptativa: cambios de dificultad para el problema en curso
const dOf = L => { const d = DIFF[(L || S.cur) - 1] || DIFF[0]; return BOOST && BOOST.L === (L || S.cur) ? Object.assign({}, d, BOOST.d) : d; };
const curL = () => MIS ? MIS.L : S.cur;
const COMMON = DE.COMMON = ['H', 'Li', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ca', 'Fe', 'Cu'];
let CH = null;
const labEls = () => CH ? COMMON : D.labElements(S);
const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') + '.' + Math.floor((s * 10) % 10);
const PT0 = {};

/* ---------- guardado ---------- */
function load() {
  const rd = k => { try { const r = localStorage.getItem(k); return r ? D.sanitize(JSON.parse(r)) : null; } catch (e) { return null; } };
  S = rd(KEY) || D.newState();
  if (!TEST && !S.v4) { const l = rd(OLDLAB); if (l && Object.keys(l.prog).length > Object.keys(S.prog).length) S = l; } // v4: una sola edición; se queda la partida más avanzada
  if (S.set.aula) S.set.aula = 0; DE.eco.migrate(S); S.seen = S.seen || {}; S.look = DE.CH.setLook(S.look); }
let saveT = 0;
function save(now) { if (QUIET) return; clearTimeout(saveT); const f = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }; if (now) f(); else saveT = setTimeout(f, 300); }

/* ---------- sonido y música: src/audio.js ---------- */
DE.audio.init(() => S.set, () => !TEST && !QUIET);
const sfx = k => { if (!QUIET) { DE.audio.sfx(k); DE.tinta.pow(k); } };
const scene = () => { if ($('#story')) return SLIDES === STORY.s10e ? 'final' : 'relato'; if ($('#cover')) return 'portada'; if (BT) return LEVELS[BT.L - 1].P[BT.i].boss ? 'jefe' : 'batalla'; if (DE.world.inv()) return 'batalla'; if (DE.retos.flying()) return 'vuelo'; if (SO) return 'destileria'; if (DE.dlc.active()) return { v: 'jardin', g: 'caida', h: 'bucle' }[DE.dlc.cur.m]; return TAB === 'lab' || document.querySelector('.fullov:not([hidden])') ? 'taller' : 'nave' + Math.ceil(S.cur / 10); };
function vib(ms) { if (S.set.vib && !TEST && !QUIET && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { } }

/* ---------- toast / efectos / modal ---------- */
function toast(msg, cls) { if (QUIET) return; const t = $('#toast'), d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = msg; t.appendChild(d); while (t.children.length > 3) t.firstChild.remove(); setTimeout(() => d.remove(), FAST ? 400 : 2600); }
function boom(x, y) { if (QUIET) return; const b = document.createElement('div'); b.className = 'boom'; b.style.left = x + 'px'; b.style.top = y + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 650); }
function shake(el) { if (QUIET) return; el = el || $('#app'); if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
const tagChips = (t, max) => Object.keys(t).slice(0, max || 9).map(k => `<i title="${TAGS[k][0]}">${TAGS[k][1]} ${TAGS[k][0]}${t[k] > 1 ? ' ' + '•'.repeat(t[k]) : ''}</i>`).join('');
const tagWords = t => Object.keys(t).map(k => TAGS[k][1] + ' ' + TAGS[k][0]).join(' · ');
const spaced = s => esc(s);
let modalClose = true;
function modal(html, close = true) { const ov = $('#ov'); modalClose = close; ov.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + (close ? '<button class="x" data-act="close" aria-label="Cerrar">✕</button>' : '') + html + '</div>'; ov.hidden = false; return ov.firstChild; }
function closeModal() { const ov = $('#ov'); ov.hidden = true; ov.innerHTML = ''; }

/* ---------- personajes y comunicaciones ---------- */
const rankN = () => { const s = D.totalStars(S); return s >= 420 ? 4 : s >= 240 ? 3 : s >= 140 ? 2 : s >= 30 ? 1 : 0; };
const SNAME = ['Núcleo', 'Fármacos', 'Genes', 'Organismos', 'Tesis', 'Génesis', 'Tabla', 'Isla', 'Contacto', 'Disolución'], SEASON = L => { const n = Math.ceil(D.clamp(L, 1, LEVELS.length) / 10); return [String(n), SNAME[n - 1]]; };
/* decisiones: el eje que más se repite (sembrar, compañía, casa) cambia textos y el epílogo */
const axis = () => { const c = { com: 0, sem: 0, cas: 0 }; Object.values(S.dec || {}).forEach(v => { if (c[v] != null) c[v]++; }); return ['com', 'sem', 'cas'].sort((a, b) => c[b] - c[a])[0]; };
const tx = v => v && typeof v === 'object' ? v[axis()] || v.com : v;
let TQ = [], TCB = null;
let LASTL = null, QT = 0;
function showLine(l) {
  const el = $('#comms'); if (!el) return; { const m = /^c(\d)$/.exec(l[0]), c = m && CREW[+m[1]]; if (c) l = ['crew', l[1], tx(l[2]), c.look, c.n]; } const [who, mood] = l, text = tx(l[2]); LASTL = l; clearTimeout(QT); el.classList.remove('quiet'); if (!TQ.length && !TCB) QT = setTimeout(() => el.classList.add('quiet'), 9000);
  $('#cPor').innerHTML = who === 'doc' ? D.CH.doc(mood, rankN()) : who === 'crew' ? D.CH.doc(mood, 0, l[3]) : D.CH.eter(mood);
  $('#cWho').textContent = who === 'doc' ? (S.name || 'Doc') : who === 'crew' ? l[4] : 'ÉTER'; VOZ.say(text, who);
  $('#cTxt').textContent = text; el.className = 'who-' + who;
  $('#cNext').hidden = !TQ.length && !TCB; $('#cNext').textContent = TQ.length ? '▸ ' + TQ.length : '▸';
  el.classList.remove('say'); void el.offsetWidth; el.classList.add('say');
}
function talk(lines, cb) { TQ = lines.slice(); TCB = cb || null; nextLine(); }
function nextLine() { const l = TQ.shift(); if (!l) { const f = TCB; TCB = null; $('#cNext') && ($('#cNext').hidden = true); f && f(); return; } showLine(l); }
function say(key) { const a = DIALOG[key]; if (a && !TQ.length) showLine(a[Math.random() * a.length | 0]); }

/* ---------- HUD y navegación ---------- */
function hud() {
  $('#hLv').innerHTML = 'Nivel <b>' + S.cur + '</b>';
  $('#hEn').innerHTML = '⚡<b>' + Math.round(S.en) + '</b>';
  $('#hSc').innerHTML = '★<b>' + D.totalStars(S) + '</b>';
  $('#hRk').textContent = D.rankOf(S); if (DE.nave) DE.nave.hud(); checkAch();
}
let TAB = 'nave', NEWFR = false;
function setTab(t) {
  if (!['nave', 'lab', 'fr', 'bt', 'tx'].includes(t)) t = 'nave';
  TAB = t; document.body.classList.toggle('hub', t === 'nave'); document.body.classList.toggle('noside', t === 'fr' || t === 'tx');
  const com = $('#comms'), hc = $('#hubCom'); if (com && hc) { if (t === 'nave') { if (com.parentNode !== hc) hc.appendChild(com); com.classList.toggle('quiet', !TQ.length && !TCB); } else if (com.parentNode !== $('#side')) $('#side').prepend(com); }
  if (t === 'nave') { renderHub(); if (DE.world) DE.world.size(); }
  $$('.tab').forEach(x => x.classList.toggle('on', x.id === 't-' + t));
  if (t === 'fr') { renderFr(); NEWFR = false; }
  if (t === 'bt') renderMap();
  if (t === 'tx') renderTx();
  if (t === 'lab') requestAnimationFrame(resize);
  roomBar(); renderSide();
}
function dotFr() { if (TAB !== 'fr') NEWFR = true; }

