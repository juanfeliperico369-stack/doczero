/* ============================================================
   DOC ELEMENT · EL ESPEJO (v4): en la Ouroboros se puede crear todo, también lo oscuro
   Pedido del autor: nada está prohibido; al crearlo, la historia muestra lo que esa sustancia le hizo a la gente.
   LÍMITE DE CONTENIDO (no cambiar): aquí solo hay estructuras de enciclopedia armadas como rompecabezas de átomos.
   Nunca rutas, precursores, cantidades ni condiciones reales; por eso ninguna tiene reacción en REACTIONS.
   No se agregan agentes nerviosos ni otras armas químicas modernas, explosivos ni patógenos. En el modo educativo no aparece.
   ============================================================ */
'use strict';
window.DE = window.DE || {};
COMPOUNDS.push(
 ['MORF','C17H19NO3','Morfina','CN1CCC23C4C1CC5=C2C(=C(C=C5)O)OC3C(C=C4)O','neuro3,med2','En un hospital calma el dolor más fuerte. Fuera de él apaga la respiración y crea una dependencia muy dura.','S2'],
 ['COCA','C17H21NO4','Cocaína','COC(=O)C1C(OC(=O)C2=CC=CC=C2)CC3CCC1N3C','neuro3','Bloquea la recogida de dopamina: el cerebro se queda sin freno y después sin alegría propia. Puede parar un corazón joven y sano.','S2'],
 ['THC','C21H30O2','Tetrahidrocannabinol','CCCCCC1=CC(=C2C3C=C(C)CCC3C(C)(C)OC2=C1)O','neuro2,med1','La molécula activa del cannabis. Tiene usos médicos en estudio; en un cerebro que todavía crece afecta la memoria.','S2'],
 ['METN','C10H15N','Metanfetamina','CC(NC)CC1=CC=CC=C1','neuro3,oxi1','Suelta de golpe la dopamina de muchos días. Daña las neuronas que la fabrican: después cuesta sentir cualquier cosa.','S2'],
 ['FOSG','CCl2O','Fosgeno','O=C(Cl)Cl','acid2,oxi1','Gas de la Primera Guerra Mundial: causó la mayoría de las muertes por gas de esa guerra. Olía a heno recién cortado.','S2'],
 ['DDT','C14H9Cl5','DDT','ClC1=CC=C(C=C1)C(C(Cl)(Cl)Cl)C2=CC=C(Cl)C=C2','anti3,eco1','Salvó a millones de personas de la malaria y casi borró a las águilas: adelgazaba la cáscara de sus huevos.','S2'],
 ['TEL','C8H20Pb','Tetraetilo de plomo','CC[Pb](CC)(CC)CC','fuel3','Durante 70 años se mezcló con la gasolina. El plomo del humo afectó la inteligencia de generaciones enteras.','S2']
);
(function () {
/* id → [qué pasó, pregunta, luz (lo que la repara)] */
const M = {
  MORF: ['Un soldado herido durmió por fin sin dolor. Meses después la herida había sanado, pero él seguía pidiendo la ampolla. Ya no buscaba alivio: buscaba no sentir.', '¿Qué dolor se quiere apagar cuando el cuerpo ya no duele?', 'La naloxona ocupa la misma cerradura y devuelve la respiración en minutos. Pedir ayuda a tiempo hace el resto.'],
  COCA: ['La sala se llena de luz: todo es fácil, todo es ahora. Media hora después las mismas paredes son grises, y son grises para siempre un poquito más.', 'Si la alegría viene prestada, ¿quién paga la deuda?', 'El cerebro se recupera: con meses de descanso, compañía y tratamiento, los receptores vuelven.'],
  THC: ['Doc se ríe solo. Luego quiere contarle el chiste a alguien y descubre que no recuerda cómo empezaba.', '¿Qué parte de ti no quisieras olvidar?', 'La memoria mejora al dejarla, y antes si el cerebro terminó de crecer (hacia los 25 años).'],
  METN: ['Tres días sin dormir. Todas las tuercas de la nave están en fila, brillantes, inútiles. Al cuarto día Doc no encuentra una sola razón para levantarse.', '¿Para qué sirve ir tan rápido si no hay a dónde llegar?', 'La recuperación es lenta, de un año o más, y es real. Nadie la hace solo.'],
  FOSG: ['22 de abril de 1915: una nube baja avanza hacia las trincheras de Ypres. Era cloro; el fosgeno llegó meses después. Lo prepararon químicos brillantes, en un laboratorio limpio como este.', 'Un frasco no tiene culpa. ¿Y la mano que lo destapa?', 'Desde 1997 casi todos los países firmaron la Convención sobre las Armas Químicas y destruyeron sus arsenales.'],
  DDT: ['Un pueblo entero deja de enfermar de malaria. Treinta años después, en ese mismo valle, nadie oye pájaros al amanecer.', '¿Se puede hacer daño queriendo ayudar?', 'Rachel Carson lo contó en un libro, «Primavera silenciosa». Se prohibió su uso agrícola y las águilas volvieron.'],
  TEL: ['Los autos suenan suaves como gatos. En las escuelas junto a la autopista, los niños tardan más en aprender a leer. Nadie une las dos noticias durante décadas.', '¿Cuánto vale un motor que no hace ruido?', 'Clair Patterson midió el plomo en el hielo y no se calló. El último país retiró la gasolina con plomo en 2021.'],
  C2H5OH: ['Una copa para brindar por la Tierra. Otra porque la Tierra no contesta. A la tercera, ÉTER apaga las luces sin decir nada.', '¿Bebes para celebrar o para no estar?', 'El mismo etanol limpia heridas y conserva las semillas de la nave. El lugar de una molécula también se elige.'],
  NIC: ['Una planta la inventó para matar insectos. Nosotros la enrollamos en papel y la llamamos calma.', '¿Es calma, o es el final de la ansiedad que ella misma creó?', 'A las 24 horas de dejarla baja el riesgo del corazón. A los diez años, el riesgo de cáncer de pulmón cae a la mitad.'],
  HCN: ['Huele a almendras amargas y detiene cada célula en silencio. Y sin embargo, cinco de estas moléculas juntas forman una letra del ADN.', '¿Cómo puede ser la misma cosa el veneno y la primera letra de la vida?', 'La hidroxocobalamina, prima de la vitamina B12, lo atrapa y lo vuelve inofensivo.'],
  CCl2F2: ['Enfriaba neveras sin quemar ni envenenar a nadie: parecía perfecto. A 25 kilómetros de altura, cada átomo de cloro rompía cien mil moléculas de ozono.', '¿Quién responde por un daño que nadie vio venir?', 'El mundo entero firmó el Protocolo de Montreal en 1987. El agujero de ozono se está cerrando: sí se puede.']
};
const ids = Object.keys(M), k = () => DE.k, has = id => !!M[id] && !(k().S().set.kids);
const seen = id => !!k().S().seen['esp_' + id], n = () => ids.filter(seen).length;
/* lo llama el laboratorio al crear una sustancia por primera vez */
function on(id) { if (!has(id) || seen(id) || k().quiet() || k().MIS() || k().BT()) return false; k().S().seen['esp_' + id] = 1; k().save(); setTimeout(() => scene(id), 900); return true; }
function scene(id) {
  const c = DE.DB.comp[id], [a, q, l] = M[id], S = k().S();
  DE.ui.slides([
    ['eter', 'triste', 'EL ESPEJO · ' + c.name.toUpperCase(), 'La nave no prohíbe nada, Doc. Pero lo que creas te mira de vuelta.'],
    ['doc', 'triste', 'LO QUE PASÓ', a],
    ['dec', 'esp_' + id, 'LA PREGUNTA', q, [['com', 'Deshacerla en átomos', 'Los átomos no guardan rencor: vuelven a la bandeja, listos para ser otra cosa.'], ['sem', 'Guardarla sellada y estudiarla', 'Para reparar algo hay que conocerlo. Queda en la bodega, con tu nombre en la etiqueta.']]],
    ['eter', 'neutral', 'LA LUZ', l]
  ], () => { if (n() === ids.length) k().toast('Completaste El Espejo: ' + ids.length + ' de ' + ids.length, 'ok'); k().hud(); if (S.dec['esp_' + id] === 'com' && S.fr[id]) { S.fr[id].c = 1; } });
}
function sheet() {
  if (k().S().set.kids) return k().toast('El Espejo está cerrado en el modo educativo', 'bad');
  k().modal(`<div class="pag">Bodega · detrás del último estante</div><h2 class="mega">☾ El Espejo</h2><p>En esta nave se puede crear todo, también lo que hizo daño. Ármalo átomo por átomo en el Laboratorio, sin misión activa, y el espejo te cuenta su historia.</p><p class="m sm">${n()} de ${ids.length} reflejos vistos. Aquí solo hay estructuras de enciclopedia: ninguna receta sirve fuera del juego. Si algo de esto te toca de cerca, habla con alguien de confianza o con un profesional de salud: contarlo ayuda.</p>
  <div class="grid">${ids.map(id => { const c = DE.DB.comp[id], s = seen(id); return `<button class="card ${s ? 'mol' : 'off'}" data-act="${s ? 'espVer' : 'recC'}" data-arg="${id}"><span class="k">${s ? '☾ visto' : 'sin crear'}</span><span class="f">${DE.fHTML(c.f)}</span><span class="nm">${DE.esc(c.name)}</span></button>`; }).join('')}</div>`);
}
Object.assign(DE.ACTX = DE.ACTX || {}, { espejo: () => sheet(), espVer: id => { k().closeModal(); scene(id); } });
DE.sombra = { M, DARK: new Set(['MORF', 'COCA', 'THC', 'METN', 'FOSG', 'DDT', 'TEL']), ids, on, scene, sheet, n };
})();
