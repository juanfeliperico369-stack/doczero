/* ============================================================
   DOC ELEMENT · IDIOMAS (v4.1)
   El juego se escribe en español. Un diccionario por idioma (src/idiomas/xx.json) lleva cada texto a su traducción:
   - los datos (niveles, historia, sustancias, elementos) se traducen una vez al cargar: data();
   - la interfaz se traduce al aparecer en pantalla: un observador cambia los textos y las etiquetas;
   - «{}» en una clave es una parte que cambia (un número o un nombre).
   Lo que no esté traducido sale en inglés; si tampoco está, en español. El idioma se guarda aparte de la partida.
   ============================================================ */
'use strict';
window.DE = window.DE || {};
DE.i18n = (function () {
const LANGS = [['es', 'Español', 'es-CO'], ['en', 'English', 'en-US'], ['pt', 'Português', 'pt-BR'], ['fr', 'Français', 'fr-FR'], ['de', 'Deutsch', 'de-DE'], ['it', 'Italiano', 'it-IT'], ['ru', 'Русский', 'ru-RU'], ['zh', '简体中文', 'zh-CN'], ['ja', '日本語', 'ja-JP'], ['ko', '한국어', 'ko-KR']];
const KEY = 'docelement.idioma', PACK = window.DE_IDIOMAS || {}, has = l => l === 'es' || !!PACK[l], Q = new URLSearchParams(location.search);
const LIST = LANGS.filter(l => has(l[0]));
let lang = 'es'; try { lang = Q.get('lang') || localStorage.getItem(KEY) || (Q.has('test') ? 'es' : (navigator.languages || [navigator.language || 'es']).map(l => l.slice(0, 2).toLowerCase()).find(has)) || (has('en') ? 'en' : 'es'); } catch (e) { } if (!has(lang)) lang = 'es';
const M = new Map(), PT = [], miss = new Set(), out = new Set(), memo = new Map();
/* inflate mínimo (RFC 1951): abre el diccionario sin esperar, antes de que arranque el juego */
function inflate(u) {
  let p = 0, b = 0, n = 0, o = new Uint8Array(1 << 20), w = 0; const bits = k => { while (n < k) { b |= u[p++] << n; n += 8; } const v = b & ((1 << k) - 1); b >>>= k; n -= k; return v; };
  const put = c => { if (w === o.length) { const q = new Uint8Array(w * 2); q.set(o); o = q; } o[w++] = c; };
  const tree = L => { const c = new Uint16Array(16), f = new Uint16Array(16), s = new Uint16Array(L.length); L.forEach(l => { c[l]++; }); c[0] = 0; for (let i = 1; i < 16; i++) f[i] = f[i - 1] + c[i - 1]; L.forEach((l, i) => { if (l) s[f[l]++] = i; }); return { c, s }; };
  const sym = t => { let c = 0, f = 0, i = 0; for (let l = 1; l < 16; l++) { c |= bits(1); const k = t.c[l]; if (c - k < f) return t.s[i + c - f]; i += k; f = (f + k) << 1; c <<= 1; } throw Error('idioma'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  for (let last = 0; !last;) {
    last = bits(1); const ty = bits(2); let lt, dt;
    if (!ty) { b = n = 0; let k = u[p] | u[p + 1] << 8; p += 4; while (k--) put(u[p++]); continue; }
    if (ty === 1) { const L = []; for (let i = 0; i < 288; i++) L.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = tree(L); dt = tree(Array(30).fill(5)); }
    else { const a = bits(5) + 257, d = bits(5) + 1, c = bits(4) + 4, C = Array(19).fill(0); [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15].slice(0, c).forEach(i => { C[i] = bits(3); }); const ct = tree(C), L = []; while (L.length < a + d) { const s = sym(ct); if (s < 16) L.push(s); else { const v = s === 16 ? L[L.length - 1] : 0; let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); while (r--) L.push(v); } } lt = tree(L.slice(0, a)); dt = tree(L.slice(a)); }
    for (;;) { let s = sym(lt); if (s < 256) put(s); else if (s === 256) break; else { s -= 257; let l = LB[s] + bits(LX[s]); const q = sym(dt), k = w - DB[q] - bits(DX[q]); for (let i = k; l--; i++) put(o[i]); } }
  }
  return new TextDecoder().decode(o.subarray(0, w));
}
const load = l => inflate(Uint8Array.from(atob(PACK[l]), c => c.charCodeAt(0))).split('\n');
// «{} de {}» solo cuenta cosas (3 de 10): si aceptara letras, partiría nombres como «Cloruro de sodio»
const nz = s => s.replace(/\s+/g, ' ').trim();
if (lang !== 'es') {
  const K0 = load('es'), T = load(lang), E = lang !== 'en' && has('en') && T.includes('') ? load('en') : T; // el inglés solo se abre si falta algo
  K0.forEach((k, i) => { const v = T[i] || E[i]; if (!v) return; if (k.includes('{}')) { const q = k.split('{}'); PT.push([q[0].slice(0, 3), new RegExp('^' + q.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.*?)').replace(/\(\.\*\?\) de \(\.\*\?\)/g, '(\\d+) de (\\d+)') + '$', 's'), v, q[0].length + q.join('').length]); } else M.set(k, v); });
  PT.sort((a, b) => b[3] - a[3]); // primero las más específicas
}
const SUF = /^(ru|zh|ja|ko|de)$/.test(lang);
const CJK = /^(zh|ja)$/.test(lang);
const LET = /[a-záéíóúñü]{2}/i;
/* traduce un texto; conserva los espacios de los lados */
function t(s, deep = 0) {
  if (lang === 'es' || typeof s !== 'string' || !LET.test(s)) return s; const k = nz(s), pre = /^\s*/.exec(s)[0], post = /\s*$/.exec(s)[0]; let v = M.get(k);
  if (v === undefined) { if (!deep && out.has(k)) return s; /* ya está traducido */ v = memo.get(k); if (v === undefined) {
    if (deep < 3) for (const [h, re, tr] of PT) { if (h && !k.startsWith(h)) continue; const m = re.exec(k); if (!m) continue; let i = 1; v = tr.replace(/\{(\d?)\}/g, (_, n) => { const x = m[n ? +n : i++] || ''; return SUF && /^e?s$/.test(x) ? '' : t(x, deep + 1); }); break; } // la «s» del plural no pasa a ruso, chino, japonés, coreano ni alemán
    if (v === undefined && /^[¡¿"«(]*[a-záéíóúñ]/.test(k)) { const c = M.get(k[0].toUpperCase() + k.slice(1)); if (c) v = c[0].toLowerCase() + c.slice(1); } // «forja» por «Forja»
    if (v === undefined && k.length > 3 && k === k.toUpperCase()) { const l = k.toLowerCase(), c = M.get(l[0].toUpperCase() + l.slice(1)) || M.get(l); if (c) v = c.toUpperCase(); } // «CRIOGENIA» por «Criogenia»
    if (v === undefined && deep < 2) { const q = /^([^a-záéíóúñ]{1,3} )(.+)$/i.exec(k), w = q && !/ · /.test(k) ? null : k.split(/(: |, | · )/); // «⚛ Laboratorio», «Ojos: Visor»
      if (!w) { const c = t(q[2], deep + 1); if (c !== q[2]) v = q[1] + c; } else if (w.length > 1 && w.length < 12) { const c = w.map((x, i) => { if (i % 2) return x; let c = t(x, 2); if (c === x) { const d = t('· ' + x, 2); if (d !== '· ' + x) c = d.replace(/^· /, ''); else { const e = /^([^a-záéíóúñ]{1,3} )(.+)$/i.exec(x); if (e) c = e[1] + t(e[2], 2); } } return c; }).join(''); if (c !== k) v = c; }
      for (let i = k.search(/[.!] /); v === undefined && i > 0; i = k.slice(i + 1).search(/[.!] /) < 0 ? -1 : i + 1 + k.slice(i + 1).search(/[.!] /)) { const A1 = k.slice(0, i + 1), B1 = k.slice(i + 2), a1 = t(A1, 2), b1 = t(B1, 2); if (a1 !== A1 && (b1 !== B1 || k[i] === '!') || out.has(A1) && b1 !== B1) v = a1 + ' ' + b1; } }
    if (v === undefined) { if (!deep && !out.has(k)) miss.add(k); v = null; } if (memo.size > 4000) memo.clear(); memo.set(k, v); } }
  if (v == null) return s; if (!deep && out.size < 20000) out.add(nz(v)); return (/^[,.;:!?、。，；：！？)]/.test(v) || CJK && !/^[\w⚡🪙]/.test(v) ? '' : pre) + v + (CJK && !/[\w]$/.test(v) ? '' : post);
}
/* recorre datos y cambia en su sitio los textos que estén en el diccionario (los identificadores no están) */
function walk(o, seen = new Set()) { if (!o || typeof o !== 'object' || seen.has(o)) return o; seen.add(o); for (const k in o) { const v = o[k]; if (typeof v === 'string') { const x = v.length > 1 && M.get(nz(v)); if (x) { o[k] = x; out.add(nz(x)); } } else if (typeof v === 'object') walk(v, seen); } return o; }
function data(...a) { if (lang !== 'es') a.forEach(o => walk(o)); }
/* la interfaz: cada texto nuevo se traduce al entrar en la página */
const ATT = ['aria-label', 'title', 'placeholder', 'alt'], done = new WeakMap();
function node(n) {
  if (n.nodeType === 3) { if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) return; /* tocar un script le cambia la huella y el navegador lo bloquea */ const s = n.nodeValue; if (done.get(n) === s) return; const v = t(s); done.set(n, v); if (v !== s) n.nodeValue = v; return; }
  if (n.nodeType !== 1 || n.translate === false || /^(SCRIPT|STYLE)$/.test(n.nodeName)) return;
  ATT.forEach(a => { const s = n.getAttribute(a); if (s) { const v = t(s); if (v !== s && !M.has(v)) n.setAttribute(a, v); } }); for (let c = n.firstChild; c; c = c.nextSibling) node(c);
}
if (lang !== 'es') { document.documentElement.lang = LANGS.find(l => l[0] === lang)[2]; document.documentElement.classList.add('l-' + lang); new MutationObserver(ms => ms.forEach(m => { if (m.type === 'childList') m.addedNodes.forEach(node); else if (m.type === 'characterData') node(m.target); else { const s = m.target.getAttribute(m.attributeName), v = s && t(s); if (v && v !== s && done.get(m.target) !== v) { done.set(m.target, v); m.target.setAttribute(m.attributeName, v); } } })).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATT }); }
function change(l) { if (!has(l) || l === lang) return; try { localStorage.setItem(KEY, l); } catch (e) { } DE.k.save(true); const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.href); }
return { LANGS: LIST, lang, speech: LANGS.find(l => l[0] === lang)[2], t, data, change, miss, get size() { return M.size + PT.length; } };
})();
