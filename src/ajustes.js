/* ============================================================
   DOC ELEMENT · AJUSTES (v4.1): sonido, juego, pantalla, idioma, modo educativo y partida
   Los ajustes viven en S.set (engine.js los valida). Aquí se dibujan y se aplican.
   ============================================================ */
'use strict';
(function () {
const K = () => DE.k, S = () => DE.k.S(), esc = DE.esc, $ = s => document.querySelector(s), A = () => DE.audio;
let TAB = 'son';
const TABS = [['son', '♫', 'Sonido'], ['jue', '🎮', 'Juego'], ['pan', '🖥', 'Pantalla'], ['idi', '🌐', 'Idioma'], ['edu', '🎓', 'Educativo'], ['par', '💾', 'Partida']];
const sw = (k, t, d) => `<button class="sw${S().set[k] ? ' on' : ''}" role="switch" aria-checked="${!!S().set[k]}" data-act="set" data-arg="${k}"><span><b>${t}</b><small>${d}</small></span><i></i></button>`;
const sl = (k, t) => `<label class="sld"><b>${t}</b><input type="range" min="0" max="10" step="1" value="${S().set[k]}" data-set="${k}" aria-label="${t}"><output>${S().set[k]}</output></label>`;
const seg = (k, t, ops, d) => `<div class="segm"><span><b>${t}</b><small>${d}</small></span><div>${ops.map((o, i) => `<button class="${S().set[k] === i ? 'on' : ''}" aria-pressed="${S().set[k] === i}" data-act="setN" data-arg="${k},${i}">${o}</button>`).join('')}</div></div>`;
const SONGS = () => ['portada', 'nave' + Math.ceil(S().cur / 10), 'taller', 'destileria', 'vuelo', 'batalla', 'jefe', 'relato'].concat(DE.levelDone(S(), 100) ? ['final'] : []);
const PG = {
  son: () => `${sl('vm', 'Música')}${sl('vs', 'Efectos')}${sl('vv', 'Voz')}${sw('voz', 'Leer en voz alta', 'Lee lo que dicen los personajes con la voz de tu equipo.')}${sw('vib', 'Vibración', 'En celulares, al fallar, golpear o ganar.')}
   <div class="sec-t">Música de la nave</div><div class="songs">${SONGS().map(n => `<button class="${A().solo_() === n ? 'on' : ''}" data-act="song" data-arg="${n}">${A().solo_() === n ? '❚❚' : '▶'} <span>${esc(A().title(n))}</span></button>`).join('')}</div>`,
  jue: () => `${sw('adap', 'Ayuda que se adapta', 'Si fallas varias veces, ÉTER da más pistas y quita la prisa.')}${sw('izq', 'Controles para zurdos', 'Pasa los botones de acción al lado izquierdo.')}${sw('ntf', 'Expediciones por notificación', 'En la app de Android, la sonda de La Órbita te escribe desde la barra de notificaciones y decides con un botón. Pocas al día.')}${sw('sandbox', 'Laboratorio libre', 'Todos los elementos comunes en la bandeja, para experimentar.')}
   <div class="row"><button class="btn gh sm" data-act="controles">🎮 Controles</button><button class="btn gh sm" data-act="orbita">🛰 La Órbita</button><button class="btn gh sm" data-act="guide">📖 Guía</button><button class="btn gh sm" data-act="school">⚗ Química desde cero</button></div>`,
  pan: () => `${seg('cal', 'Calidad', ['Auto', 'Ahorro', 'Media', 'Alta'], 'Auto baja el detalle si el equipo va lento.')}${sw('luz', 'Luz de cine', 'Sombras, reflejos, niebla y cielo con volumen sobre el dibujo. Se apaga sola si el equipo no puede.')}${sw('f30', 'Ahorrar batería', 'Dibuja a 30 cuadros por segundo.')}${sw('tin', 'Tinta viva', 'El trazo tiembla como en un cómic dibujado a mano, con onomatopeyas.')}${sw('shk', 'Sacudidas de cámara', 'Al recibir golpes o explosiones.')}${sw('big', 'Letra grande', 'Textos y botones más grandes.')}${sw('dal', 'Ayuda para daltonismo', 'Suma tramas y formas a los colores.')}${sw('hc', 'Alto contraste', 'Textos secundarios más claros.')}${sw('calm', 'Sin animaciones', 'Quita los movimientos de la interfaz.')}
   <div class="row"><button class="btn gh sm" data-act="fs">⛶ Pantalla completa</button><button class="btn gh sm" data-act="shop" data-arg="theme">🎨 Color de la interfaz</button></div>`,
  idi: () => `<p class="m sm">El juego se reinicia en el idioma nuevo. Tu partida no cambia.</p><div class="langs">${DE.i18n.LANGS.map(l => `<button class="${DE.i18n.lang === l[0] ? 'on' : ''}" data-act="lang" data-arg="${l[0]}" lang="${l[0]}" translate="no">${l[1]}</button>`).join('')}</div><p class="m sm">Todo el juego está traducido. Las traducciones se hicieron con ayuda de una IA y todavía no las revisa una persona nativa: si algo suena raro, cuéntanos.</p>`,
  edu: () => `<p class="m sm">Doc Element es para mayores de 13 años. Para una clase o para jugar en familia, usa el modo educativo.</p>${sw('kids', 'Modo educativo', 'Quita las menciones a drogas, alcohol y tabaco de la temporada 2, cierra El Espejo y sus sustancias y no muestra anuncios. Mismos retos.')}${sw('aula', 'Modo aula', 'Abre todos los niveles y elementos en el equipo del profe.')}
   <div class="row"><button class="btn gh sm" data-act="labAbout">🎓 Herramientas para docentes</button><button class="btn gh sm" data-act="report">⇩ Informe (CSV)</button><button class="btn gh sm" data-act="cards">🃏 Cartas para imprimir</button></div><p class="m sm">El informe anota intentos, pistas y tiempos. Solo se guarda en este equipo.</p>`,
  par: () => `<div class="pst"><span><b>${DE.totalStars(S())}</b> ★ de 3000</span><span><b>${Object.keys(S().prog).length}</b> retos resueltos</span><span><b>${Object.keys(S().el).length}</b> elementos</span></div><p class="m sm">Tu partida es tuya y vive en este equipo. Guárdala en un archivo para pasarla a otro.</p>
   <div class="row"><button class="btn sm" data-act="export">⇩ Guardar en archivo</button><label class="btn sm">⇧ Cargar archivo<input type="file" accept=".json,application/json" id="impF" hidden></label><button class="btn gh sm" data-act="labBak">💾 Copias automáticas</button></div>
   <div class="row">${DE.test ? '<button class="btn gh sm" data-act="diag">🤖 Diagnóstico</button>' : ''}<button class="btn gh sm danger" data-act="reset">Borrar partida</button></div>`
};
function sheet(t) {
  if (t && PG[t]) TAB = t; const same = !!$('#setB'), y = same ? $('#setB').scrollTop : 0;
  K().modal(`<h2 class="mega">Ajustes</h2><div class="setw"><div class="setn">${TABS.map(([k, i, n]) => `<button class="${k === TAB ? 'on' : ''}" data-act="settings" data-arg="${k}"><i>${i}</i><span>${n}</span></button>`).join('')}</div><div class="setb" id="setB">${PG[TAB]()}</div></div>`);
  if (same && !t) $('#setB').scrollTop = y;
  document.querySelectorAll('#setB input[type=range]').forEach(r => r.addEventListener('input', () => { S().set[r.dataset.set] = +r.value; r.nextElementSibling.textContent = r.value; if (r.dataset.set === 'vm') S().set.mus = +r.value ? 1 : 0; if (r.dataset.set === 'vs') S().set.snd = +r.value ? 1 : 0; A().start(); A().volume(); K().save(); }));
  document.querySelectorAll('#setB input[data-set=vs]').forEach(r => r.addEventListener('change', () => K().sfx('ok')));
  const f = $('#impF'); if (f) f.addEventListener('change', e => K().importSave(e.target.files[0]));
}
/* ---------- calidad: cuántos píxeles se dibujan · auto mide la fluidez y baja un escalón si hace falta ---------- */
let lv = 2, acc = 0, n = 0, warm = 0, slow = 0;
const dpr = () => Math.min([2, 1, 1.5, 2][S().set.cal] || 2, S().set.cal ? 9 : [1, 1.5, 2][lv], window.devicePixelRatio || 1);
function meter(dt) { if (S().set.cal || S().set.f30 || dt <= 0 || dt > .6) return; acc += dt; n++; if (acc < 2 || n < 12) return; const ms = acc / n * 1000; acc = 0; n = 0; if (!warm) { warm = 1; return; } // los dos primeros segundos son de carga y no cuentan
  if (ms > 24 && lv > 0) { lv = ms > 45 ? 0 : lv - 1; K().resize(); } else if (ms > 30) slow = 1; }
function apply() { const s = S().set, b = document.body.classList; b.toggle('a-izq', !!s.izq); b.toggle('dal', !!s.dal); if (DE.lab) DE.lab.apply(); DE.tinta.apply(); A().volume(); }
Object.assign(DE.ACTX = DE.ACTX || {}, {
  settings: t => sheet(t), song: x => { A().solo(A().solo_() === x ? '' : x); sheet(); },
  setN: a => { const [k, v] = a.split(','); S().set[k] = +v; K().save(); sheet(); apply(); K().resize(); },
  lang: l => DE.i18n.change(l)
});
DE.set = { sheet, dpr, meter, nivel: () => lv, apply, get slow() { return slow; } };
})();
