/* Lector de pantalla y teclado: la ventana de arriba se anuncia con su título, recibe el foco y deja quieto lo de atrás. Al cerrarla, el foco vuelve a donde estaba. */
(function () {
  if (typeof document === 'undefined' || !('inert' in HTMLElement.prototype)) return;
  const LAY = '#cover,#story,.fullov,#ov', live = e => e && e.isConnected && e !== document.body;
  let top = null, back = [], kb = false, due = 0, prev = null;
  const z = e => +getComputedStyle(e).zIndex || 0, vis = e => !e.hidden && e.getClientRects().length > 0;
  function look() {
    due = 0;
    const t = [...document.querySelectorAll(LAY)].filter(e => e.parentNode === document.body && vis(e)).reduce((a, e) => a && z(a) > z(e) ? a : e, null);
    /* solo se aquieta lo que está debajo: la nave y, si hay una ficha abierta, el reto. La ficha nunca: puede abrirse en cualquier momento */
    const app = document.getElementById('app'), sheet = !!t && !t.classList.contains('fullov');
    if (app && app.inert !== !!t) app.inert = !!t;
    document.querySelectorAll('.fullov').forEach(e => { const v = sheet && vis(e); if (e.inert !== v) e.inert = v; });
    if (t) {
      const h = t.querySelector('h1,h2,h3,.mega'), d = t.querySelector('[role=dialog]') || t, n = h && h.textContent.trim();
      if (d === t && !t.hasAttribute('role')) { t.setAttribute('role', 'dialog'); t.setAttribute('aria-modal', 'true'); }
      if (n && d.getAttribute('aria-label') !== n) d.setAttribute('aria-label', n);
      if (!d.hasAttribute('tabindex')) d.tabIndex = -1;
      if (t !== top) back.push(prev);
      if ((t !== top || kb) && !t.contains(document.activeElement)) d.focus({ preventScroll: true });
    } else if (top) { const b = back.filter(live).pop(); back = []; if (b && kb) b.focus({ preventScroll: true }); }
    top = t;
  }
  document.addEventListener('focusin', e => { if (!top) prev = e.target; });
  addEventListener('keydown', () => { kb = true; }, true);
  addEventListener('pointerdown', () => { kb = false; }, true);
  const ask = () => { if (!due) due = setTimeout(look); };
  const go = () => { new MutationObserver(ask).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); ask(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
