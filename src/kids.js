/* ============================================================
   DOC ELEMENT · MODO EDUCATIVO (desde la 4.1; antes «infantil»)
   Ajuste «Modo educativo» (S.set.kids): cambia SOLO textos de la temporada 2 para quitar las referencias
   a drogas recreativas, alcohol, tabaco, resaca, sobredosis y adicción. Las moléculas, las mecánicas, las
   estrellas y la dificultad no cambian, así que las partidas y el bot siguen igual.
   El juego es para mayores de 13 años; este modo sirve para la clase o para jugar en familia.
   DE.kids.apply(on) guarda una copia de cada texto antes de cambiarlo y la restaura al apagarlo.
   ============================================================ */
'use strict';
DE.kids = (function () {
  /* nivel → { campos del nivel, problemas por índice (0–9) con sus campos } */
  const LV = {
    12: { t: 'ENERGÍA Y ALERTA', s: 'Cafeína, chocolate y plantas que se defienden',
      talk: [['doc', 'loco', '¡Necesito café! Mucho café.'], ['eter', 'enojado', 'La cafeína no te da energía: bloquea la señal de cansancio. Mejor duerme bien.']],
      tx: { teo: 'La cafeína y la teobromina se parecen a la adenosina, la molécula que avisa al cerebro que está cansado, y bloquean sus receptores. Muchas plantas fabrican moléculas parecidas para defenderse de los insectos.',
        dato: 'El chocolate tiene teobromina: por eso es peligroso para los perros, que la eliminan muy despacio.',
        fic: 'Le di chocolate a ÉTER. No tiene boca. Me lo devolvió con una lista de sus moléculas.' },
      P: { 4: { t: 'El escudo de la planta', d: 'Una molécula que la planta Nicotiana fabrica para que los insectos no se las coman: un anillo de piridina unido a un anillo de pirrolidina con un metilo.' },
           7: { t: 'Corazón acelerado', d: 'Doc tomó demasiado café.' },
           8: { d: 'Ácido nicotínico: un anillo de piridina con un ácido. Una vitamina que tu cuerpo necesita.' } } },
    13: { t: 'EL HÍGADO Y LOS ANTÍDOTOS', s: 'El laboratorio químico de tu cuerpo',
      talk: [['eter', 'neutral', 'El hígado limpia la sangre de sustancias que el cuerpo no necesita. Veamos cómo.'], ['doc', 'sorpresa', '¿El hígado es un laboratorio químico?'], ['eter', 'feliz', 'El mejor que tienes.']],
      tx: { teo: 'El hígado transforma muchas sustancias en otras más fáciles de eliminar. El etanol (el de los desinfectantes) pasa a acetaldehído y luego a ácido acético, el del vinagre. Muchos antídotos funcionan compitiendo por las mismas enzimas.',
        dato: 'El metanol es venenoso, y el antídoto es una molécula parecida que la enzima del hígado prefiere: así el metanol se elimina sin hacer daño.',
        fic: 'Un robot de limpieza confundió dos frascos. ÉTER: «Por eso todo frasco lleva etiqueta».' },
      P: { 2: { t: 'Malestar químico', d: 'El acetaldehído se acumula en un durmiente.', sc: 'Acetaldehído en sangre · deshidratación' },
           5: { t: 'Medicina de más', d: 'Alguien tomó más medicina de la que debía.', sc: 'Hígado saturado · hay que ayudarlo' },
           6: { t: 'Frasco equivocado', d: 'Un robot sirvió metanol de un frasco sin etiqueta.' },
           7: { d: 'Separa el metanol del etanol por su temperatura de ebullición.' },
           8: { d: 'Dos carbonos y un aldehído (C=O): lo que el hígado fabrica a partir del etanol.' },
           9: { t: 'Hígado agotado', d: 'Muchos durmientes necesitan ayuda a la vez.' } } },
    15: { talk: [['doc', 'sorpresa', '¿Mis emociones son… moléculas?'], ['eter', 'neutral', 'Mensajeros químicos entre neuronas. Las medicinas, la comida, el sueño y la luz del sol los modifican.']],
      tx: { teo: 'Las neuronas se hablan con moléculas: dopamina (motivación), serotonina (ánimo), GABA (freno), adrenalina (alerta) y melatonina (sueño). Algunas medicinas funcionan imitándolas o impidiendo que se reciclen.',
        dato: 'La melatonina se fabrica a partir de la serotonina, y esta a partir del triptófano de los alimentos.',
        fic: 'Seis meses sin sol en la cara oscura del planeta. La tripulación perdió el ritmo. Yo aprendí a fabricar la noche en un frasco.' } },
    20: { t: 'LA NEBULINA', s: 'Una niebla que el universo no conocía',
      talk: [['eter', 'enojado', 'La Nebulina no existe en ninguna base de datos. Es una niebla que confunde las señales del cerebro y cambia todo el tiempo.'], ['doc', 'loco', 'Entonces la venceré con algo que tampoco exista. ¡Mis híbridos!'], ['eter', 'sorpresa', 'Por primera vez, la locura es el plan correcto.']],
      tx: { teo: 'Las neuronas se hablan con mensajeros químicos como la dopamina y la serotonina. Si algo altera esos mensajes, el cuerpo se desequilibra. La medicina ayuda con antídotos, descanso, buena alimentación y, sobre todo, cuidándonos entre todos.',
        dato: 'Dormir bien, comer sano, hacer ejercicio y hablar con alguien de confianza ayudan a que los mensajeros del cerebro funcionen bien.',
        fic: 'La Nebulina es ficción. La vencí con una molécula que nadie había imaginado. ÉTER la bautizó con mi nombre.' },
      P: { 0: { t: 'Primeros casos', d: 'Pasajeros despiertos muy confundidos.', sc: 'Mensajeros químicos alterados' },
           3: { t: 'Temblores', d: 'Los afectados tiemblan y no duermen.' },
           5: { t: 'Cóctel de recuperación' },
           6: { t: 'La niebla vuelve', d: 'La Nebulina vuelve a aparecer en la bodega.', sc: 'Señales del cerebro confundidas' },
           8: { t: 'El taller de la niebla', d: 'Encuentras de dónde salía la Nebulina: hay que neutralizarlo.' },
           9: { d: 'La niebla se concentra en una nube que intenta entrar a todas las cápsulas. Los HÍBRIDOS que inventes hacen el doble de daño: la Nebulina no los reconoce.', sc: 'Niebla sintética desconocida · confunde los mensajeros del cerebro · cambia todo el tiempo' } } }
  };
  const COMP = {
    C2H5OH: 'Al 70 % desnaturaliza las proteínas de bacterias y virus: es el etanol de los desinfectantes de manos.',
    NIC: 'Alcaloide que fabrica la planta Nicotiana para defenderse de los insectos. Es muy tóxico.',
    ACET: 'El hígado convierte el etanol en esta molécula tóxica antes de volverla vinagre.',
    DOPA: 'El mensajero de la motivación y la recompensa: te hace sentir bien cuando logras algo.',
    GABA: 'El freno principal del cerebro: calma las neuronas para que no se aceleren.'
  };
  const RX = { R_ETOX: 'Una enzima del hígado convierte el etanol en acetaldehído.', R_ETHER: 'En 1540 Cordus calentó etanol con ácido sulfúrico y obtuvo éter, el primer anestésico.', R_FERM: 'Las levaduras convierten azúcar en burbujas de gas: así sube el pan.', R_VIN: 'Bacterias acéticas convierten el etanol en vinagre.' };
  const STO = {
    s2i: { 2: ['eter', 'neutral', 'LOS SIETE DURMIENTES', 'Hay siete cápsulas más en la bodega. Quien duerme en ellas está enfermo… y alguien trajo algo consigo: la Nebulina.'],
           4: ['doc', 'loco', 'TEMPORADA 2: FÁRMACOS', 'Medicinas, vitaminas, antídotos. Si aprendo cómo una molécula cambia el cuerpo… aprenderé a curar.'] },
    ending: { 2: ['eter', 'feliz', 'TEMPORADA 2', 'Ya dominas los núcleos. Ahora toca el cuerpo: medicinas, vitaminas y las moléculas que lo cuidan. Niveles 11–20.'] }
  };
  let bk = null;
  function apply(on) {
    if (on && !bk) {
      bk = [];
      const set = (o, k, v) => { if (!o || v === undefined) return; bk.push([o, k, o[k]]); o[k] = DE.i18n.t(v); };
      for (const n in LV) {
        const L = LEVELS[n - 1], o = LV[n]; if (!L) continue;
        ['t', 's', 'talk', 'tx'].forEach(k => set(L, k, o[k]));
        for (const i in o.P) for (const k in o.P[i]) set(L.P[i], k, o.P[i][k]);
      }
      for (const id in COMP) { const r = COMPOUNDS.find(c => c[0] === id); set(r, 5, COMP[id]); set(DB.comp[id], 'desc', COMP[id]); }
      for (const id in RX) set(REACT.rx[id], 'desc', RX[id]);
      for (const k in STO) for (const i in STO[k]) set(STORY[k], i, STO[k][i]);
    } else if (!on && bk) { bk.reverse().forEach(([o, k, v]) => { o[k] = v; }); bk = null; }
  }
  return { apply, on: () => !!bk, LV };
})();
