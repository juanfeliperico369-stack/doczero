/* ============================================================
   DOC ELEMENT · MODO FAMILIA (v3.5, las dos ediciones)
   Ajuste «👪 Modo familia» (S.set.fam): cambia los textos que hablan de alcohol, tabaco y drogas
   por versiones para niños pequeños, y reemplaza la síntesis de nicotina por la del GABA.
   No toca la mecánica, la dificultad ni el guardado: solo intercambia textos (y un id de compuesto
   con los mismos elementos). Se puede activar y desactivar en cualquier momento.
   DE.fam.sync(on) aplica o deshace los cambios; es idempotente (ui.js la llama en hud()).
   DE.fam.check() devuelve los cambios cuyo destino ya no existe (lo usa test.js).
   ============================================================ */
'use strict';
(function () {
const lv = n => LEVELS.find(l => l.n === n);
const comp = id => COMPOUNDS.find(c => c[0] === id);
// [descripción, () => [objeto, campo], valor en modo familia]
const CH = [
  ['s2i: aviso', () => [STORY.s2i[STORY.s2i.length - 1], 3], 'Medicinas, venenos y antídotos. Si aprendo cómo una molécula cambia el cuerpo… aprenderé a curar.'],
  ['12: subtítulo', () => [lv(12), 's'], 'Cafeína, chocolate… y tu cerebro'],
  ['12: teoría', () => [lv(12).tx, 'teo'], 'La cafeína y la teobromina se parecen a la adenosina, la molécula que avisa al cerebro que está cansado, y bloquean sus receptores. Por eso, después de mucho café o chocolate, cuesta dormir.'],
  ['12: ficción', () => [lv(12).tx, 'fic'], 'Tomé cinco tazas de café para trabajar toda la noche. A las tres de la mañana estaba contando átomos en el techo.'],
  ['12-5: id', () => [lv(12).P[4], 'id'], 'GABA'],
  ['12-5: título', () => [lv(12).P[4], 't'], 'GABA: el freno'],
  ['12-5: texto', () => [lv(12).P[4], 'd'], 'Cuatro carbonos con un amino en una punta y un ácido en la otra: lo contrario de un estimulante.'],
  ['12-9: texto', () => [lv(12).P[8], 'd'], 'Ácido nicotínico: un anillo de piridina con un ácido. Es una vitamina que está en la carne, el pescado y el maní.'],
  ['13: título', () => [lv(13), 't'], 'VENENOS Y ANTÍDOTOS'],
  ['13: charla', () => [lv(13).talk[0], 2], 'Tu hígado limpia la sangre de sustancias tóxicas. Veamos cómo trabaja.'],
  ['13: teoría', () => [lv(13).tx, 'teo'], 'El hígado transforma las sustancias tóxicas en otras más fáciles de eliminar, paso a paso, con enzimas. Si llega más veneno del que puede procesar, se acumula. Muchos antídotos funcionan compitiendo por las mismas enzimas.'],
  ['13: dato', () => [lv(13).tx, 'dato'], 'Los médicos tratan las intoxicaciones con metanol usando un antídoto que ocupa la enzima del hígado: así el metanol se elimina sin volverse veneno.'],
  ['13: ficción', () => [lv(13).tx, 'fic'], 'Un durmiente usó un combustible mal etiquetado para limpiar su cápsula. Era metanol. ÉTER: «La química sin conocimiento es una ruleta».'],
  ['13-3: título', () => [lv(13).P[2], 't'], 'Vapores tóxicos'],
  ['13-3: texto', () => [lv(13).P[2], 'd'], 'Un durmiente respiró vapores de un tanque mal cerrado.'],
  ['13-3: escáner', () => [lv(13).P[2], 'sc'], 'Acetaldehído en sangre · dolor de cabeza'],
  ['13-7: texto', () => [lv(13).P[6], 'd'], 'El combustible de la lámpara era metanol: visión borrosa.'],
  ['13-8: texto', () => [lv(13).P[7], 'd'], 'Separa el metanol del etanol: cada uno hierve a su propia temperatura.'],
  ['13-9: texto', () => [lv(13).P[8], 'd'], 'Dos carbonos y un aldehído (C=O). Una molécula tóxica que el hígado transforma.'],
  ['15: charla', () => [lv(15).talk[1], 2], 'Mensajeros químicos entre neuronas. Las medicinas, la comida y la luz del sol los modifican.'],
  ['15: teoría', () => [lv(15).tx, 'teo'], 'Las neuronas se hablan con moléculas: dopamina (motivación), serotonina (ánimo), GABA (freno), adrenalina (alerta) y melatonina (sueño). Muchas medicinas funcionan imitándolas o ayudando a que duren más.'],
  ['NIC: descripción', () => [comp('NIC'), 5], 'Alcaloide del tabaco. Las plantas la fabrican para defenderse de los insectos.'],
  ['ACET: descripción', () => [comp('ACET'), 5], 'Una molécula tóxica que el hígado transforma en ácido acético, el del vinagre.'],
  ['DOPA: descripción', () => [comp('DOPA'), 5], 'El mensajero de la motivación y la recompensa.'],
  ['GABA: descripción', () => [comp('GABA'), 5], 'El freno principal del cerebro. Muchos calmantes actúan sobre sus receptores.']
];
const ORIG = new Map(); let ON = false;
function target(c) { try { const r = c[1](); return r && r[0] && r[1] in r[0] ? r : null; } catch (e) { return null; } }
function sync(on) {
  on = !!on; if (on === ON) return ON;
  CH.forEach((c, i) => { const r = target(c); if (!r) return; if (on) { ORIG.set(i, r[0][r[1]]); r[0][r[1]] = c[2]; } else if (ORIG.has(i)) r[0][r[1]] = ORIG.get(i); });
  if (DE.DB && DE.buildDB && DE.DB.comp && DE.DB.comp.NIC) ['NIC', 'ACET', 'DOPA', 'GABA'].forEach(id => { const row = comp(id); if (row && DE.DB.comp[id]) DE.DB.comp[id].desc = row[5]; });
  ON = on; return ON;
}
function check() { return CH.filter(c => !target(c)).map(c => 'Modo familia: no existe ' + c[0]); }
window.DE = window.DE || {}; DE.fam = { sync, check, get on() { return ON; }, n: CH.length };
})();
