/* ============================================================
   DOC ELEMENT · QUÉ IDIOMA (v5.1)
   Decide el idioma antes de que arranque el juego. En el archivo único, las apps y los programas todos los idiomas vienen adentro.
   En la página web cada idioma es un archivo aparte del mismo sitio (DE_IDIOMAS guarda su nombre) y aquí se pide solo el que toca.
   ============================================================ */
'use strict';
window.DE = window.DE || {};
DE.leng = (function () {
const P = window.DE_IDIOMAS || {}, has = l => l === 'es' || !!P[l], Q = new URLSearchParams(location.search);
let l = 'es'; try { l = Q.get('lang') || localStorage.getItem('docelement.idioma') || (Q.has('test') ? 'es' : (navigator.languages || [navigator.language || 'es']).map(x => x.slice(0, 2).toLowerCase()).find(has)) || (has('en') ? 'en' : 'es'); } catch (e) { } if (!has(l)) l = 'es';
const f = /^[a-z]{2}-[0-9a-f]{12}\.js$/.test(P[l]) ? 'idiomas/' + P[l] : ''; // nombre con huella: nunca se mezcla con otra versión
if (f) document.write('<script src="' + f + '"><\/script>'); // se espera a que llegue: los datos se traducen al cargar
return { l, f };
})();
