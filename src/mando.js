/* ============================================================
   DOC ELEMENT · CONTROLES (7.2)
   Un mismo gesto hace lo mismo en todas partes: «tomar», «soltar», «volver» y «ayuda».
   - Hoja de controles según dónde estás (F1, ? fuera del laboratorio, o botón Select del mando).
   - Mando en ventanas y menús: la cruceta o la palanca mueven el foco, A acepta, B vuelve, Start abre el menú.
   Diseño completo en docs/CONTROLES.md.
   ============================================================ */
'use strict';
DE.mando = (function () {
const $ = (s, r = document) => r.querySelector(s), t = s => (DE.i18n ? DE.i18n.t(s) : s), esc = DE.esc;
const k = s => s.split(' ').map(x => `<kbd style="display:inline-block;min-width:22px;padding:1px 6px;margin:1px;border:2px solid currentColor;border-bottom-width:4px;border-radius:6px;font:800 12px Cuerpo,system-ui,sans-serif;text-align:center">${esc(x)}</kbd>`).join('');
// [acción, teclado, toque, mando]
const H = {
  nave: ['Nave', [['Caminar', 'W A S D', 'Arrastra el dedo: palanca flotante', 'Palanca izquierda'], ['Usar o hablar', 'E Espacio', 'Toca la puerta o la persona', 'A'], ['Acercar y alejar', '+ −', 'Pellizca', '—'], ['Menú', 'Esc', '☰ arriba', 'Start'], ['La Órbita', 'F2', 'Menú › La Órbita', '—']]],
  lab: ['Laboratorio', [['Poner un átomo', 'Su letra: H C O N…', 'Toca el frasco de la bandeja', 'A sobre el frasco'], ['Unir dos átomos', '—', 'Arrastra de un átomo a otro', '—'], ['Subir el enlace (doble, triple)', '—', 'Toca el enlace', '—'], ['Borrar', 'Supr', 'Mantén pulsado el átomo', 'X'], ['Deshacer', 'Ctrl Z', '↶', '—'], ['Sintetizar', 'Enter', '⚗ Sintetizar', 'A sobre el botón']]],
  bt: ['Batalla', [['Lanzar carta 1 a 4', '1 2 3 4', 'Toca la carta', 'A sobre la carta'], ['Huir', 'Esc', 'Huir', 'B']]],
  orb: ['La Órbita', [['Atrapar el átomo de la red', 'Espacio Enter', 'Toca el átomo', '—'], ['Vaciar la carga', 'X ⌫', '⌫', '—'], ['Concentración', 'F', '🐢', '—'], ['Pausa', 'P', '—', '—'], ['Cerrar', 'Esc', '✕', '—']]],
  gen: ['Siempre', [['Aceptar', 'Enter Espacio', 'Toca', 'A'], ['Volver o cerrar', 'Esc', 'Toca fuera de la ventana', 'B'], ['Moverse entre botones', 'Tab ⇧ Tab', '—', 'Cruceta o palanca'], ['Esta hoja', 'F1', 'Ajustes › Controles', 'Select'], ['Pantalla completa', 'F11', '⛶', '—']]]
};
function ctx() { try { if (DE.orbita && DE.orbita.activa()) return 'orb'; if (DE.ui.BT()) return 'bt'; if (DE.ui.TAB() === 'lab') return 'lab'; } catch (e) { } return 'nave'; }
function hoja() {
  const c = ctx(), order = [c].concat(['nave', 'lab', 'bt', 'orb'].filter(x => x !== c), 'gen');
  const tb = ([n, rows], first) => `<div class="sec-t">${first ? '▸ ' : ''}${esc(t(n))}${first ? ' · ' + esc(t('aquí estás')) : ''}</div><table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:10px"><tr style="opacity:.7;text-align:left"><th>${esc(t('Acción'))}</th><th>⌨ ${esc(t('Teclado'))}</th><th>✋ ${esc(t('Toque'))}</th><th>🎮 ${esc(t('Mando'))}</th></tr>${rows.map(r => `<tr style="border-top:1px solid rgba(255,255,255,.15)"><td><b>${esc(t(r[0]))}</b></td><td>${r[1] === '—' ? '—' : k(t(r[1]))}</td><td>${esc(t(r[2]))}</td><td>${r[3] === '—' ? '—' : k(t(r[3]))}</td></tr>`).join('')}</table>`;
  DE.k.modal(`<div class="pag">${esc(t('Manual de ÉTER'))}</div><h2 class="mega">${esc(t('Controles'))}</h2><p class="m sm">${esc(t('Los mismos cuatro gestos sirven en todo el juego: tomar, soltar, volver y pedir ayuda. Zurdos: Ajustes › Juego.'))}</p>${order.map((x, i) => tb(H[x], i === 0 && x !== 'gen')).join('')}`);
}
/* ---------- mando: foco por dirección en la capa de arriba ---------- */
function capa() { const ov = $('#ov'); if (ov && !ov.hidden) return ov; const f = [...document.querySelectorAll('.fullov')].find(e => !e.hidden && e.offsetParent !== null); if (f) return f; const c = $('#cover'); if (c) return c; return null; }
const focusables = r => [...r.querySelectorAll('button,[data-act],[role=button],a[href],input,select')].filter(e => !e.disabled && e.offsetParent !== null && e.getBoundingClientRect().width > 0);
function mover(dx, dy) {
  const r = capa(); if (!r) return false; const L = focusables(r); if (!L.length) return false; const a = document.activeElement;
  if (!r.contains(a) || !L.includes(a)) { L[0].focus(); return true; }
  const p = a.getBoundingClientRect(), cx = p.left + p.width / 2, cy = p.top + p.height / 2; let best = null, bs = 1e9;
  for (const e of L) { if (e === a) continue; const q = e.getBoundingClientRect(), x = q.left + q.width / 2 - cx, y = q.top + q.height / 2 - cy, along = x * dx + y * dy; if (along <= 4) continue; const s = along + 2.5 * Math.abs(x * dy - y * dx); if (s < bs) { bs = s; best = e; } }
  if (best) { best.focus(); best.scrollIntoView({ block: 'nearest' }); } return true;
}
const prev = {}; let rep = 0;
function poll(ts) {
  try {
    const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean);
    if (g) {
      const b = i => !!(g.buttons[i] && g.buttons[i].pressed), edge = i => b(i) && !prev[i], ax = g.axes[0] || 0, ay = g.axes[1] || 0;
      const dir = b(12) || ay < -.6 ? [0, -1] : b(13) || ay > .6 ? [0, 1] : b(14) || ax < -.6 ? [-1, 0] : b(15) || ax > .6 ? [1, 0] : null;
      if (capa()) {
        if (dir && ts > rep) { mover(dir[0], dir[1]); rep = ts + (prev.d ? 140 : 320); } if (!dir) rep = 0; prev.d = !!dir;
        if (edge(0) && document.activeElement && capa().contains(document.activeElement)) document.activeElement.click();
        if (edge(1)) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      }
      if (edge(9)) { const m = document.querySelector('[data-act="menu"]'); if (m) m.click(); }
      if (edge(8)) hoja();
      for (let i = 0; i < 16; i++) prev[i] = b(i);
    }
  } catch (e) { }
  requestAnimationFrame(poll);
}
addEventListener('gamepadconnected', () => { if (!poll.on) { poll.on = 1; requestAnimationFrame(poll); try { DE.k.toast('🎮 ' + t('Mando conectado: Select muestra los controles')); } catch (e) { } } });
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !DE.k) return;
  if (e.key === 'F1' || (e.key === '?' && ctx() !== 'lab')) { e.preventDefault(); hoja(); }
  else if (e.key === 'F2') { e.preventDefault(); DE.orbita.open(); }
});
return { hoja, ctx };
})();
