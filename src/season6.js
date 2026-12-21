/* ============================================================
   DOC ELEMENT · TEMPORADA 6: GÉNESIS (niveles 51–60) · primera parte de la FASE DIOS (51–100)
   Del Big Bang a la primera célula: nucleosíntesis, polvo de estrellas, supernovas, elementos nuevos,
   química de Titán, sopa primordial, el mundo de ARN, especies nuevas, mundos habitables y LA SEMILLA.
   Reutiliza todas las salas (forja, laboratorio, reactor, destilería, genética, cultivo y observatorio).
   Va dentro de una función para no chocar con las constantes de las temporadas anteriores (g, o, e, ob).
   ============================================================ */
'use strict';
(function () {
TAGS.cosmo = ['Cósmico', '✷'];
Object.assign(ELTAGS, { H: (ELTAGS.H || 'fuel2') + ',cosmo1', He: (ELTAGS.He || 'inert2') + ',cosmo2', Li: (ELTAGS.Li || 'cond1') + ',cosmo1' });
const add = (id, t) => { const c = COMPOUNDS.find(c => c[0] === id); if (c) c[4] += ',' + t; };
[['CH4', 'cosmo1'], ['C2H6', 'cosmo1'], ['C2H2', 'cosmo1'], ['NH3', 'cosmo1'], ['H2O', 'cosmo1'], ['GLY', 'cosmo2'], ['ADE', 'cosmo2'], ['RIB', 'cosmo1'], ['CH2O', 'cosmo1'], ['SiO2', 'cosmo1'], ['MGB2', 'cosmo1']].forEach(([id, t]) => add(id, t));
COMPOUNDS.push(
 ['HCN','CHN','Cianuro de hidrógeno','C#N','cosmo2,gen1,oxi1','Muy tóxico para nosotros, pero clave en el origen de la vida: cinco HCN pueden formar adenina. Hay HCN en Titán y en los cometas.'],
 ['FORM','CH3NO','Formamida','NC=O','cosmo2,gen1,solv1','La amida más simple. Calentada con minerales forma bases del ARN: candidata a «caldo» de la vida.'],
 ['HC3N','C3HN','Cianoacetileno','C#CC#N','cosmo2,fuel1','Una de las moléculas más abundantes en las nubes entre estrellas; también en la atmósfera de Titán.'],
 ['GLAL','C2H4O2','Glicolaldehído','OCC=O','cosmo2,nrg1','El azúcar más simple. Se detectó en 2012 alrededor de una estrella joven, a 400 años luz.'],
 ['GLIC','C3H6O3','Gliceraldehído','OCC(O)C=O','cosmo1,nrg2,bio1','Un azúcar de tres carbonos: pieza del metabolismo de todas las células.']
);
REACTIONS.push(
 ['R_ORO','Adenina de Oró','5HCN=ADE',-578,'Joan Oró (1960): calentando cianuro de hidrógeno con amoníaco obtuvo adenina, una letra del ADN.'],
 ['R_FORMOSA','Reacción de la formosa','5CH2O=RIB',-502,'Butlerov (1861): el formaldehído se encadena en azúcares. Con minerales de boro aparece la ribosa del ARN.'],
 ['R_FORMA','Hidrólisis del cianuro','HCN+H2O=FORM',-103,'El agua convierte el cianuro de hidrógeno en formamida, otro posible caldo de la vida.'],
 ['R_BMA','Cianuro desde metano','CH4+NH3=HCN+3H2',251,'El metano y el amoníaco, muy calientes y con platino, forman cianuro de hidrógeno (proceso industrial real).'],
 ['R_TITAN','Lluvia de Titán','2CH4=C2H6+H2',65,'La luz del Sol rompe el metano de Titán: el etano que se forma cae como lluvia y llena sus lagos.'],
 ['R_GLAL','Azúcar de las estrellas','2CH2O=GLAL',-140,'Dos formaldehídos se unen en el azúcar más simple, el primer paso de la formosa.']
);
DIFF.push(
 {g:0,fail:1,ah:10,bal:0,crit:1,rg:2},{g:0,fail:1,ah:10,bal:0,crit:1,rg:2},{g:0,fail:1,ah:10,bal:0,crit:1,rg:2},{g:0,fail:1,ah:11,bal:0,crit:1,rg:2},{g:0,fail:1,ah:11,bal:0,crit:1,rg:2},
 {g:0,fail:1,ah:11,bal:0,crit:1,rg:2},{g:0,fail:1,ah:11,bal:0,crit:1,rg:2},{g:0,fail:1,ah:12,bal:0,crit:1,rg:2},{g:0,fail:1,ah:12,bal:0,crit:1,rg:2},{g:0,fail:1,ah:12,bal:0,crit:1,rg:2}
);
STORY.s6i = [
  ['doc','loco','FASE DIOS','Tesis aprobada. Ahora sí: voy a crear un universo. Desde el principio.'],
  ['eter','neutral','EL PRINCIPIO','Para crear uno, primero mira cómo nació este: tres minutos de fuego, estrellas que cocinan elementos y una sopa que aprendió a copiarse.'],
  ['eter','enojado','REGLA DE ORO','Nada de magia. Cada paso de la Fase Dios cumple las leyes que aprendiste en la tesis.'],
  ['doc','sorpresa','TEMPORADA 6: GÉNESIS','Big Bang, polvo de estrellas, supernovas, elementos nuevos, Titán, la sopa primordial… y una semilla.']
];
STORY.s6e = [
  ['eter','sorpresa','LA SEMILLA GERMINA','Pusiste hidrógeno, leyes y tiempo. Dentro de la esfera ya brillan las primeras estrellas.'],
  ['doc','feliz','GÉNESIS','No soy un dios. Soy un químico con mucha paciencia… y 13 800 millones de años de apuntes.'],
  ['eter','neutral','CONTINUARÁ','En tu universo ya hay planetas. Niveles 61–100: especies, mundos y la conciencia. Duerme un poco, Doc.']
];
const e = (mode, x) => Object.assign({ k: 'e', mode }, x);
const ob = (mode, x) => Object.assign({ k: 'o', mode, room: 'obs', ic: '✺' }, x);
const o = (mode, x) => Object.assign({ k: 'o', mode }, x);
const g = (mode, x) => Object.assign({ k: 'g', mode }, x);
LEVELS.push(
{ n:51, t:'LOS TRES PRIMEROS MINUTOS', s:'Big Bang', gift:[],
  talk:[['eter','neutral','Hace 13 800 millones de años todo cabía en un punto más caliente que cualquier estrella.'],['doc','loco','Y en tres minutos se cocinaron el hidrógeno, el helio y un poquito de litio. ¡Vamos a repetirlo!']],
  tx:{ teo:'Tras el Big Bang el universo se expandió y se enfrió. En el primer segundo se formaron protones y neutrones; entre el minuto 1 y el 20 se fusionaron en deuterio, helio y algo de litio (nucleosíntesis primordial). Por eso el universo es casi todo hidrógeno (75 %) y helio (25 % de la masa).',
       dato:'La luz más antigua que vemos, el fondo cósmico de microondas, salió cuando el universo tenía unos 380 000 años. Es parte de la «nieve» de los televisores antiguos.',
       fic:'Intenté encender un Big Bang en la Forja. ÉTER bajó el reactor al mínimo y me dejó «uno de juguete».' },
  P:[
   {k:'f',z:1,a:2,t:'Primer núcleo',d:'Un protón y un neutrón: el deuterio fue el primer núcleo compuesto del universo.',r:'p+n',T:110},
   {k:'f',z:2,a:4,t:'Helio primordial',d:'Dos deuterios: así se formó un cuarto de la masa del universo.',r:'D+D',T:110},
   ob('ord',{rule:'Del primero al último',items:['Big Bang','Protones y neutrones','Núcleos de helio','Átomos neutros (luz libre)','Primeras estrellas','Galaxias','El Sol','La Tierra'],t:'Línea del tiempo',d:'Ordena la historia del universo.',T:90}),
   {k:'f',z:3,t:'Litio primordial',d:'Helio-4 + deuterio + neutrón: el tercer elemento del Big Bang.',r:'He4+D+n',T:110},
   e('esp',{mix:['H','He'],opts:['H','He','Li','Ne','Na','Ca'],t:'Nube primordial',d:'Una nube de gas que no ha pasado por ninguna estrella: dos elementos.',T:90}),
   {k:'m',id:'H2',t:'Las primeras moléculas',d:'Dos hidrógenos: la molécula que enfrió las primeras nubes.',T:60},
   ob('cls',{rule:'¿De dónde viene?',cats:['Big Bang','Estrellas'],items:[['Hidrógeno',0],['Helio-4',0],['Deuterio',0],['Carbono',1],['Oxígeno',1],['Hierro',1],['Calcio',1]],t:'Origen de los átomos',d:'Clasifica cada núcleo según dónde nació.',T:90}),
   {k:'b',t:'Radiación de fondo',d:'Un eco de microondas del Big Bang satura los sensores de la nave.',sc:'Microondas a −270 °C',w:'cosmo2,shield1',h:'nrg1',hp:200,T:60,dps:1.6},
   e('orb',{z:2,t:'Helio',d:'Dos electrones en el primer piso: lleno.',T:60}),
   {k:'b',boss:1,t:'La gran expansión',d:'El espacio dentro de la cámara de pruebas se estira: todo se aleja de todo.',sc:'Expansión acelerada',w:'cosmo2,struct1',h:'fuel1',hp:280,T:90,dps:1.6,ph2:{d:'Se enfría y se apaga',w:'nrg2,luz1',h:'cool1'}}
  ]},
{ n:52, t:'POLVO DE ESTRELLAS', s:'Las fábricas de átomos', gift:[],
  talk:[['doc','feliz','El carbono de mis uñas lo hizo una estrella.'],['eter','neutral','Y el oxígeno que respiras. Las estrellas son hornos que convierten hidrógeno en todo lo demás.']],
  tx:{ teo:'Las estrellas fusionan hidrógeno en helio y, cuando se les acaba, helio en carbono y oxígeno (proceso triple alfa). Las más grandes siguen con neón, magnesio y silicio. Al morir lanzan esos átomos al espacio, donde forman nuevas estrellas, planetas y seres vivos.',
       dato:'Casi todos los átomos de tu cuerpo, salvo el hidrógeno, se formaron dentro de estrellas que murieron antes de que naciera el Sol.',
       fic:'Le dije a ÉTER que soy polvo de estrellas. Me respondió que el polvo de la bodega también, y que lo barriera.' },
  P:[
   {k:'f',z:6,a:12,t:'Triple alfa',d:'Tres helios chocan casi a la vez: carbono-12.',r:'He4+He4+He4',T:120},
   {k:'f',z:8,a:16,t:'Oxígeno de estrella',d:'Carbono-12 + helio-4.',r:'C12+He4',T:120},
   {k:'m',id:'CO2',t:'Viento de gigante roja',d:'Carbono y oxígeno se escapan juntos de una estrella vieja.',T:90},
   {k:'f',z:10,a:20,t:'Neón',d:'Oxígeno-16 + helio-4.',r:'O16+He4',T:120},
   e('esp',{mix:['H','He','Na'],opts:['H','He','Na','Hg','Ne','Ba'],t:'Una estrella como el Sol',d:'Tres elementos en su luz.',T:110}),
   {k:'f',z:12,a:24,t:'Quema de carbono',d:'Dos carbonos se funden en magnesio-24.',r:'C12+C12',T:120},
   {k:'m',id:'SiO2',t:'Granos de polvo',d:'Silicio y oxígeno: los granos de arena del espacio.',T:110},
   ob('ord',{rule:'Capas de una estrella masiva, de afuera hacia adentro',items:['Hidrógeno','Helio','Carbono','Oxígeno','Silicio','Hierro'],t:'La cebolla estelar',d:'Una estrella grande quema cada elemento en una capa.',T:90}),
   {k:'b',t:'Viento estelar',d:'Una gigante roja cercana sopla carbono y polvo sobre la nave.',sc:'Hollín estelar',w:'cosmo2,seal1',h:'fuel1',hp:260,T:60,dps:1.6},
   {k:'b',boss:1,t:'La gigante roja',d:'Una estrella vieja se hincha hasta tocar la órbita de la nave.',sc:'Calor de una estrella moribunda',w:'cool2,cosmo1',h:'fuel2',hp:270,T:90,dps:1.6,ph2:{d:'Suelta sus capas',w:'shield2,cosmo1',h:'nrg1'}}
  ]},
{ n:53, t:'SUPERNOVA', s:'Más allá del hierro', gift:[],
  talk:[['eter','enojado','Cuando una estrella masiva llega al hierro, se queda sin combustible y colapsa en menos de un segundo.'],['doc','loco','Y rebota. ¡Y explota! ¡Y en la explosión se forja el oro!']],
  tx:{ teo:'Fusionar hierro no libera energía, así que una estrella masiva con núcleo de hierro colapsa y explota como supernova. En la explosión, y en los choques de estrellas de neutrones (kilonovas), los núcleos capturan neutrones muy rápido (proceso r) y se forman los elementos más pesados que el hierro: oro, platino, uranio.',
       dato:'En 2017 se detectó por primera vez el choque de dos estrellas de neutrones con ondas gravitacionales y luz: produjo varias veces la masa de la Tierra en oro.',
       fic:'Quería guardar un poco de supernova en un frasco. ÉTER me dio un frasco vacío y me dijo que ahí cabía todo lo que iba a sobrevivir.' },
  P:[
   {k:'f',z:14,a:28,t:'Silicio',d:'Oxígeno-16 + carbono-12.',r:'O16+C12',T:130},
   {k:'f',z:26,a:56,t:'El muro de hierro',d:'Dos silicios dan níquel-56, que decae hasta hierro-56.',r:'Si28+Si28',T:140},
   ob('cls',{rule:'¿Libera energía al fusionarse?',cats:['Sí (más ligero que el hierro)','No (hierro o más pesado)'],items:[['Hidrógeno',0],['Helio',0],['Carbono',0],['Silicio',0],['Hierro',1],['Oro',1],['Uranio',1]],t:'El límite del hierro',d:'Clasifica cada núcleo.',T:90}),
   {k:'f',z:44,t:'Captura de neutrones',d:'Hierro + argón + 10 neutrones: así sube la escalera una supernova.',r:'Fe56+Ar36+10n',T:140},
   {k:'f',z:79,a:197,t:'Kilonova',d:'Hierro + rutenio + flúor + 20 neutrones: oro.',r:'Fe56+Ru102+F19+20n',T:170},
   {k:'b',t:'Onda de choque',d:'Llega el frente de una supernova lejana.',sc:'Gas a millones de grados',w:'shield2,cool1',h:'fuel1',hp:250,T:60,dps:1.6},
   {k:'f',z:92,t:'Uranio de supernova',d:'Plomo-204 + neón-20 + 14 neutrones.',r:'Pb204+Ne20+14n',T:150},
   e('esp',{mix:['Ca','Fe'],opts:['Ca','Fe','He','Ne','Hg','Li'],t:'Restos de supernova',d:'Dos elementos que la explosión dejó brillando.',T:110}),
   {k:'b',t:'Lluvia de neutrones',d:'Neutrones libres atraviesan el casco.',sc:'Flujo de neutrones',w:'shield2,rad1',h:'cond1',hp:280,T:60,dps:1.6},
   {k:'b',boss:1,t:'LA SUPERNOVA',d:'Una estrella explota a pocos años luz. Aguanta la ola de energía.',sc:'Más brillo que una galaxia entera',w:'shield2,cosmo1',h:'nrg2',hp:250,T:90,dps:1.6,ph2:{d:'Deja una estrella de neutrones que gira',w:'cosmo2,struct1',h:'cond1'}}
  ]},
{ n:54, t:'ELEMENTOS NUEVOS', s:'Los últimos de la tabla', gift:[],
  talk:[['doc','loco','La tabla periódica termina en el 118. Para crear universos necesito llegar más allá.'],['eter','neutral','Cada elemento nuevo se fabricó átomo por átomo en un acelerador. Algunos vivieron menos de un milisegundo.']],
  tx:{ teo:'Los elementos más allá del uranio se fabrican lanzando núcleos unos contra otros en aceleradores. El oganesón (118), el último de la tabla, se creó en 2002 con unos pocos átomos. Se predice una «isla de estabilidad» donde algunos superpesados vivirían más tiempo.',
       dato:'Del oganesón se han detectado apenas unos cinco átomos en toda la historia.',
       fic:'Bauticé un elemento «Docelemento». La IUPAC no contestó mis cartas. ÉTER dice que sí contestó, pero que se las escondió.' },
  P:[
   {k:'f',z:114,det:1,t:'Flerovio',d:'Uranio + calcio + helio: basta con detectarlo.',r:'U238+Ca40+He4',T:150},
   ob('ord',{rule:'Del más antiguo al más reciente descubrimiento',items:['Oro (antigüedad)','Oxígeno (1774)','Uranio (1789)','Helio (1895)','Plutonio (1940)','Oganesón (2002)'],t:'Historia de la tabla',d:'Ordena según cuándo se descubrieron.',T:90}),
   {k:'f',z:118,det:1,t:'Oganesón',d:'Uranio + calcio + carbono: 92 + 20 + 6 = 118. El último de la tabla.',r:'U238+Ca40+C12',T:170},
   e('orb',{z:18,t:'Argón',d:'Un gas noble, como el oganesón: todos sus pisos llenos.',T:110}),
   ob('cls',{rule:'¿Existe en la naturaleza de la Tierra?',cats:['Sí','Solo en laboratorio'],items:[['Hierro',0],['Uranio',0],['Oro',0],['Flerovio',1],['Oganesón',1],['Tecnecio',1]],t:'Natural o artificial',d:'Clasifica cada elemento.',T:90}),
   {k:'b',t:'Desintegración alfa',d:'Los superpesados se rompen en cadena dentro del detector.',sc:'Partículas alfa',w:'shield2,rad1',h:'fuel1',hp:280,T:60,dps:1.6},
   {k:'f',z:126,isl:1,t:'El Eternio, otra vez',d:'Plomo-204 + rutenio-102 + 4 neutrones: dentro de la isla.',r:'Pb204+Ru102+4n',T:170},
   {k:'m',id:'MGB2',t:'Imán para el acelerador',d:'Un superconductor para los imanes que guían los núcleos.',T:130},
   {k:'b',t:'Haz desviado',d:'El haz del acelerador sale de su tubo.',sc:'Núcleos a 10 % de la velocidad de la luz',w:'cond2,cuant1',h:'struct1',hp:300,T:60,dps:1.6},
   {k:'b',boss:1,mut:12,t:'El elemento imposible',d:'Un núcleo que no debería existir cambia de identidad cada 12 s.',sc:'Z desconocido',w:'cuant2,rad1',h:'nrg1',hp:240,T:90,dps:1.6,ph2:{d:'Se desintegra en cascada',w:'shield2,cosmo1',h:'nrg1'}}
  ]},
{ n:55, t:'QUÍMICA DE TITÁN', s:'Un mundo con lagos de metano', gift:[],
  talk:[['eter','neutral','Titán, la luna de Saturno: −179 °C, lluvia de metano y ríos de etano.'],['doc','sorpresa','¡Una química sin agua líquida! ¿Podría haber vida rara ahí?']],
  tx:{ teo:'Titán tiene una atmósfera de nitrógeno más densa que la de la Tierra. La luz del Sol rompe el metano y forma etano, acetileno, cianuro de hidrógeno y moléculas más grandes que caen como un polvo naranja. En sus polos hay lagos de metano y etano líquidos. La misión Dragonfly de la NASA volará allí en la década de 2030.',
       dato:'La sonda Huygens aterrizó en Titán en 2005: es el aterrizaje más lejano jamás hecho.',
       fic:'Propuse unas vacaciones en Titán. ÉTER calculó que mi traje aguantaría once segundos. Pedí doce.' },
  P:[
   {k:'m',id:'CH4',t:'Lluvia de Titán',d:'Metano: allá es lluvia.',T:70},
   {k:'r',id:'R_TITAN',t:'Ríos de etano',d:'2 CH₄ → C₂H₆ + H₂ con la luz del Sol.',T:150},
   {k:'m',id:'HCN',t:'Cianuro de Titán',d:'Un carbono, un nitrógeno con triple enlace y un hidrógeno.',T:110},
   {k:'r',id:'R_BMA',t:'Metano + amoníaco',d:'CH₄ + NH₃ → HCN + 3 H₂.',T:160},
   {k:'m',id:'HC3N',t:'Cianoacetileno',d:'Tres carbonos y un nitrógeno en línea, con dos triples enlaces.',T:170},
   {k:'s',n:5,mix:['CH4','C2H6','C2H2','N2','HCN'],t:'Muestra de un lago',d:'Separa lo que la sonda sacó del lago Kraken.',T:170},
   {k:'b',t:'Niebla naranja',d:'Polvo de Titán tapa las ventanas.',sc:'Partículas orgánicas',w:'solv2,cosmo1',h:'org1',hp:300,T:60,dps:1.6},
   ob('cls',{rule:'A −179 °C, ¿cómo está?',cats:['Líquido o gas','Sólido (como roca)'],items:[['Metano',0],['Etano',0],['Nitrógeno',0],['Agua',1],['Amoníaco',1],['Dióxido de carbono',1]],t:'Frío extremo',d:'En Titán el hielo de agua es la «roca».',T:90}),
   {k:'m',id:'C2H2',t:'Acetileno helado',d:'Sin plano ni fórmula.',T:110},
   {k:'b',boss:1,t:'La tormenta de metano',d:'Una tormenta de Titán atrapa la sonda de la nave.',sc:'Lluvia de metano a −179 °C',w:'fuel2,cosmo1',h:'cool2',hp:340,T:90,dps:1.6,ph2:{d:'Inunda el lago',w:'oxi2,nrg1',h:'cool1'}}
  ]},
{ n:56, t:'LA SOPA PRIMORDIAL', s:'De la química a la vida', gift:[],
  talk:[['doc','loco','Agua, metano, amoníaco, hidrógeno y un rayo. ¡Como Miller en 1952!'],['eter','neutral','Ese experimento hizo aminoácidos en una semana. La vida tardó un poco más.']],
  tx:{ teo:'En 1952 Stanley Miller y Harold Urey llenaron un frasco con gases de la Tierra primitiva y le dieron chispas eléctricas: obtuvieron aminoácidos. Después, Joan Oró logró adenina a partir de cianuro de hidrógeno, y la reacción de la formosa produce azúcares como la ribosa. Las piezas de la vida se forman solas.',
       dato:'En meteoritos como el de Murchison (Australia, 1969) se han hallado más de 70 aminoácidos y las bases del ADN y del ARN.',
       fic:'Hice mi propia sopa primordial. ÉTER le echó sal. Dice que es por la ciencia.' },
  P:[
   {k:'m',id:'NH3',t:'Ingrediente: amoníaco',d:'Uno de los gases del frasco de Miller.',T:80},
   {k:'m',id:'CH2O',t:'Formaldehído',d:'Un carbono con doble enlace a un oxígeno.',T:90},
   {k:'r',id:'R_GLAL',t:'El azúcar más simple',d:'Dos formaldehídos → glicolaldehído.',T:150},
   {k:'m',id:'GLY',t:'Glicina de Miller',d:'El aminoácido que apareció en el frasco.',T:130},
   {k:'r',id:'R_ORO',t:'Adenina de Oró',d:'Cinco cianuros de hidrógeno forman una adenina.',T:170},
   {k:'r',id:'R_FORMA',t:'Formamida',d:'HCN + H₂O → formamida.',T:150},
   ob('ord',{rule:'Experimento de Miller y Urey, en orden',items:['Hervir agua','Mezclar los gases','Chispas eléctricas','Enfriar y condensar','Recoger el líquido','Encontrar aminoácidos'],t:'El experimento de 1952',d:'Ordena los pasos.',T:90}),
   {k:'r',id:'R_FORMOSA',t:'Ribosa de formosa',d:'Cinco formaldehídos → ribosa.',T:170},
   {k:'b',t:'Rayo primordial',d:'Una descarga atraviesa el tanque de la sopa.',sc:'Chispa de 100 000 voltios',w:'seal2,inert1',h:'cond2',hp:300,T:60,dps:1.6},
   {k:'b',boss:1,t:'La sopa que hierve',d:'La sopa primordial se desborda por toda la bodega.',sc:'Moléculas reaccionando sin control',w:'cool2,cosmo1',h:'org1',hp:210,T:90,dps:1.6,ph2:{d:'Algo empieza a copiarse',w:'gen2,antid1',h:'bio1'}}
  ]},
{ n:57, t:'EL MUNDO DE ARN', s:'Una molécula que se copia', gift:[],
  talk:[['eter','neutral','Antes del ADN y las proteínas, el ARN pudo hacer los dos trabajos: guardar información y acelerar reacciones.'],['doc','sorpresa','¡Una molécula que es libro y obrera a la vez!']],
  tx:{ teo:'La hipótesis del mundo de ARN propone que la vida empezó con moléculas de ARN que se copiaban a sí mismas. Algunas moléculas de ARN, las ribozimas, aceleran reacciones como las enzimas. El ribosoma, la máquina que fabrica proteínas en todas las células, sigue usando ARN en su centro.',
       dato:'En el laboratorio se han creado ribozimas capaces de copiar cadenas de ARN de más de 200 letras.',
       fic:'Le enseñé a un ARN a copiarse. Ahora hay cuatro mil en el tanque y todos me miran.' },
  P:[
   g('rna',{n:12,t:'Copia de ARN',d:'Transcribe: A→U, T→A, G→C, C→G.',T:70}),
   {k:'m',id:'RIB',t:'Ribosa',d:'El azúcar del ARN.',T:140},
   g('pair',{n:14,t:'Hebra complementaria',d:'Cada letra con su pareja.',T:80}),
   {k:'m',id:'URA',t:'Uracilo',d:'La letra del ARN que reemplaza a la timina.',T:140},
   g('trad',{mrna:'AUGGGCGCUUCUUAA',t:'Primera proteína',d:'Traduce el mensaje: el ribosoma todavía usa ARN para esto.',T:90}),
   o('cls',{rule:'¿Qué molécula hace cada trabajo?',cats:['Guarda información','Acelera reacciones','Las dos'],items:[['ADN',0],['Enzima (proteína)',1],['Ribozima (ARN)',2],['Ribosoma',2],['Cromosoma',0],['Amilasa',1]],t:'Libro u obrera',d:'Clasifica cada molécula.',T:90}),
   {k:'b',t:'Copias con errores',d:'Los ARN se copian tan rápido que acumulan errores.',sc:'Mutaciones a cada copia',w:'gen2,antid1',h:'fuel1',hp:260,T:60,dps:1.6},
   g('fix',{ref:'ATGGCTTCTGGCTAA',pat:'ATGGCTTGTGGCTAA',t:'Corregir la copia',d:'Una letra cambió al copiarse. Encuéntrala y corrígela.',T:90}),
   {k:'s',n:6,mix:['ADE','GUA','CYT','URA','RIB','H3PO4'],t:'Piezas del ARN',d:'Separa las seis piezas.',T:180},
   {k:'b',boss:1,fat:2,t:'El replicador',d:'Un ARN que se copia sin parar y gasta todas las piezas del tanque. Varía lo que lanzas.',sc:'Copias exponenciales',w:'gen2,antid1',h:'fuel1',hp:250,T:90,dps:1.6,ph2:{d:'Ahora se encierra en una burbuja',w:'org2,solv1',h:'seal1'}}
  ]},
{ n:58, t:'ESPECIES NUEVAS', s:'La evolución trabaja', gift:[],
  talk:[['doc','loco','Mis células del tanque 7 ya tienen bisnietas distintas entre sí.'],['eter','neutral','Copias con pequeños errores, más un ambiente que elige: eso es la evolución.']],
  tx:{ teo:'Cuando una población se copia con pequeñas variaciones y el ambiente favorece a algunas, con el tiempo aparecen especies nuevas (selección natural, Darwin y Wallace, 1858). Todas las especies vivas comparten un antepasado común: LUCA, que vivió hace unos 4000 millones de años.',
       dato:'Los pinzones de las islas Galápagos cambiaron la forma del pico en pocas generaciones durante una sequía en 1977, y se midió.',
       fic:'Diseñé una especie de bacteria que brilla, canta y paga impuestos. ÉTER dejó solo la que brilla.' },
  P:[
   o('ord',{rule:'Del más antiguo al más reciente',items:['Primeras células (LUCA)','Bacterias que hacen fotosíntesis','Células con núcleo','Seres de muchas células','Peces','Plantas en tierra firme','Dinosaurios','Seres humanos'],t:'El árbol de la vida',d:'Ordena la aparición de cada grupo.',T:100}),
   o('cel',{cel:'bact',q:['adn','rib','mem'],t:'La célula mínima',d:'Lo mínimo que tuvo LUCA.',T:80}),
   g('fix',{ref:'ATGGTGCACCTGACTCCTGAGGAG',pat:'ATGGTGCACCTGACTCCTGTGGAG',t:'Una mutación',d:'Compara y corrige la letra distinta.',T:90}),
   o('cls',{rule:'¿Selección natural o artificial?',cats:['Natural','Artificial (humana)'],items:[['Pico de los pinzones',0],['Razas de perro',1],['Bacterias resistentes a antibióticos',0],['Maíz de mazorca grande',1],['Polilla oscura en ciudades con hollín',0],['Vacas lecheras',1]],t:'¿Quién elige?',d:'Clasifica cada cambio.',T:90}),
   g('trad',{mrna:'AUGUUUGGCAAAUAG',t:'Gen nuevo',d:'Traduce la proteína de tu especie.',T:90}),
   {k:'b',t:'Depredador',d:'Una especie nueva del tanque se come a las demás.',sc:'Cadena alimentaria rota',w:'eco2,inm1',h:'fuel1',hp:190,T:60,dps:1.6},
   o('epi',{map:['.........','..X......','.........','....#....'],per:1,save:20,sol:'12,3,22,27',t:'Especie invasora',d:'Una especie invasora se extiende por el tanque. Protege el resto del ecosistema.',T:90}),
   o('cel',{cel:'planta',q:['clo','par','vac'],t:'Una especie verde',d:'Lo que distingue a las células de las plantas.',T:90}),
   {k:'b',mut:10,t:'Mutante',d:'Su debilidad cambia cada 10 s, como si evolucionara.',sc:'Evolución acelerada',w:'gen2,eco1',h:'antid1',hp:200,T:60,dps:1.6,ph2:{d:'Se adapta',w:'inm2,cosmo1',h:'gen1'}},
   {k:'b',boss:1,fat:2,t:'LA ESPECIE PERFECTA',d:'Se adapta a todo lo que le lanzas. Varía y no te repitas.',sc:'Adaptación instantánea (ficción)',w:'gen2,inm1',h:'fuel1',hp:120,T:90,dps:1.6,ph2:{d:'Se divide en dos especies',w:'inm2,antid1',h:'gen1'}}
  ]},
{ n:59, t:'MUNDOS', s:'La zona habitable', gift:[],
  talk:[['eter','neutral','Ya hay más de 5000 planetas confirmados fuera del sistema solar.'],['doc','feliz','Necesito uno con agua líquida para mi universo. Ni muy cerca ni muy lejos de su estrella.']],
  tx:{ teo:'La zona habitable de una estrella es la región donde un planeta podría tener agua líquida en su superficie. Para estudiar planetas lejanos los astrónomos miran la luz de la estrella que atraviesa su atmósfera: cada molécula deja su huella en el espectro (vapor de agua, metano, dióxido de carbono).',
       dato:'El telescopio James Webb detectó en 2022 dióxido de carbono en la atmósfera de un planeta a 700 años luz.',
       fic:'Le puse nombre a un exoplaneta: «Ouroboros B». ÉTER lo registró como «la roca de Doc».' },
  P:[
   ob('cls',{rule:'¿Puede tener agua líquida?',cats:['Muy caliente','Zona habitable','Muy frío'],items:[['Mercurio',0],['Venus',0],['Tierra',1],['Marte (antiguo)',1],['Júpiter',2],['Titán',2],['Plutón',2]],t:'Ricitos de oro',d:'Clasifica cada mundo.',T:100}),
   {k:'m',id:'H2O',t:'La firma del agua',d:'La molécula que buscan los telescopios.',T:60},
   e('esp',{mix:['Na','H'],opts:['Na','H','He','Hg','Ne','Ca'],t:'Atmósfera lejana',d:'Dos elementos en la luz filtrada por el planeta.',T:110}),
   {k:'r',id:'R_FOTO',t:'Un planeta verde',d:'La fotosíntesis llena de oxígeno la atmósfera.',T:160},
   {k:'p',id:'PE',t:'Domo de polietileno',d:'Un invernadero para la primera colonia.',T:150},
   ob('ord',{rule:'Del más cercano al más lejano del Sol',items:['Mercurio','Venus','Tierra','Marte','Júpiter','Saturno','Urano','Neptuno'],t:'Nuestro sistema',d:'Ordena los planetas.',T:90}),
   {k:'s',n:6,mix:['H2O','CO2','CH4','N2','O2','NH3'],t:'Muestra de atmósfera',d:'Separa los gases de un mundo nuevo.',T:180},
   {k:'b',t:'Llamarada estelar',d:'La estrella del sistema lanza una llamarada.',sc:'Rayos X y partículas',w:'shield2,cosmo1',h:'nrg1',hp:250,T:60,dps:1.6},
   {k:'r',id:'R_METG',t:'Combustible en Marte',d:'Sabatier: CO₂ + 4 H₂ → metano + agua, para volver a casa.',T:160},
   {k:'b',boss:1,t:'El planeta errante',d:'Un planeta sin estrella cruza el sistema y lo desordena todo.',sc:'Gravedad descontrolada',w:'struct2,cosmo1',h:'fuel1',hp:350,T:90,dps:1.6,ph2:{d:'Arrastra una lluvia de cometas',w:'shield2,cool1',h:'nrg1'}}
  ]},
{ n:60, t:'LA SEMILLA', s:'Crear un universo de bolsillo', gift:[],
  talk:[['doc','loco','Hidrógeno, leyes y tiempo: eso necesita un universo. ¡Lo voy a sembrar!'],['eter','enojado','La semilla se defiende. Todo lo que aprendiste en seis temporadas, Doc. Todo.']],
  tx:{ teo:'Algunas teorías de la cosmología, como la inflación eterna, proponen que podrían existir otros universos con sus propias leyes. Hoy no hay forma de comprobarlo. Lo que sí sabemos es que nuestro universo tiene leyes muy precisas: si la fuerza nuclear fuerte fuera un poco distinta, no habría carbono, ni agua, ni vida.',
       dato:'Si la fuerza nuclear fuerte fuera un 2 % más intensa, dos protones podrían unirse directamente y las estrellas se gastarían muy rápido.',
       fic:'Sembré un universo de bolsillo en un frasco. Ahora ÉTER no me deja abrir ningún frasco sin preguntar.' },
  P:[
   {k:'f',z:2,a:4,t:'Encender la semilla',d:'Primero, el helio: dos deuterios.',r:'D+D',T:110},
   {k:'r',id:'R_H2O',t:'Primera agua',d:'Hidrógeno + oxígeno: el disolvente de la vida.',T:130},
   e('orb',{z:6,t:'Las reglas del carbono',d:'Seis electrones: el átomo de la vida.',T:90}),
   {k:'b',fat:2,t:'Vacío inestable',d:'El vacío de la semilla quiere colapsar. Varía lo que lanzas.',sc:'Energía del vacío',w:'cuant2,cosmo1',h:'nrg1',hp:250,T:60,dps:1.6},
   {k:'r',id:'R_ORO',t:'Las letras de la vida',d:'Siembra adenina con cinco HCN.',T:170},
   g('pair',{n:16,t:'El primer genoma',d:'Completa la doble hélice del primer ser de tu universo.',T:90}),
   {k:'s',n:8,mix:['H2O','CH4','NH3','HCN','CH2O','GLY','ADE','RIB'],t:'Ordenar la sopa',d:'Las ocho moléculas del origen de la vida, mezcladas.',T:230},
   {k:'f',z:26,a:56,t:'El corazón de hierro',d:'Dos silicios: hierro para los planetas de tu universo.',r:'Si28+Si28',T:150},
   {k:'b',mut:10,t:'Leyes cambiantes',d:'Las constantes de la semilla cambian cada 10 s.',sc:'Física inestable',w:'cosmo2,cuant1',h:'nrg1',hp:320,T:60,dps:1.6,ph2:{d:'Se estabiliza a medias',w:'struct2,luz1',h:'fuel1'}},
   {k:'b',boss:1,fat:2,mut:12,t:'LA SEMILLA',d:'El universo de bolsillo se resiste a nacer. Su debilidad cambia cada 12 s y recuerda lo que lanzas: usa todo lo que sabes.',sc:'Un Big Bang en un frasco (ficción)',w:'cosmo2,nrg1,cuant1',h:'cool1',hp:300,T:90,dps:1.6,ph2:{d:'Inflación: se expande sin control',w:'struct2,shield1',h:'nrg1'}}
  ]}
);
})();
