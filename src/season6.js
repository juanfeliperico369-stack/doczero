/* ============================================================
   DOC ELEMENT · TEMPORADA 6: GÉNESIS (niveles 51–60) · arco FASE DIOS (51–100)
   El Big Bang en la forja, los superpesados más allá del oganesón, la isla de estabilidad y los
   elementos sin nombre (119–125), la química prebiótica (cianuro de hidrógeno, formamida,
   adenina de Oró, glicolaldehído), el primer gen, la primera célula, la evolución, terraformar
   un planeta y, como jefe final, el falso vacío. Sin sala nueva: reutiliza todas las salas.
   Seguridad: la química prebiótica es histórica y conceptual (Miller, Oró); sin cantidades ni
   procedimientos de laboratorio. La vida artificial es ficción educativa.
   ============================================================ */
'use strict';
TAGS.prebio = ['Prebiótico', '☼'];
(function () {
  const add = (id, t) => { const c = COMPOUNDS.find(c => c[0] === id); if (c) c[4] += ',' + t; };
  [['ADE', 'prebio2'], ['GLY', 'prebio2'], ['RIB', 'prebio2'], ['URA', 'prebio1'], ['CH2O', 'prebio1'], ['NH3', 'prebio1'], ['CH4', 'prebio1'], ['H2O', 'prebio1'], ['GUA', 'prebio1'], ['CYT', 'prebio1']].forEach(([id, t]) => add(id, t));
})();
COMPOUNDS.push(
 ['HCN','HCN','Cianuro de hidrógeno','C#N','prebio3,anti1','Muy tóxico para nosotros, pero abunda en los cometas y en la nube de Titán. Cinco de sus moléculas juntas forman adenina.'],
 ['FORM','CH3NO','Formamida','NC(=O)','prebio3,solv1','La amida más simple. Algunos científicos creen que en charcos calientes de formamida aparecieron las primeras piezas del ARN.'],
 ['GLYAL','C2H4O2','Glicolaldehído','OCC=O','prebio2,bio1','El azúcar más pequeño. Se detectó en una nube de gas cerca del centro de la galaxia y alrededor de una estrella joven.']
);
REACTIONS.push(
 ['R_HCN','Cianuro desde metano','CH4+NH3=HCN+3H2',251,'Metano y amoníaco, con mucha energía (rayos, impactos o calor), forman cianuro de hidrógeno. La industria lo hace con un catalizador de platino.'],
 ['R_FORM','Formamida','HCN+H2O=FORM',-75,'El cianuro de hidrógeno se une con agua y forma formamida, un disolvente de la química prebiótica.'],
 ['R_ORO','Adenina de Oró','5HCN=ADE',-230,'En 1960 Joan Oró obtuvo adenina, una letra del ADN, a partir de cianuro: cinco moléculas de HCN se unen en una.'],
 ['R_FORMOSA','Reacción de la formosa','2CH2O=GLYAL',-60,'Dos formaldehídos se unen en glicolaldehído: el primer paso de una reacción que fabrica azúcares sin células.']
);
DIFF.push(
 {g:1,fail:1,ah:10,bal:0,crit:1,rg:1.6},{g:0,fail:1,ah:10,bal:0,crit:1,rg:1.7},{g:0,fail:1,ah:10,bal:0,crit:1,rg:1.8},{g:0,fail:1,ah:10,bal:0,crit:1,rg:1.9},{g:0,fail:1,ah:10,bal:0,crit:1,rg:2},
 {g:0,fail:1,ah:10,bal:0,crit:1,rg:2},{g:0,fail:1,ah:11,bal:0,crit:1,rg:2},{g:0,fail:1,ah:11,bal:0,crit:1,rg:2.1},{g:0,fail:1,ah:11,bal:0,crit:1,rg:2.1},{g:0,fail:1,ah:12,bal:0,crit:1,rg:2.2}
);
STORY.s6i = [
  ['doc','loco','FASE DIOS','Conozco las reglas del universo. Ahora quiero escribir unas nuevas.'],
  ['eter','enojado','GÉNESIS','Antes de crear un universo tendrás que repetir el nuestro: el Big Bang, los elementos, la vida.'],
  ['eter','neutral','SIN SALA NUEVA','Usarás todas las salas de la nave a la vez. La forja, el reactor, la genética y el cultivo trabajarán juntos.'],
  ['doc','sorpresa','TEMPORADA 6: GÉNESIS','Elementos que nadie ha visto, la sopa primordial, el primer gen y un planeta nuevo.']
];
STORY.s6e = [
  ['eter','sorpresa','EL VACÍO ESTÁ QUIETO','La burbuja del falso vacío se cerró. Nuestro universo sigue en pie… por ahora.'],
  ['doc','feliz','GÉNESIS COMPLETA','Forjé elementos sin nombre, encendí la vida y le di aire a un planeta.'],
  ['eter','neutral','LO QUE SIGUE','Niveles 61–100: especies, universos y tú frente a tu propia creación. La Fase Dios apenas empieza.']
];
(function () {
const g = (mode, x) => Object.assign({ k: 'g', mode }, x);
const o = (mode, x) => Object.assign({ k: 'o', mode }, x);
const e = (mode, x) => Object.assign({ k: 'e', mode }, x);
const ob = (mode, x) => Object.assign({ k: 'o', mode, room: 'obs', ic: '✺' }, x);
LEVELS.push(
{ n:51, t:'GÉNESIS', s:'Los primeros tres minutos', gift:[],
  talk:[['doc','loco','Voy a repetir el Big Bang en la forja.'],['eter','neutral','En los primeros minutos solo se formaron hidrógeno, helio y un poco de litio. Lo demás tardó millones de años.']],
  tx:{ teo:'Hace unos 13 800 millones de años el universo era muy caliente y denso. En sus tres primeros minutos los protones y neutrones se unieron en deuterio, helio y una pizca de litio (nucleosíntesis primordial). Los átomos neutros llegaron 380 000 años después, y su luz todavía nos llega como el fondo cósmico de microondas.',
       dato:'Cerca del 1 % de la estática de los televisores antiguos venía del Big Bang.',
       fic:'Encendí la forja a mil millones de grados durante tres minutos. ÉTER dice que la factura de energía la paga el universo.' },
  P:[
   {k:'f',z:1,a:2,t:'El primer núcleo',d:'Protón + neutrón → deuterio, como en el primer minuto del universo.',r:'p+n',T:90},
   {k:'f',z:2,a:4,t:'Helio primordial',d:'Dos deuterios → helio-4. Una cuarta parte de la masa del universo terminó así.',r:'D+D',T:90},
   ob('ord',{rule:'Del primer instante a hoy',items:['Big Bang','Protones y neutrones','Núcleos de helio','Átomos neutros','Primeras estrellas','Galaxias','Sistema solar','La Tierra'],t:'La línea del tiempo',d:'Ordena las épocas del universo.',T:90}),
   e('esp',{mix:['H','He'],opts:['H','He','Li','Na','Fe'],t:'El gas original',d:'Las nubes más viejas del universo solo tienen dos elementos.',T:90}),
   {k:'f',z:3,a:7,t:'Litio primordial',d:'Helio-4 + deuterio + neutrón: el tercer elemento del universo.',r:'He4+D+n',T:110},
   {k:'b',t:'Radiación de fondo',d:'Un zumbido de microondas llena la nave.',sc:'Microondas a −270 °C · interferencia',w:'shield2,cond1',h:'nrg1',hp:300,T:60,dps:1.6},
   e('orb',{z:2,t:'Helio',d:'Dos electrones en el primer piso: lleno.',T:60}),
   {k:'r',id:'R_H2O',t:'La primera agua',d:'Cuando hubo oxígeno de las estrellas, apareció el agua: 2 H₂ + O₂.',T:120},
   ob('cls',{rule:'¿Se formó en el Big Bang o en las estrellas?',cats:['Big Bang','Estrellas'],items:[['Hidrógeno',0],['Helio',0],['Carbono',1],['Oxígeno',1],['Hierro',1],['Deuterio',0],['Oro',1]],t:'¿De dónde viene?',d:'Clasifica cada elemento según dónde nació.',T:90}),
   {k:'b',boss:1,t:'La singularidad',d:'Un punto infinitamente denso aparece en la forja.',sc:'Densidad infinita · gravedad desbocada',w:'shield2,nrg1',h:'cool1',hp:380,T:90,dps:1.6,ph2:{d:'Se infla de golpe',w:'struct2,cool1',h:'nrg1'}}
  ]},
{ n:52, t:'MÁS ALLÁ DEL URANIO', s:'Los superpesados', gift:[],
  talk:[['eter','neutral','Los elementos más pesados que el uranio se fabrican chocando núcleos en aceleradores. Algunos duran milisegundos.'],['doc','sorpresa','¿Milisegundos? Entonces tengo que ser rápido.']],
  tx:{ teo:'Del 93 al 118, todos los elementos se descubrieron en laboratorios chocando núcleos. Cuanto más pesados, menos duran: los protones se repelen y el núcleo se rompe. El oganesón (118), el último de la tabla, solo se ha visto unas pocas veces y dura menos de un milisegundo.',
       dato:'El seaborgio lleva el nombre de Glenn Seaborg, que estaba vivo cuando se lo pusieron.',
       fic:'Detecté un átomo de copernicio. Lo saludé y ya no estaba.' },
  P:[
   {k:'f',z:104,det:1,t:'Rutherfordio',d:'Uranio-238 + magnesio-24: 104 protones. Vivirá muy poco: basta con detectarlo.',r:'U238+Mg24',T:120},
   {k:'f',z:106,det:1,t:'Seaborgio',d:'Uranio-238 + silicio-28.',r:'U238+Si28',T:120},
   ob('ord',{rule:'Del más liviano al más pesado',items:['Uranio','Plutonio','Einstenio','Rutherfordio','Copernicio','Flerovio','Oganesón'],t:'Fila siete',d:'Ordena estos elementos por número atómico.',T:80}),
   {k:'f',z:110,det:1,t:'Darmstatio',d:'Uranio-238 + argón-36.',r:'U238+Ar36',T:120},
   {k:'b',t:'Fisión espontánea',d:'Un núcleo superpesado se parte en dos dentro de la forja.',sc:'Fragmentos calientes · neutrones libres',w:'shield3,cool1',h:'rad1',hp:320,T:60,dps:1.6},
   {k:'f',z:112,det:1,t:'Copernicio',d:'Uranio-238 + calcio-40.',r:'U238+Ca40',T:120},
   ob('cls',{rule:'¿De dónde sale su nombre?',cats:['Un científico','Un lugar'],items:[['Rutherfordio',0],['Seaborgio',0],['Darmstatio',1],['Copernicio',0],['Nihonio',1],['Moscovio',1],['Oganesón',0],['Teneso',1]],t:'Nombres de la tabla',d:'Clasifica cada nombre.',T:90}),
   {k:'f',z:118,isl:1,t:'Oganesón',d:'Carbono-12 + calcio-40 + uranio-238 + 6 neutrones: 118 protones y 176 neutrones, en la orilla de la isla.',r:'C12+Ca40+U238+6n',T:140},
   {k:'b',t:'Desintegración alfa',d:'Los superpesados escupen núcleos de helio por la cubierta.',sc:'Partículas alfa · cadena de desintegración',w:'shield2,struct1',h:'rad1',hp:320,T:60,dps:1.6},
   {k:'b',boss:1,t:'La fila ocho',d:'Una tabla periódica nueva intenta escribirse sola en el casco.',sc:'Casillas inestables · núcleos que se rompen',w:'shield2,cuant1',h:'rad1',hp:321,T:90,dps:1.6,ph2:{d:'Los núcleos se fisionan en cadena',w:'cool2,shield1',h:'nrg1'}}
  ]},
{ n:53, t:'LA ISLA DE ESTABILIDAD', s:'Más allá de la tabla', gift:[],
  talk:[['eter','neutral','Con unos 184 neutrones, los núcleos superpesados podrían durar mucho más. Es una predicción, nadie lo ha logrado.'],['doc','loco','Yo forjé el Eternio. Puedo forjar sus vecinos.']],
  tx:{ teo:'Los núcleos tienen «números mágicos» de protones y neutrones que los hacen más firmes, como capas llenas. La teoría predice una isla de estabilidad cerca de 114–126 protones y 184 neutrones. Los elementos 119 y 120 son los próximos que los laboratorios intentan crear; mientras tanto se nombran con raíces latinas: ununennio (1-1-9) y unbinilio (1-2-0).',
       dato:'«Ununennio» significa literalmente «uno-uno-nueve».',
       fic:'Le puse nombre provisional a cada elemento. ÉTER me recordó que la IUPAC no acepta «Doctorio».' },
  P:[
   {k:'f',z:119,isl:1,t:'Ununennio (119)',d:'Nitrógeno-14 + calcio-40 + uranio-238 + 5 neutrones: el primer elemento de la fila ocho.',r:'N14+Ca40+U238+5n',T:150},
   e('orb',{z:19,t:'El primo del 119',d:'El 119 estaría debajo del francio, en la columna del potasio: un electrón suelto. Llena el potasio.',T:110}),
   {k:'f',z:120,isl:1,t:'Unbinilio (120)',d:'Neón-20 + argón-36 + uranio-238 + 4 neutrones.',r:'Ne20+Ar36+U238+4n',T:150},
   {k:'b',t:'Núcleo deformado',d:'El 120 vibra como una gota a punto de partirse.',sc:'Núcleo con forma de balón de rugby',w:'shield2,cuant1',h:'nrg1',hp:278,T:60,dps:1.6},
   e('orb',{z:20,t:'El primo del 120',d:'El 120 iría debajo del radio, en la columna del calcio. Llena el calcio.',T:110}),
   {k:'f',z:121,isl:1,t:'Unbiunio (121)',d:'Calcio-40 + flúor-19 + uranio-238 + 2 neutrones: aquí empezaría un bloque nuevo de la tabla.',r:'Ca40+F19+U238+2n',T:150},
   ob('ord',{rule:'Números mágicos de neutrones, de menor a mayor',items:['2','8','20','28','50','82','126','184'],t:'Capas llenas',d:'Ordena los números mágicos (el 184 es la predicción de la isla).',T:90}),
   {k:'f',z:122,isl:1,t:'Unbibio (122)',d:'Deuterio + cobre-63 + uranio-238.',r:'D+Cu63+U238',T:150},
   {k:'b',t:'Vida media en cuenta regresiva',d:'Los relojes de la forja marcan microsegundos.',sc:'Desintegración en cadena',w:'shield3,cool1',h:'rad1',hp:330,T:60,dps:1.6},
   {k:'b',boss:1,t:'El mar de inestabilidad',d:'Una ola de núcleos rotos rodea la isla.',sc:'Fisión por todas partes',w:'shield2,cool1,cuant1',h:'rad1',hp:310,T:90,dps:1.6,ph2:{d:'La ola se calienta',w:'cool2,shield1',h:'fuel1'}}
  ]},
{ n:54, t:'ELEMENTOS SIN NOMBRE', s:'Hasta el Eternio', gift:[],
  talk:[['doc','feliz','Del 123 al 126 de un tirón.'],['eter','neutral','Y después, el límite: más allá de unos 137 protones ningún modelo sabe qué pasa.']],
  tx:{ teo:'Para elementos muy pesados, los electrones internos se mueven casi a la velocidad de la luz y la química cambia: el oro es amarillo y el mercurio líquido por efectos relativistas. Cerca de 137 protones, la ecuación de Dirac para el átomo deja de funcionar en su forma simple. Por eso algunos llaman a ese número el «límite de Feynman».',
       dato:'Sin la relatividad, el oro sería plateado como casi todos los metales.',
       fic:'Intenté forjar el 138. La forja escribió en pantalla: «no». Solo «no».' },
  P:[
   {k:'f',z:123,isl:1,t:'Unbitrio (123)',d:'Deuterio + uranio-238 + zinc-64.',r:'D+U238+Zn64',T:160},
   ob('cls',{rule:'¿Real o predicción?',cats:['Ya se observó','Solo predicción'],items:[['Oganesón (118)',0],['Flerovio (114)',0],['Elemento 119',1],['Elemento 120',1],['Isla de estabilidad',1],['Copernicio (112)',0]],t:'Lo comprobado',d:'Clasifica qué se ha visto en un laboratorio y qué todavía no.',T:90}),
   {k:'f',z:124,isl:1,t:'Unbicuadio (124)',d:'Litio-7 + cobre-63 + uranio-238.',r:'Li7+Cu63+U238',T:160},
   {k:'b',t:'Electrones relativistas',d:'Los electrones internos del 124 van casi a la velocidad de la luz.',sc:'Química distorsionada',w:'cuant2,shield1',h:'nrg1',hp:255,T:60,dps:1.6},
   {k:'f',z:125,isl:1,t:'Unbipentio (125)',d:'Litio-7 + uranio-238 + zinc-64.',r:'Li7+U238+Zn64',T:160},
   e('esp',{mix:['Hg'],opts:['Hg','Na','Ne','Cu'],t:'El metal relativista',d:'Es líquido por la relatividad, y su luz llena los tubos fluorescentes.',T:80}),
   {k:'f',z:126,isl:1,t:'Eternio otra vez',d:'Plomo-204 + rutenio-102 + 4 neutrones: vuelve a forjar tu elemento, ahora con sus vecinos.',r:'Pb204+Ru102+4n',T:160},
   ob('ord',{rule:'De menor a mayor número de protones',items:['Oro (79)','Uranio (92)','Oganesón (118)','Ununennio (119)','Eternio (126)','Límite de Feynman (137)'],t:'El borde de la tabla',d:'Ordena hasta el límite.',T:80}),
   {k:'b',t:'Límite de Feynman',d:'Algo intenta forjar el 138 en tu forja.',sc:'Ecuaciones rotas · vacío inestable',w:'cuant2,shield1',h:'nrg2',hp:264,T:60,dps:1.6},
   {k:'b',boss:1,t:'El elemento imposible',d:'Un núcleo con 140 protones aparece y desaparece en la forja.',sc:'Z = 140 · no debería existir',w:'shield2,cuant2',h:'nrg1',hp:400,T:90,dps:1.6,ph2:{d:'Arrastra electrones del vacío',w:'cond2,shield1',h:'nrg1'}}
  ]},
{ n:55, t:'SOPA PRIMORDIAL', s:'La química antes de la vida', gift:[],
  talk:[['eter','neutral','En 1953 Miller y Urey pusieron agua, metano, amoníaco e hidrógeno en un frasco con chispas. Salieron aminoácidos.'],['doc','loco','¡Vida desde gases! Solo me falta la chispa.']],
  tx:{ teo:'La química prebiótica estudia cómo moléculas simples pudieron formar las piezas de la vida sin células. Con energía (rayos, volcanes, luz ultravioleta o impactos), el metano y el amoníaco forman cianuro de hidrógeno; el cianuro forma adenina y aminoácidos, y el formaldehído forma azúcares. Nadie sabe todavía cómo esas piezas se volvieron vida.',
       dato:'En el meteorito de Murchison, que cayó en 1969, se han encontrado decenas de aminoácidos.',
       fic:'Puse un rayo en un frasco de gases. ÉTER apagó la alarma de incendios por tercera vez.' },
  P:[
   {k:'m',id:'HCN',t:'Cianuro de hidrógeno',d:'Un carbono con un triple enlace a un nitrógeno y un hidrógeno. Tóxico: solo se estudia.',T:120},
   {k:'r',id:'R_HCN',t:'Rayo en la atmósfera',d:'Metano + amoníaco → cianuro de hidrógeno + 3 H₂. Cuesta mucha energía.',T:160},
   {k:'m',id:'FORM',t:'Formamida',d:'Un carbono con doble enlace a oxígeno, unido a un NH₂ y a un hidrógeno.',T:150},
   {k:'r',id:'R_FORM',t:'Charco de formamida',d:'Cianuro de hidrógeno + agua → formamida.',T:140},
   {k:'b',t:'Tormenta eléctrica primitiva',d:'Rayos caen sobre el tanque de gases de la bodega.',sc:'Descargas · gases calientes',w:'seal2,inert1',h:'cond1',hp:320,T:60,dps:1.6},
   {k:'r',id:'R_ORO',t:'Adenina de Oró',d:'Cinco cianuros de hidrógeno → una adenina, una letra del ADN.',T:170},
   {k:'m',id:'GLYAL',t:'Azúcar del espacio',d:'Glicolaldehído: dos carbonos, un alcohol y un aldehído.',T:140},
   {k:'r',id:'R_FORMOSA',t:'Reacción de la formosa',d:'Dos formaldehídos → glicolaldehído, sin enzimas.',T:150},
   ob('cls',{rule:'¿Pieza de la vida o gas del frasco de Miller?',cats:['Gas del frasco','Pieza de la vida'],items:[['Metano',0],['Amoníaco',0],['Hidrógeno',0],['Agua',0],['Glicina',1],['Adenina',1],['Ribosa',1]],t:'El frasco de Miller',d:'Clasifica lo que entró y lo que salió.',T:90}),
   {k:'b',boss:1,t:'La sopa que hierve',d:'El caldo primordial de la bodega se descontrola.',sc:'Reacciones al azar · espuma tóxica',w:'prebio2,cool1',h:'acid1',hp:249,T:90,dps:1.6,ph2:{d:'Ahora libera cianuro',w:'antid2,seal1',h:'prebio1'}}
  ]},
{ n:56, t:'EL PRIMER GEN', s:'El mundo de ARN', gift:[],
  talk:[['eter','neutral','Antes que el ADN y las proteínas pudo existir un mundo de ARN: una molécula que guarda información y además trabaja.'],['doc','sorpresa','¿Una molécula que es libro y obrero a la vez?']],
  tx:{ teo:'La hipótesis del mundo de ARN propone que las primeras formas de vida usaban ARN para todo: guardar genes y acelerar reacciones (ribozimas). Hoy el ribosoma, la fábrica de proteínas de todas las células, sigue siendo en el fondo una máquina de ARN.',
       dato:'El corazón del ribosoma es ARN, no proteína: un fósil vivo del mundo de ARN.',
       fic:'Escribí mi primer gen. Decía AUG-GGC-UAA. ÉTER: «Una proteína de un aminoácido. Genial, Doc».' },
  P:[
   {k:'m',id:'RIB',t:'Ribosa',d:'El azúcar del ARN: cinco carbonos en un anillo.',T:240},
   g('rna',{n:12,t:'Copia de ARN',d:'Copia el ADN a ARN: A→U, T→A, G→C, C→G.',T:70}),
   {k:'m',id:'URA',t:'Uracilo',d:'La letra que el ARN usa en lugar de la timina.',T:220},
   g('trad',{mrna:'AUGGCUGGAUUCUAA',t:'Mi primera proteína',d:'Traduce cada codón a su aminoácido y termina con FIN.',T:90}),
   {k:'b',t:'Error de copia',d:'Una ribozima copia mal su propio gen.',sc:'Letras cambiadas · copias defectuosas',w:'gen2,bio1',h:'nrg1',hp:320,T:60,dps:1.6},
   g('fix',{ref:'ATGCCGTTAGGC',pat:'ATGCCGTAAGGC',t:'Mutación sin sentido',d:'Una letra cambiada convirtió un codón en FIN antes de tiempo. Corrígela.',T:90}),
   g('pair',{n:16,t:'Doble hebra',d:'Completa la hebra complementaria de ADN.',T:80}),
   g('trad',{mrna:'AUGUGGAAACACUGA',t:'Proteína del Doc',d:'Otra proteína corta. Termina con FIN.',T:100}),
   {k:'b',t:'Parásito molecular',d:'Un ARN corto se copia más rápido que tu gen y lo desplaza.',sc:'Copias cortas · competencia',w:'gen2,anti1',h:'bio1',hp:215,T:60,dps:1.6},
   {k:'b',boss:1,t:'La ribozima rebelde',d:'Una molécula de ARN corta todos los genes de la bodega.',sc:'Corta y pega al azar',w:'gen2,inm1',h:'nrg1',hp:329,T:90,dps:1.6,ph2:{d:'Se copia a sí misma',w:'anti2,gen1',h:'bio1'}}
  ]},
{ n:57, t:'LA PRIMERA CÉLULA', s:'Una pared para la vida', gift:[],
  talk:[['doc','loco','Tengo genes. Ahora necesito una bolsa donde guardarlos.'],['eter','neutral','Las grasas en agua forman burbujas solas. Ahí empezó la célula.']],
  tx:{ teo:'Las moléculas con una punta que ama el agua y otra que la evita forman membranas en forma de burbuja por sí solas. Una burbuja con genes adentro puede crecer, dividirse y heredar: una protocélula. Todos los seres vivos descienden de un antepasado común, LUCA, que vivió hace más de 3500 millones de años.',
       dato:'Cada célula de tu cuerpo tiene una membrana de apenas 5 millonésimas de milímetro de grosor.',
       fic:'Hice una burbuja de jabón con un gen adentro. Se reventó. ÉTER dice que fue mi primer fracaso evolutivo.' },
  P:[
   {k:'m',id:'GLYC',t:'Glicerol',d:'La columna de las grasas de la membrana.',T:200},
   o('cel',{cel:'bact',q:['mem','adn','rib'],t:'La célula mínima',d:'Lo indispensable: una membrana, el ADN y los ribosomas.',T:80}),
   o('ord',{rule:'De lo más simple a lo más complejo',items:['Moléculas sueltas','Burbuja de grasa','Protocélula con genes','Bacteria','Célula con núcleo','Organismo de muchas células'],t:'Escalones de la vida',d:'Ordena los pasos.',T:90}),
   {k:'b',t:'Membrana rota',d:'Las burbujas de la bodega se revientan.',sc:'Fuga de contenido celular',w:'seal2,bio1',h:'org1',hp:330,T:60,dps:1.6},
   o('cls',{rule:'¿Está vivo?',cats:['Vivo','No vivo','En el límite'],items:[['Bacteria',0],['Levadura',0],['Cristal de sal',1],['Virus',2],['Fuego',1],['Árbol',0],['Burbuja con ARN',2]],t:'¿Qué es la vida?',d:'Clasifica cada cosa.',T:100}),
   o('cel',{cel:'virus',q:['cap','gen'],t:'El que no es célula',d:'Un virus no tiene membrana propia ni ribosomas.',T:70}),
   {k:'r',id:'R_FERM',t:'La energía más antigua',d:'La fermentación, sin oxígeno, es de las formas más viejas de obtener energía.',T:150},
   o('cel',{cel:'animal',q:['nuc','mit'],t:'La célula con núcleo',d:'Mucho después llegaron el núcleo y la mitocondria.',T:80}),
   {k:'b',t:'Cambio de salinidad',d:'El agua de la bodega se vuelve muy salada.',sc:'Las células se arrugan',w:'solv2,bio1',h:'salt1',hp:278,T:60,dps:1.6},
   {k:'b',boss:1,t:'La burbuja devoradora',d:'Una protocélula gigante se traga a las demás.',sc:'Membrana que crece sin parar',w:'anti2,seal1',h:'bio1',hp:241,T:90,dps:1.6,ph2:{d:'Se divide en dos',w:'inm2,anti1',h:'bio1'}}
  ]},
{ n:58, t:'EVOLUCIÓN', s:'Copias imperfectas', gift:[],
  talk:[['eter','neutral','Una copia imperfecta, mucho tiempo y un ambiente que elige: eso es la evolución.'],['doc','feliz','Cada error de copia es un intento nuevo.']],
  tx:{ teo:'Los seres vivos se copian con pequeños errores (mutaciones). En cada ambiente, los que tienen variantes útiles dejan más descendientes: es la selección natural. Con millones de años, las diferencias se acumulan y aparecen especies nuevas. Las bacterias que resisten antibióticos son evolución que ocurre ante nuestros ojos.',
       dato:'Compartes cerca del 60 % de tus genes con un plátano, aunque no te parezcas en nada a él.',
       fic:'Hice evolucionar un microbio durante mil generaciones en la bodega. Ahora odia a ÉTER.' },
  P:[
   o('ord',{rule:'Del más antiguo al más reciente',items:['Primeras células','Fotosíntesis con oxígeno','Células con núcleo','Animales de muchas células','Plantas en tierra firme','Dinosaurios','Mamíferos grandes','Seres humanos'],t:'El árbol del tiempo',d:'Ordena la historia de la vida.',T:100}),
   g('fix',{ref:'ATGAAATTTGGG',pat:'ATGAAGTTTGGG',tgt:'ATGAAGTTTGGC',t:'Una mutación útil',d:'Lleva el gen hacia la variante del objetivo.',T:90}),
   {k:'b',mut:10,t:'Microbio cambiante',d:'Su debilidad cambia cada 10 s.',sc:'Mutaciones rápidas',w:'anti2,inm1',h:'bio1',hp:270,T:60,dps:1.6,ph2:{d:'Cambió otra vez',w:'gen2,anti1',h:'bio1'}},
   o('cls',{rule:'¿Qué es?',cats:['Mutación','Selección','Herencia'],items:[['Un error al copiar el ADN',0],['Los mejor adaptados dejan más hijos',1],['Los hijos se parecen a los padres',2],['Una letra cambiada en un gen',0],['El ambiente elige',1],['Los genes pasan de una generación a otra',2]],t:'Las tres piezas',d:'Clasifica cada frase.',T:100}),
   o('epi',{map:['.........','....X....','.........','.#.....#.'],per:2,save:27,sol:'12,22,15,23,2,6',t:'Frenar la mutante',d:'Una variante resistente se expande. Protege casillas para frenarla.',T:90}),
   {k:'b',t:'Resistencia',d:'La bacteria ya no responde a lo de siempre.',sc:'Variantes resistentes',w:'anti3,inm1',h:'bio1',hp:330,T:60,dps:1.6},
   g('trad',{mrna:'AUGCCCGAAGUUUAG',t:'La proteína mutante',d:'Traduce la versión nueva del gen.',T:100}),
   o('ord',{rule:'Cómo nace una especie',items:['Una población','Una barrera la separa','Cada grupo muta distinto','El ambiente elige distinto','Ya no pueden cruzarse','Dos especies'],t:'Especiación',d:'Ordena los pasos.',T:90}),
   {k:'b',t:'Superplaga',d:'Una especie nueva de pulgón invade el invernadero.',sc:'Insecto adaptado · sin enemigos',w:'eco2,bio1',h:'nrg1',hp:303,T:60,dps:1.6},
   {k:'b',boss:1,mut:12,fat:2,t:'La especie perfecta',d:'Un organismo de la bodega se adapta a todo lo que le lanzas. Varía.',sc:'Evolución acelerada (ficción)',w:'anti3,inm1',h:'nrg1',hp:300,T:90,dps:1.6,ph2:{d:'Ahora se adapta el doble',w:'inm2,anti2',h:'nrg1'}}
  ]},
{ n:59, t:'TERRAFORMAR', s:'Un planeta con aire', gift:[],
  talk:[['doc','loco','Encontré un planeta rojo y seco. Le voy a dar aire, agua y suelo.'],['eter','neutral','Terraformar tomaría siglos en la vida real. Aquí tienes diez problemas.']],
  tx:{ teo:'Terraformar es transformar un planeta para que sea habitable: calentarlo, darle una atmósfera con oxígeno y agua líquida. Es una idea de ciencia ficción, pero ya hay experimentos reales: el instrumento MOXIE fabricó oxígeno a partir del CO₂ de Marte en 2021, y las plantas y algas son las mejores fábricas de oxígeno que conocemos.',
       dato:'Casi todo el oxígeno que respiras lo fabricaron algas y plantas durante cientos de millones de años.',
       fic:'Bauticé el planeta «Doctoria». ÉTER lo registró como «Planeta 7».' },
  P:[
   e('esp',{mix:['O','Na'],opts:['O','Na','H','Hg','Ne'],t:'Atmósfera ajena',d:'La luz que atraviesa su aire muestra dos elementos.',T:100}),
   {k:'r',id:'R_ELEC',t:'Oxígeno de emergencia',d:'Electrólisis del hielo del polo: agua → hidrógeno + oxígeno.',T:140},
   {k:'r',id:'R_FOTO',t:'Algas en el cráter',d:'Fotosíntesis: 6 CO₂ + 6 H₂O → glucosa + 6 O₂.',T:170},
   {k:'b',t:'Tormenta de polvo',d:'Polvo rojo cubre los paneles solares.',sc:'Paneles sin luz · frío',w:'nrg2,seal1',h:'cool1',hp:330,T:60,dps:1.6},
   {k:'r',id:'R_HABER',t:'Fertilizante para el suelo',d:'Nitrógeno + hidrógeno → amoníaco para las primeras plantas.',T:150},
   ob('cls',{rule:'¿Ayuda o estorba para respirar allí?',cats:['Ayuda','Estorba'],items:[['Oxígeno',0],['Nitrógeno',0],['Agua líquida',0],['Exceso de CO₂',1],['Polvo tóxico',1],['Capa de ozono',0],['Radiación solar sin filtro',1]],t:'Aire respirable',d:'Clasifica cada factor.',T:90}),
   {k:'r',id:'R_METG',t:'Combustible local',d:'Sabatier: CO₂ + 4 H₂ → metano + agua, combustible para volver a casa.',T:160},
   {k:'s',n:6,mix:['CO2','N2','O2','H2O','CH4','NH3'],t:'Separar la atmósfera',d:'Seis gases licuados del planeta, mezclados.',T:190},
   {k:'b',t:'Frío extremo',d:'De noche el planeta baja a −90 °C.',sc:'Agua congelada · equipos rotos',w:'fuel2,nrg1',h:'cool2',hp:330,T:60,dps:1.6},
   {k:'b',boss:1,t:'El planeta que se resiste',d:'Volcanes, polvo y frío a la vez.',sc:'Atmósfera tóxica · temperatura inestable',w:'eco2,nrg1',h:'cool1',hp:310,T:90,dps:1.6,ph2:{d:'Erupción de azufre',w:'base2,seal1',h:'acid1'}}
  ]},
{ n:60, t:'EL FALSO VACÍO', s:'El fin de la primera génesis', gift:[],
  talk:[['eter','enojado','El vacío de nuestro universo podría no ser el más estable. Si una burbuja de vacío «verdadero» aparece, se expandiría a la velocidad de la luz.'],['doc','sorpresa','¿Y qué hago?'],['eter','neutral','Lo que siempre haces: química. Mucha y variada.']],
  tx:{ teo:'En física, el vacío no es «nada»: tiene campos y energía. Algunos cálculos con la masa del bosón de Higgs sugieren que nuestro vacío podría ser metaestable, como agua sobreenfriada que aún no se congela. Si es así, el cambio tomaría muchísimo más tiempo que la edad actual del universo. Es física teórica, no una amenaza real.',
       dato:'El bosón de Higgs se descubrió en 2012 en el CERN, casi 50 años después de predecirse.',
       fic:'Pregunté qué pasaría si el vacío cambiara. ÉTER respondió: «Nada. Ya no habría nadie para notarlo».' },
  P:[
   {k:'b',t:'Burbuja de vacío',d:'Una esfera brillante aparece en la bodega.',sc:'Leyes físicas distintas adentro',w:'shield2,cuant1',h:'nrg1',hp:248,T:60,dps:1.6},
   {k:'f',z:120,isl:1,t:'Ancla nuclear',d:'Forja de nuevo el unbinilio para estabilizar la forja.',r:'Ne20+Ar36+U238+4n',T:150},
   e('orb',{z:36,t:'Capas cerradas',d:'El kriptón: el átomo más tranquilo de tu tesis.',T:170}),
   {k:'r',id:'R_ORO',t:'Las letras de la vida',d:'Salva la adenina: cinco cianuros → adenina.',T:160},
   {k:'b',fat:2,t:'Higgs inestable',d:'La masa de todo cambia por momentos.',sc:'Masas que suben y bajan',w:'cuant2,struct1',h:'nrg1',hp:253,T:60,dps:1.6},
   g('trad',{mrna:'AUGGAAAACUAA',t:'El gen que no se rinde',d:'Traduce el último gen antes de la tormenta.',T:90}),
   {k:'s',n:8,mix:['HCN','FORM','GLYAL','ADE','RIB','URA','GLY','GLYC'],t:'Salvar la sopa',d:'Ocho moléculas de la génesis, mezcladas.',T:230},
   ob('ord',{rule:'De lo más pequeño a lo más grande',items:['Quark','Protón','Núcleo de Eternio','Átomo','Molécula de ADN','Célula','Planeta','Galaxia','Universo observable'],t:'Todo lo que creaste',d:'Ordena las escalas de la creación.',T:100}),
   {k:'b',mut:10,t:'Constantes que cambian',d:'Las reglas de la química cambian cada 10 s.',sc:'Leyes inestables',w:'cuant2,shield1',h:'nrg1',hp:320,T:60,dps:1.6,ph2:{d:'Cambian otra vez',w:'struct2,cond1',h:'nrg1'}},
   {k:'b',boss:1,fat:2,mut:12,t:'EL FALSO VACÍO',d:'La burbuja crece hacia la nave. Varía tus moléculas: recuerda lo que lanzas y cambia de debilidad cada 12 s.',sc:'Vacío verdadero (física teórica)',w:'shield2,cuant2,nrg1',h:'cool1',hp:300,T:90,dps:1.6,ph2:{d:'Arrastra la luz hacia adentro',w:'luz2,struct1',h:'nrg1'}}
  ]}
);
})();
