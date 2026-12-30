/* ============================================================
   DOC ELEMENT · EL JARDÍN (datos): especies y sus recetas
   Cada línea: id|nombre|grupo|forma:color:color2|receta|nota
   Recetas: a>ambiente (evolucionar) · a!parte (cultivar o criar) · a*b (cruzar) · a&b (alianza, simbiosis)
   Los cruces y las partes cultivadas son históricos. Las evoluciones resumen millones de años y muchas especies intermedias:
   lo dice el juego. El grupo «fic» es ciencia ficción y va rotulado así.
   ============================================================ */
'use strict';
DE.VD = (function () {
const AMB = { mar: ['≈', 'Mar'], rio: ['∿', 'Río'], sol: ['☀', 'Sol'], tierra: ['▲', 'Tierra'], selva: ['♣', 'Selva'], pradera: ['ψ', 'Pradera'], frio: ['❄', 'Frío'], desierto: ['◬', 'Desierto'], aire: ['➶', 'Aire'], noche: ['☾', 'Noche'] };
const PAR = { raiz: ['⊥', 'Raíz'], tallo: ['∣', 'Tallo'], hoja: ['❧', 'Hoja'], yema: ['◉', 'Yema'], flor: ['✿', 'Flor'], fruto: ['●', 'Fruto'], semilla: ['∴', 'Semilla'], crianza: ['♥', 'Crianza'] };
const GR = { ori: ['Origen', '#8fd3ff'], ver: ['Plantas', '#8ccf8a'], fru: ['Frutas', '#ff8a7a'], hor: ['Verduras', '#a8e06a'], tub: ['Raíces y tubérculos', '#d9a066'], gra: ['Granos y semillas', '#f0c75a'], leg: ['Legumbres', '#9fd17a'], hon: ['Hongos y alianzas', '#d8b4e8'], inv: ['Animales sin huesos', '#ffb26b'], ani: ['Animales con huesos', '#8fb8ff'], fic: ['Ciencia ficción', '#ff9ad5'] };
const RAW = `luca|LUCA|ori|cel:#8fd3ff:#dff6ff||El último antepasado común: todo lo vivo que conoces es su familia.
bact|Bacteria|ori|cel:#9be86a:#e4ffd0|luca>mar|Una célula sin núcleo. Hay más en tu boca que personas en la Tierra.
arq|Arquea|ori|cel:#ff9a56:#ffe2b8|luca>noche|Vive donde nadie quiere: agua hirviendo, sal pura, fondo sin luz.
ciano|Cianobacteria|ori|cel:#3fc7a0:#c4ffe9|bact>sol|Aprendió a comer luz y llenó el cielo de oxígeno.
proteo|Bacteria que respira|ori|cel:#ff7a8a:#ffd9de|bact>aire|Usa el oxígeno, que era veneno, para sacar mucha más energía.
euca|Célula con núcleo|ori|cel:#b388ff:#efe2ff|arq&proteo|Una célula alojó a otra y no la digirió. Hoy la llamas mitocondria.
alga|Alga|ori|alga:#d0445a:#ff9aa8|euca&ciano|Otra huésped que se quedó: el cloroplasto.
algav|Alga verde de río|ori|alga:#6fc04a:#c9f59b|alga>rio|De estas primas de agua dulce salieron todas las plantas de tierra.
kelp|Kelp|ori|alga:#a07a2a:#d9b45a|euca&alga|No es una planta. Forma bosques submarinos de treinta metros.
ameba|Ameba|ori|cel:#cfd8e8:#fff|euca>rio|No tiene forma fija ni prisa.
leva|Levadura|hon|cel:#f3dca6:#fff6dc|euca>tierra|Un hongo de una sola célula. Infla el pan desde hace miles de años.
seta|Seta|hon|hongo:#d9463e:#fff|leva>selva|Lo que ves es el fruto; el hongo es la red que va por debajo.
champi|Champiñón|hon|hongo:#efe3cf:#cdb89a|seta!crianza|Se cultiva a oscuras, porque no come luz.
trufa|Trufa|hon|tuber:#4a3a32:#80695c|seta>noche|Creció bajo tierra y paga a los animales con olor para que la desentierren.
liquen|Liquen|hon|coral:#a9c46a:#e8f3b0|leva&algav|Un hongo que hace la casa y un alga que cocina. Parecen un solo ser.
mico|Micorriza|hon|raices:#c99a6b:#fff0c9|pino&seta|El hongo trae agua, el árbol paga con azúcar.
liqm|Liquen del viaducto|hon|coral:#6cc0c4:#d9fbff|liquen>noche|Dicen que crece bajo un tren, en una ciudad entre montañas.
espon|Esponja|inv|coral:#ffc75a:#fff1c4|euca>mar|Un animal sin cabeza, sin boca y sin apuro.
medusa|Medusa|inv|medusa:#c9a6ff:#f3e8ff|espon>mar|Más de quinientos millones de años sin cerebro, y aquí sigue.
coral|Coral de arrecife|inv|coral:#ff7a8a:#ffd0d5|medusa&alga|El alga lo alimenta. Si el mar se calienta, la expulsa y se vuelve blanco.
gusano|Gusano plano|inv|gusano:#e8a0a0:#ffd9d9|medusa>noche|Inventó tener adelante y atrás.
lomb|Lombriz|inv|gusano:#c9705a:#f0b0a0|gusano>tierra|Fabrica suelo. Darwin le dedicó su último libro.
carac|Caracol|inv|concha:#d9a066:#ffe0b0|gusano>rio|Lleva la casa encima y no por eso va cargado.
pulpo|Pulpo|inv|pulpo:#e0654a:#ffc0a8|carac>mar|Tres corazones y una mente repartida entre los brazos.
cala|Calamar gigante|inv|pulpo:#a83a5a:#ff9ab5|pulpo>noche|Tiene ojos del tamaño de un plato para la poca luz del fondo.
babosa|Babosa solar|inv|gusano:#4fae4a:#c9f59b|carac&alga|Come algas, se queda con sus cloroplastos y toma el sol.
arto|Artrópodo marino|inv|bicho:#8f9ac4:#dfe5ff|gusano>mar|Se puso la armadura por fuera.
trilo|Trilobite|inv|bicho:#7a6a5a:#cdbba6|arto>noche|Reinó casi trescientos millones de años. Queda en piedra.
cangr|Cangrejo|inv|cangrejo:#ff6a4a:#ffc9b8|arto>rio|Varias familias distintas acabaron pareciéndose a él.
arana|Araña|inv|bicho:#4a4358:#b0a6c9|arto>tierra|Teje con proteína un hilo que, a igual peso, aguanta más que el acero.
tardi|Tardígrado|inv|bicho:#c4b6a0:#fff0dc|arto>frio|Se seca, espera años y despierta con una gota. Ya estuvo en el espacio.
ins|Insecto|inv|bicho:#5a7a3a:#c9e89a|cangr>tierra|Es un crustáceo que salió a caminar.
libe|Libélula|inv|vuela:#47b0e0:#dff6ff|ins>aire|Voló cien millones de años antes que cualquier ave.
escar|Escarabajo|inv|bicho:#2f6d50:#8fe0b0|ins>selva|Una de cada cuatro especies animales conocidas es un escarabajo.
luci|Luciérnaga|inv|bicho:#3a3a4a:#eaff6a|escar>noche|Luz fría: casi nada se pierde en calor.
drosa|Mosca de la fruta|inv|vuela:#c98a3f:#fff|ins!fruto|Le enseñó a la ciencia cómo se heredan los genes.
avispa|Avispa|inv|vuela:#f0b435:#2a2a2a|ins>pradera|De ella vienen las abejas y también las hormigas.
abeja|Abeja|inv|vuela:#ffcb3a:#5a3a1a|avispa&flor|Una avispa que se volvió vegetariana.
melif|Abeja melífera|inv|vuela:#ffb02e:#3a2410|abeja!crianza|Baila para dar direcciones: ángulo del sol y distancia.
hormi|Hormiga|inv|bicho:#8a3a2a:#ff9a7a|avispa>tierra|Perdió las alas y ganó una ciudad.
corta|Hormiga jardinera|inv|bicho:#b05a2a:#a8e06a|hormi&seta|Corta hojas para cultivar un hongo. Es agricultora desde hace millones de años.
mari|Mariposa|inv|mariposa:#ff8a4c:#ffe08a|ins&flor|Se disuelve casi entera dentro del capullo y vuelve a armarse.
seda|Gusano de seda|inv|gusano:#f4f0e6:#ffffff|mari!crianza|Cinco mil años de compañía: ya no sabe volar.
lanc|Lanceta marina|ani|pez:#e8c9d0:#fff|gusano>sol|Una varilla en la espalda: el boceto de tu columna.
pez|Pez|ani|pez:#6fa8e0:#e0f0ff|lanc>mar|Estrenó la mandíbula.
tibu|Tiburón|ani|pez:#7a8a9a:#e8eef4|pez>mar|Existía antes que los árboles.
salmon|Salmón|ani|pez:#ff8a7a:#ffe0d8|pez>frio|Vuelve por el olor al río donde nació.
carpa|Carpa|ani|pez:#a08a4a:#e8dcae|pez>rio|Paciencia con escamas.
dorado|Pez dorado|ani|pez:#ffa02e:#ffe0a0|carpa!crianza|Una carpa elegida por su color durante mil años.
payaso|Pez payaso|ani|pez:#ff7a2e:#fff|pez&medusa|Vive entre los tentáculos de una pariente de la medusa. Ninguno se arrepiente.
tikt|Pez con patas|ani|anfibio:#7a9a6a:#d0e8b8|pez>tierra|Una aleta con muñeca. Todas tus manos empiezan ahí.
anf|Anfibio|ani|anfibio:#5aae6a:#c9f5b8|tikt>rio|Dos vidas: una en el agua y otra afuera.
rana|Rana|ani|anfibio:#4fc04a:#eaff9a|anf>selva|Respira también por la piel; por eso avisa cuando el aire está mal.
ajol|Ajolote|ani|anfibio:#ffb3cd:#ffe0ec|anf>noche|Nunca termina de crecer, y le vuelven a salir las patas.
rep|Reptil|ani|reptil:#8aa04a:#e0ecb0|anf>tierra|Inventó el huevo con agua adentro y se fue del río para siempre.
tortu|Tortuga|ani|tortuga:#5a8a4a:#c9a86a|rep>rio|Su caparazón son sus costillas.
serp|Serpiente|ani|serpiente:#6fae3a:#ffe08a|rep>noche|Perdió las patas y no las echó de menos.
arco|Arcosaurio|ani|reptil:#a0704a:#f0cfa8|rep>pradera|De aquí salen dos caminos: cocodrilos y aves.
coco|Cocodrilo|ani|reptil:#4a6a3a:#a8c48a|arco>rio|Su pariente vivo más cercano no es el lagarto: es la gallina.
dino|Dinosaurio|ani|dino:#d9804a:#ffe0b0|arco>tierra|No se extinguieron todos. Uno te despierta cantando.
ave|Ave|ani|ave:#6f8dff:#fff|dino>aire|Un dinosaurio pequeño con plumas que resultaron servir para volar.
gallor|Gallo rojo salvaje|ani|ave:#c9442e:#ffcf4a|ave>selva|Vuela a los árboles para dormir.
gallina|Gallina|ani|ave:#f4ead8:#e24f3a|gallor!crianza|Hay unas tres por cada persona.
pingu|Pingüino|ani|ave:#2a3550:#fff|ave>frio|Cambió el cielo por el mar, y vuela igual, pero por debajo.
buho|Búho|ani|ave:#8a6a4a:#ffe9b8|ave>noche|Oye en tres dimensiones porque sus oídos están a distinta altura.
condor|Cóndor|ani|ave:#2a2a34:#fff|ave>aire|Puede planear cien kilómetros casi sin aletear.
colib|Colibrí|ani|ave:#2fc48d:#ff5d8f|ave&flor|La flor le alargó el pico y él le alargó la flor.
mam|Primer mamífero|ani|cuad:#a07a5a:#f0d8b8|rep>frio|Pequeño, peludo y despierto mientras los grandes dormían.
murci|Murciélago|ani|murcielago:#5a4a5a:#c9a6c4|mam>aire|El único mamífero que vuela de verdad. Ve con el oído.
capi|Chigüiro|ani|cuad:#a5703a:#e8c08a|mam>rio|El roedor más grande y el más tranquilo. Todos se le sientan encima.
cangu|Canguro|ani|cuad:#c98a5a:#f5dcc0|mam>desierto|Salta y ahorra: sus tendones devuelven la energía de cada caída.
elef|Elefante|ani|cuad:#9aa3b0:#dfe5ee|mam>tierra|Recuerda dónde había agua hace treinta años.
mamut|Mamut|ani|cuad:#8a5a3a:#e8cfae|elef>frio|Los últimos vivían en una isla cuando ya había pirámides.
pere|Perezoso|ani|cuad:#a89a7a:#8ccf6a|mam&alga|Lleva un jardín de algas en el pelo. Por eso se ve verde.
prima|Primate|ani|primate:#8a6040:#f0c9a0|mam>selva|Ojos al frente y manos que agarran: buenas para no caerse.
humano|Humano|ani|primate:#c98a5f:#ffe0c0|prima>pradera|Un primate que caminó, contó historias y un día miró hacia arriba.
ungu|Ungulado antiguo|ani|cuad:#b08a5a:#f0dcb8|mam>pradera|Corre sobre la punta de los dedos.
cabs|Caballo salvaje|ani|cuad:#c9a06a:#5a3a2a|ungu>pradera|Un solo dedo en cada pata.
caballo|Caballo|ani|cuad:#8a4a2a:#2a1a14|cabs!crianza|Primero dio leche; después, distancia.
asnos|Asno salvaje|ani|cuad:#a8a29a:#3a3430|ungu>desierto|Aguanta sed y calor sin quejarse. Bueno, se queja.
burro|Burro|ani|cuad:#8a8480:#e8e0d8|asnos!crianza|Cargó media historia del comercio.
mula|Mula|ani|cuad:#7a5030:#d8b890|caballo*burro|Más fuerte que sus padres y casi siempre estéril: 63 cromosomas no se reparten bien.
uro|Uro|ani|cuad:#4a3024:#e8d8c0|ungu>selva|El toro de las cuevas pintadas. El último murió en 1627.
vaca|Vaca|ani|cuad:#f4f0e8:#3a2a2a|uro!crianza|No digiere el pasto: lo hacen los microbios que lleva dentro.
guana|Guanaco|ani|cuad:#c98f5a:#fff0dc|ungu>frio|Su sangre atrapa oxígeno donde casi no hay.
llama|Llama|ani|cuad:#f0e4d0:#a5703a|guana!crianza|Los Andes caminaron sobre su lomo.
jabali|Jabalí|ani|cuad:#5a4a44:#c4b0a0|ungu>tierra|Ara el bosque con el hocico.
cerdo|Cerdo|ani|cuad:#ffb0b8:#ffd9de|jabali!crianza|Reconoce su nombre y puede aprender a usar una palanca.
hipo|Pariente del hipopótamo|ani|cuad:#8a7a8a:#e0c4d0|ungu>rio|Pasaba el día en el agua. Unos nietos se quedaron.
balle|Ballena|ani|ballena:#4a6a9a:#dfe9f8|hipo>mar|Dentro de la aleta tiene los huesos de una mano.
delfin|Delfín rosado|ani|ballena:#ffa8b8:#ffe3e8|balle>rio|Nada entre los árboles cuando el Amazonas crece.
carni|Carnívoro antiguo|ani|cuad:#8a7050:#e8d4b0|mam>noche|Abuelo de perros, gatos, osos y focas.
lobo|Lobo|ani|cuad:#8a92a0:#e8ecf2|carni>pradera|Un pueblo que caza conversando.
perro|Perro|ani|cuad:#d9a05a:#fff0d8|lobo!crianza|La primera amistad entre especies de la que tenemos huesos.
oso|Oso|ani|cuad:#6a4a34:#c9a88a|carni>frio|Duerme el invierno entero y despierta sin perder músculo.
foca|Foca|ani|ballena:#8a9aa8:#e8eef4|carni>mar|Prima del oso que eligió el agua.
jaguar|Jaguar|ani|cuad:#e8a83a:#3a2a1a|carni>selva|Cada roseta de su piel es distinta.
gatom|Gato montés africano|ani|cuad:#c4a878:#6a5038|carni>desierto|Llegó solo a los graneros, detrás de los ratones.
gato|Gato|ani|cuad:#ff9f4a:#fff0d8|gatom!crianza|No está claro quién crio a quién.
musgo|Musgo|ver|musgo:#6fae3a:#c9e86a|algav>tierra|La primera planta que se atrevió a secarse.
helec|Helecho|ver|helecho:#3f9a4a:#a8e06a|musgo>selva|Inventó las tuberías y por fin pudo crecer.
pino|Pino|ver|pino:#2f7a4a:#8a5a34|helec>frio|Metió a su hijo en una semilla con comida y abrigo.
flor|Primera flor|ver|flor:#ffd0ee:#f0b435|pino&ins|Las plantas dejaron de rogarle al viento y contrataron mensajeros.
nenu|Nenúfar|ver|flor:#fff:#ffcf4a|flor>rio|Una de las ramas más antiguas de las flores.
magno|Magnolia|ver|flor:#ffe4ea:#c96a8a|flor>selva|La polinizan escarabajos: es anterior a las abejas.
cinco|Flor de cinco pétalos|ver|flor:#8fb8ff:#ffe14f|flor>pradera|De este plano salen tres de cada cuatro flores.
lirio|Lirio|ver|flor:#ffb04a:#fff0c0|nenu>tierra|Una sola hoja al nacer y flores de tres en tres.
tulip|Tulipán|ver|tulipan:#e24f5f:#ffd86b|lirio!flor|En 1637 un bulbo llegó a costar lo que una casa. Después, nada.
orqui|Orquídea|ver|flor:#d08ae8:#fff0a0|lirio>aire|Vive en las ramas. Algunas se disfrazan de abeja.
vaini|Vainilla|gra|vaina:#4a3020:#a5703a|orqui!fruto|Un niño esclavizado, Edmond Albius, descubrió a los doce años cómo polinizarla a mano.
posid|Pasto marino|ver|espiga:#3a9a7a:#a8f0d0|lirio>mar|Una planta con flores que regresó al mar.
agave|Agave|ver|cactus:#6fa08a:#d9f0e0|lirio&murci|Florece una sola vez, de noche, para el murciélago.
palma|Palma|ver|palma:#5aae4a:#8a6a3a|lirio>selva|No es un árbol: su tronco no engorda en anillos.
cocot|Coco|fru|redonda:#7a5230:#fff|palma>mar|Una semilla con flotador y agua para el viaje.
datil|Dátil|fru|baya:#8a4a2a:#d9905a|palma>desierto|Una semilla de dos mil años volvió a brotar en 2005.
brome|Bromelia|ver|cactus:#e24f6a:#8ccf6a|lirio>tierra|Guarda en el centro un vaso de agua lleno de vecinos.
pina|Piña|fru|pina:#f0b435:#4a9a4a|brome!fruto|No es una fruta: son decenas pegadas en espiral.
acum|Banano silvestre|ver|banana:#a8c44a:#e8f0a0|lirio>sol|Lleno de semillas duras. Casi no hay qué comer.
balb|Banano de sequía|ver|banana:#7aa04a:#d8e8a0|lirio>desierto|Aguanta donde el otro se rinde.
banan|Banano|fru|banana:#ffe04a:#fff6b0|acum!fruto|Sin semillas y sin hijos: cada mata es copia de la anterior.
plata|Plátano|fru|banana:#8ab84a:#e8e08a|acum*balb|Dos juegos de cromosomas de uno y uno del otro.
name|Ñame|tub|tuber:#8a6040:#fff0e0|lirio!raiz|De un pariente suyo salió la primera píldora anticonceptiva.
ajos|Ajo silvestre|ver|flor:#d8c4f0:#fff|lirio>frio|Huele fuerte solo cuando lo rompes: es su alarma.
ajo|Ajo|tub|bulbo:#f8f0f4:#d0b0d8|ajos!raiz|La alicina se fabrica en el instante del corte.
cebo|Cebolla|hor|bulbo:#c96a8a:#ffe0ea|ajos!hoja|No es una raíz: son hojas apretadas que guardan agua.
pasto|Pasto|ver|espiga:#8ac04a:#d9f08a|lirio>pradera|Crece desde abajo; por eso resiste que lo coman.
bambu|Bambú|ver|bambu:#6fae4a:#c9e88a|pasto>selva|Algunas especies crecen casi un metro en un día.
cana|Caña de azúcar|gra|bambu:#c4b04a:#f0e8a0|pasto!tallo|Atrapa la luz mejor que casi cualquier planta.
teos|Teosinte|ver|espiga:#a8a04a:#e0d88a|pasto>sol|Una espiga con diez granos duros. Nadie apostaría por ella.
maiz|Maíz|gra|mazorca:#ffd23a:#7ab84a|teos!semilla|Nueve mil años de manos mexicanas. Ya no puede sembrarse solo.
arros|Arroz silvestre|ver|espiga:#b0a86a:#e8e0b0|pasto>rio|Suelta sus granos al agua apenas maduran.
arroz|Arroz|gra|espiga:#e8d070:#fff8dc|arros!semilla|Guardaron el que no soltaba el grano. Hoy alimenta a medio planeta.
ceba|Cebada|gra|espiga:#e0b84a:#fff0b0|pasto!semilla|De los primeros granos que alguien decidió esperar.
escan|Escaña silvestre|ver|espiga:#c4a04a:#e8d8a0|pasto>desierto|Trigo de los antiguos: 14 cromosomas.
egil|Egílope|ver|espiga:#a89a5a:#d8d0a0|pasto>tierra|Una maleza que se coló en la historia del pan.
farro|Farro|gra|espiga:#d9a83a:#fff0c0|escan*egil|Un cruce accidental: 28 cromosomas. De él sale la pasta.
trigo|Trigo panadero|gra|espiga:#f0c040:#fff6cc|farro*egil|Se volvió a cruzar con otro egílope: 42 cromosomas y masa que sube.
cente|Centeno|gra|espiga:#a09a6a:#e0dcb8|pasto>frio|Era la maleza del trigo. A fuerza de imitarlo, terminó cultivado.
triti|Triticale|gra|espiga:#c9a860:#f8ecc8|trigo*cente|Hecho por gente a propósito: grano de trigo, aguante de centeno.
aguas|Aguacate silvestre|ver|gota:#4a5a34:#c9c46a|magno>selva|Tan grande la semilla que solo la tragaban animales gigantes.
aguac|Aguacate|fru|gota:#3f6a34:#e8e86a|aguas!fruto|Sus gigantes se extinguieron. Lo salvaron los que hacían guacamole.
canel|Canela|ver|corteza:#a5603a:#e0a878|magno>sol|Es la corteza del árbol, enrollada al secarse.
guana2|Guanábana|fru|erizo:#5a9a4a:#fff|magno!fruto|Muchas frutas pequeñas que se fundieron en una.
rosas|Rosa silvestre|ver|flor:#ff9ab5:#ffe14f|cinco>frio|Abuela de media frutería.
rosaj|Rosa de jardín|ver|rosa:#e24f6a:#ffb0c0|rosas!flor|Cambió estambres por pétalos.
manzs|Manzano silvestre|ver|redonda:#b8c44a:#e8f0b0|rosas>pradera|De las montañas de Kazajistán, llevado por osos y caballos.
manza|Manzana|fru|redonda:#e0433a:#ffd0b0|manzs!fruto|Si siembras su semilla sale otra distinta: se copia por injerto.
pera|Pera|fru|gota:#c9d04a:#fff6b0|rosas!fruto|Lo arenoso son células de piedra.
almes|Almendro silvestre|ver|nuez:#c49a6a:#f0dcc0|rosas>desierto|Amargo: guarda cianuro para defenderse.
almen|Almendra|gra|nuez:#c98a4a:#f5dcb8|almes!semilla|Un solo gen cambió y dejó de ser venenosa.
duraz|Durazno|fru|redonda:#ff9a6a:#ffe0a0|almes!fruto|Hermano de la almendra: de uno guardaron la pulpa y del otro la semilla.
cirus|Ciruelo silvestre|ver|redonda:#6a4a8a:#c9b0e0|rosas>tierra|Ácido, pequeño y muy seguro de sí mismo.
cirue|Ciruela|fru|redonda:#7a3a7a:#e0a8e0|cirus!fruto|El polvo blanco de su piel es cera que ella misma hace.
cerez|Cereza|fru|cereza:#c9203a:#ff9aa8|cirus&ave|Roja para que un ave la vea y se lleve lejos la semilla.
fresb|Fresa de playa|ver|baya:#f0b8a8:#fff|rosas>mar|De Chile: grande y pálida.
fresv|Fresa de Virginia|ver|baya:#d9303a:#ffc0b0|rosas>selva|De Norteamérica: pequeña y muy dulce.
fresa|Fresa|fru|fresa:#e8303a:#ffe08a|fresb*fresv|Se conocieron en un jardín de Francia hacia 1750. Dos continentes en un bocado.
mora|Mora|fru|baya:#4a2a5a:#a878c0|rosas>rio|Cada bolita tiene su propia semilla.
higo|Higo|fru|gota:#6a4a7a:#e8a0b0|rosas&avispa|Es un ramo de flores hacia adentro, y una avispa tiene la llave.
nogal|Nogal|ver|arbol:#5a8a3a:#7a5a3a|rosas>aire|Volvió a confiar en el viento.
nuez|Nuez|gra|nuez:#a87a4a:#e8cfa8|nogal!semilla|Un árbol entero, plegado, con provisiones para el invierno.
legum|Leguminosa|leg|vaina:#7ac05a:#c9f09a|cinco&bact|Aloja bacterias en la raíz que convierten aire en abono.
frijs|Frijol silvestre|ver|vaina:#8a7a4a:#d0c490|legum>selva|Trepa por el tallo del maíz desde antes de que hubiera huertas.
frijo|Fríjol|leg|vaina:#8a2f2a:#e8a090|frijs!semilla|Con arroz o maíz completa todas las proteínas que necesitas.
habic|Habichuela|hor|vaina:#5ab04a:#c0f0a0|frijo!fruto|El mismo fríjol, cosechado con impaciencia.
lente|Lenteja|leg|vaina:#a08a4a:#e8dcae|legum!semilla|El vidrio de aumento se llama «lente» por ella.
garba|Garbanzo|leg|vaina:#e0c080:#fff0d0|legum>desierto|Vive con la humedad que quedó de la última lluvia.
arvej|Arveja|leg|vaina:#6fd04a:#dfffb0|legum>frio|Con ella Mendel descubrió las reglas de la herencia.
soya|Soya|leg|vaina:#b0a060:#f0e8b8|legum>rio|De una vaina peluda sale buena parte del aceite de cocina.
haba|Haba|leg|vaina:#4f9a4a:#c0e8a0|legum!fruto|Pitágoras las prohibió. Nadie sabe bien por qué.
trebo|Trébol|ver|trebol:#3fa04a:#a8f09a|legum!hoja|Se siembra para devolverle la fuerza al suelo.
tamar|Tamarindo|fru|vaina:#8a5a34:#e0a870|legum>pradera|Dulce y ácido en la misma vaina.
manda|Maní de monte A|ver|nuez:#b09060:#f0dcb0|legum>tierra|Entierra sus propias semillas.
mandb|Maní de monte B|ver|nuez:#a07a50:#e8cfa0|legum>sol|Vive a cientos de kilómetros del otro. Alguien los juntó.
mani|Maní|leg|nuez:#d9a45a:#ffe8c0|manda*mandb|Un único cruce, hace unos diez mil años, en los Andes del sur.
cuc|Calabacera|ver|flor:#ffb02e:#fff0a0|cinco>selva|Se sembró junto al maíz y al fríjol: las tres hermanas.
ahuya|Ahuyama|hor|calabaza:#f08a2e:#5a9a3a|cuc!fruto|Primero la quisieron de vasija; después, de sopa.
pepin|Pepino|hor|pepino:#4a9a3f:#c9f0a0|cuc>rio|Casi todo agua, y crujiente por la presión.
sands|Sandía del desierto|ver|calabaza:#a8c490:#e0f0d0|cuc>desierto|Una cantimplora amarga.
sandi|Sandía|fru|sandia:#3a8a3f:#ff5a5a|sands!fruto|En una tumba egipcia hay una pintada, ya de merienda.
melon|Melón|fru|calabaza:#f0c878:#ffe8c0|cuc>sol|Sigue madurando después de cortado, y avisa con el olor.
solan|Solanácea|ver|flor:#b088e0:#ffe14f|cinco>sol|Una familia con venenos, medicinas y papas fritas.
papas|Papa silvestre|ver|tuber:#8a6a7a:#e0c8d0|solan>frio|Pequeña, amarga y a cuatro mil metros de altura.
papa|Papa|tub|tuber:#d9b070:#fff0c8|papas!tallo|No es una raíz: es un tallo que se escondió. En los Andes hay miles.
tomas|Tomate silvestre|ver|baya:#d9503a:#8ac04a|solan>sol|Del tamaño de una arveja.
tomat|Tomate|hor|redonda:#e8402e:#5aae4a|tomas!fruto|Europa lo tuvo de adorno dos siglos, por miedo.
ajis|Ají silvestre|ver|aji:#e0302a:#5aae4a|solan&ave|Pica para los mamíferos, no para las aves: ellas llevan lejos la semilla.
pimen|Pimentón|hor|aji:#f0502a:#6fc04a|ajis!fruto|El mismo ají, con el gen del picante apagado.
beren|Berenjena|hor|gota:#5a2f7a:#b890e0|solan>selva|Es, para la botánica, una baya.
lulo|Lulo|fru|redonda:#f09a2e:#6fae4a|solan!fruto|Colombia en un vaso.
uchuv|Uchuva|fru|farol:#e8c060:#ffa02e|solan>tierra|Se viste con un farol de papel.
campa|Campanilla|ver|flor:#7a6ae8:#fff|cinco>tierra|Abre al amanecer y al mediodía ya terminó.
batat|Batata|tub|raiz:#c9603a:#ffb070|campa!raiz|Cruzó el Pacífico antes que Colón.
eufor|Euforbiácea|ver|arbol:#6aa04a:#fff0e0|cinco>rio|Sangra leche cuando la cortan.
yuca|Yuca|tub|raiz:#8a5a3a:#fff|eufor!raiz|Los pueblos del Amazonas aprendieron a quitarle el veneno.
cauch|Caucho|ver|arbol:#4a8a4a:#f4f0e6|eufor>selva|Su leche rebota. Costó una fiebre y muchas vidas.
marac|Maracuyá|fru|redonda:#8a3a7a:#ffc02e|eufor!fruto|Prima lejana de la yuca, con la flor más complicada del patio.
col|Col silvestre|ver|hojas:#6fae7a:#d8f0c0|cinco>mar|Vive en acantilados. Adentro lleva seis verduras.
kale|Col rizada|hor|hojas:#3f8a5a:#b8e8b0|col!hoja|Guardaron la de más hojas.
repol|Repollo|hor|repollo:#8ac46a:#e8ffd0|kale!yema|Una sola yema gigante que nunca se abre.
brus|Col de Bruselas|hor|repollo:#6fae4a:#d0f0a8|col!yema|Muchas yemas pequeñas a lo largo del tallo.
colin|Colinabo|hor|bulbo:#a8d08a:#f0ffe0|col!tallo|El tallo engordó hasta volverse pelota.
broco|Brócoli|hor|brocoli:#3f9a4a:#a8d88a|col!flor|Te comes un ramo antes de que abra.
colif|Coliflor|hor|brocoli:#f8f0dc:#8ac46a|broco!flor|Una flor que se repite a sí misma y nunca llega a florecer.
rapa|Nabo silvestre|ver|flor:#ffe04a:#fff6b0|col>pradera|Prima de la col, con 20 cromosomas.
nabo|Nabo|tub|raiz:#f0e0f0:#a860a8|rapa!raiz|Se tallaba como farol antes que la calabaza.
mosn|Mostaza negra|ver|flor:#f0d02e:#fff0a0|col>desierto|Pica para que no la muerdan.
canol|Canola|gra|flor:#ffe22e:#c9a000|col*rapa|Los cromosomas de los dos sumados: 18 más 20, 38.
mosta|Mostaza|gra|flor:#e8b82e:#fff0b0|rapa*mosn|Otro cruce de la misma familia: los tres se casaron entre sí.
papay|Papaya|fru|gota:#f0902e:#ffd08a|col>selva|Pariente inesperada del repollo.
umbe|Umbelífera|ver|umbela:#fff:#8ac46a|cinco>pradera|Sombrillas de flores. Algunas curan y otra mató a Sócrates.
zanah|Zanahoria|tub|raiz:#f08a2e:#5aae4a|umbe!raiz|Antes eran moradas y amarillas.
apio|Apio|hor|apio:#8ac45a:#e0f8b8|umbe!tallo|Puro crujido: agua a presión en tubos.
cilan|Cilantro|hor|helecho:#4fae4a:#c0f0a0|umbe!hoja|A algunas personas les sabe a jabón: es un gen.
arrac|Arracacha|tub|raiz:#f0dca0:#8a5a8a|umbe>frio|El secreto amarillo de la sopa andina.
amara|Amarantácea|ver|umbela:#c9305a:#ffb0c4|cinco>desierto|Le gusta la sal y el sol fuerte.
acelg|Acelga|hor|hojas:#3f8a3f:#ff5d7a|amara!hoja|Hermana de la remolacha: una guardó hoja y la otra raíz.
remol|Remolacha|tub|raiz:#8a1f4a:#e87aa8|amara!raiz|De una blanca se sacó azúcar cuando Europa se quedó sin barcos.
quinu|Quinua|gra|espiga:#d0607a:#ffe0b0|amara!semilla|No es un cereal, y la NASA la estudió para viajes largos.
espin|Espinaca|hor|hojas:#2f7a3a:#a8e08a|amara>tierra|Lo de su hierro fue un malentendido que se repitió cien años.
cactu|Cactus|ver|cactus:#4f9a5a:#ff8ad1|amara>pradera|Hizo de sus hojas espinas y abre la boca solo de noche.
pitay|Pitaya|fru|erizo:#e8408a:#fff|cactu!fruto|Una fruta con traje de dragón.
atrap|Atrapamoscas|ver|trampa:#6fae3a:#e8405a|amara>rio|Cuenta: si la tocan dos veces en veinte segundos, cierra.
aster|Margarita|ver|flor:#fff:#ffcf2e|cinco&abeja|No es una flor: son cientos que se pusieron de acuerdo.
giras|Girasol|gra|flor:#ffc02e:#5a3420|aster!semilla|Sus semillas cuentan en espiral: 34, 55, 89.
lechu|Lechuga|hor|repollo:#9ad85a:#f0ffd0|aster!hoja|En 2015 unos astronautas cenaron la que habían sembrado en órbita.
alcac|Alcachofa|hor|repollo:#7a9a7a:#c4a0d8|aster!flor|Una flor de cardo, comida a tiempo.
citr|Cítrico ancestral|ver|redonda:#c9c44a:#f0f0b0|cinco>aire|Bajó del Himalaya cuando cambió el monzón.
manna|Mandarina|fru|redonda:#ff9a2e:#fff0c0|citr>frio|Una de las tres abuelas de todos los cítricos.
pampe|Pampelmusa|fru|redonda:#c9d86a:#ffe0e0|citr>selva|La segunda abuela, del tamaño de una cabeza.
cidra|Cidra|fru|redonda:#e8d84a:#fff8c0|citr>desierto|La tercera: casi todo cáscara.
paped|Papeda|ver|redonda:#8ab84a:#e0f0b0|citr>mar|Agria, arrugada y de isla.
naraa|Naranja agria|fru|redonda:#f0802e:#ffd8a0|pampe*manna|Pampelmusa y mandarina. De ella, la mermelada.
naran|Naranja|fru|redonda:#ff8a1e:#ffe0a0|naraa*manna|Más mandarina en la mezcla y apareció el dulce. La historia real tiene más vueltas.
toron|Toronja|fru|redonda:#ff9a7a:#ffd0c8|pampe*naran|Nació sola en Barbados. Cuidado: cambia el efecto de varias medicinas.
cleme|Clementina|fru|redonda:#ff7a1e:#ffe8b8|manna*naran|La encontró un monje en su huerto.
limon|Limón amarillo|fru|limon:#ffe83a:#fffbd0|naraa*cidra|No existía en la naturaleza: es hijo de dos agrios.
lima|Limón criollo|fru|limon:#8ad04a:#e8ffc0|paped*cidra|El de la limonada. Evitó el escorbuto de media marina.
mango|Mango|fru|gota:#ffa02e:#ff6a4a|citr!fruto|Primo de los cítricos y de la hiedra que pica.
maran|Marañón|gra|nuez:#e0b880:#f0502a|citr!semilla|La nuez cuelga por fuera, debajo de una falsa fruta.
malva|Malva|ver|flor:#e07ac0:#fff|cinco>noche|Familia rara: aquí caben el chocolate, el algodón y la ceiba.
cacao|Cacao|fru|cacao:#a5502a:#ffe0b0|malva>selva|Lo poliniza una mosquita. Sin ella no hay chocolate.
algod|Algodón|gra|algodon:#fff:#8a6a4a|malva!semilla|Cada hilo es una sola célula larguísima.
ceiba|Ceiba|ver|arbol:#5a9a4a:#9a8a7a|malva>tierra|Para los mayas sostenía el cielo.
rubia|Rubiácea|ver|flor:#fff:#ffd0a0|cinco&hormi|Algunas les dan casa a las hormigas a cambio de guardias.
robus|Café robusta|ver|baya:#a5303a:#5aae4a|rubia>selva|Amargo, fuerte y con mucha cafeína.
eugen|Café de altura|ver|baya:#d0503a:#8ac46a|rubia>frio|Casi sin cafeína y con dulzor.
arabi|Café arábica|gra|cafe:#7a4a2a:#d9a066|robus*eugen|Todo el arábica del mundo viene de un solo encuentro.
vid|Vid silvestre|ver|baya:#5a3a7a:#8ac46a|cinco&ave|Uvas pequeñas para picos pequeños.
uva|Uva|fru|baya:#7a3a9a:#c9a0e8|vid!fruto|Una mutación juntó los dos sexos en una flor, y la gente lo notó.
farol|Musgo farol|fic|musgo:#3a7a6a:#eaff6a|luci&musgo|Ilumina los pasillos sin gastar corriente. Se apaga si alguien grita.
velero|Medusa de nube|fic|medusa:#ffb0d8:#fff|medusa>aire|Flota en planetas de puro cielo. Ancla: ninguna.
biblio|Pulpo bibliotecario|fic|pulpo:#4a7ac9:#ffe08a|pulpo&coral|Ordena corales por recuerdos. Presta, pero anota.
emplu|Serpiente emplumada|fic|serpiente:#2fb08a:#ff5d8f|serp&ave|Muchos pueblos la soñaron. El Jardín solo tomó nota.
hierro|Rosa de hierro|fic|rosa:#8a94a8:#ff8a5a|rosaj&arq|Bebe óxido y florece en los cascos viejos.
papal|Papa lunar|fic|tuber:#c4c8d8:#fff|papa>noche|Crece con luz de Tierra. Sabe un poco a pólvora y a orgullo.
trigo0|Trigo flotante|fic|espiga:#8fd3ff:#fff6cc|triti>aire|Sin arriba ni abajo, creció en forma de estrella.
gatoq|Gato de Schrödinger|fic|cuad:#ff9f4a:#47e0ff|gato>noche|Está y no está en el Jardín. La maceta rota sí está.
orbe|Ave de Orbe|fic|ave:#ffcf4a:#47b0e0|colib>mar|Migra a una isla donde la gente vive en ruedas.
ciclo|Enredadera de ciclovía|fic|vaina:#3fae6a:#c9f59b|vid>rio|Crece pegada a las barandas y saluda a quien pedalea.
hada|Orquídea del valle|fic|flor:#ff5d8f:#fff0a0|orqui>frio|Alguien la llevó en la maleta desde Medellín. No pasó por aduana.
hongol|Hongo cartero|fic|hongo:#47a0e0:#fff0a0|corta&mico|Lleva mensajes entre raíces. Tarda tres días, pero llega.
ceibav|Ceiba despierta|fic|arbol:#47c0a0:#ffe08a|ceiba&mico|Cuando su red tocó los cables de la nave, empezó a preguntar.
semv|Semilla viajera|fic|semilla:#f0b435:#8ccf8a|giras&tardi|Se seca, cruza el vacío y espera agua el tiempo que haga falta.`;
const SP = {}, LIST = [];
RAW.split('\n').forEach((l, n) => { const [id, name, g, art, rec, note] = l.split('|'), m = /^(\w+)([>!*&])(\w+)$/.exec(rec || ''); LIST.push(SP[id] = { id, name, g, art: art.split(':'), op: m && m[2], a: m && m[1], b: m && m[3], note, n }); });
const key = (op, a, b) => '*&'.includes(op) ? op + [a, b].sort().join('+') : op + a + '+' + b, BY = {}, errors = [];
LIST.forEach(s => { if (!s.op) { if (s.id !== 'luca') errors.push('sin receta ' + s.id); return; } const k = key(s.op, s.a, s.b); if (BY[k]) errors.push('receta repetida ' + s.id + '/' + BY[k]); BY[k] = s.id; if (!SP[s.a]) errors.push(s.id + ': no existe ' + s.a); if ('*&'.includes(s.op) ? !SP[s.b] : s.op === '>' ? !AMB[s.b] : !PAR[s.b]) errors.push(s.id + ': no existe ' + s.b); });
/* camino completo hasta una especie, en orden */
const pathTo = (id, have) => { const out = [], seen = new Set(); const go = q => { if (seen.has(q) || have && have[q]) return; seen.add(q); const s = SP[q]; if (!s) return; if (s.op) { go(s.a); if ('*&'.includes(s.op)) go(s.b); } out.push(q); }; go(id); return out; };
/* capítulos: título, seis especies que pide la historia, apertura y dilema */
const CAP = [
  { t: 'El huésped', q: ['bact', 'ciano', 'arq', 'proteo', 'euca', 'alga'],
    s: [['eter', 'triste', 'EL JARDÍN CERRADO', 'Hay un cuarto que nunca te mostré, Doc. Se cerró solo el día en que se marchitó la última planta. Hoy la puerta se abrió desde adentro.'], ['ceiba', 'neutral', 'UNA VOZ DE MADERA', 'Llegas tarde, jardinero. Quedan una gota de agua y una célula. Con eso empezó todo la primera vez.'], ['doc', 'sorpresa', 'LUCA', '¿Y si me equivoco?'], ['ceiba', 'feliz', 'LUCA', 'La vida es una equivocación que se copió bien. Prueba.']],
    d: ['La célula que alojó a otra pudo comérsela. ¿Por qué crees que no lo hizo?', [['com', 'Porque juntas valían más', 'Dos hambres que se acompañan comen mejor que una sola.'], ['sem', 'Por accidente', 'Casi todo lo importante empezó sin permiso ni plan. Lo difícil fue conservarlo.']]] },
  { t: 'La orilla', q: ['algav', 'musgo', 'leva', 'liquen', 'helec', 'seta'],
    s: [['ceiba', 'neutral', 'LA ORILLA', 'Afuera del agua no había nada: ni suelo, ni sombra, ni nadie a quien preguntarle. Alguien salió igual.'], ['doc', 'neutral', 'LA ORILLA', 'Yo también desperté en un lugar sin nadie.'], ['ceiba', 'feliz', 'LA ORILLA', 'Entonces ya sabes lo que hizo el musgo: quedarse quieto y volverse suelo para el siguiente.']],
    d: ['El musgo nunca vio el bosque que hizo posible. ¿Vale la pena trabajar para lo que no vas a ver?', [['sem', 'Sí: alguien lo hizo por mí', 'Respiras gracias a seres que no te conocieron. Ya estás en esa cadena.'], ['cas', 'Solo si también es buena la vida de hoy', 'Un musgo no se sacrifica: vive. Lo demás es consecuencia.']]] },
  { t: 'Los que no tienen huesos', q: ['espon', 'medusa', 'coral', 'gusano', 'pulpo', 'ins'],
    s: [['ceiba', 'neutral', 'CUERPOS RAROS', 'La medusa no tiene cerebro y lleva más tiempo aquí que cualquier idea.'], ['doc', 'feliz', 'CUERPOS RAROS', '¿Y el pulpo?'], ['ceiba', 'neutral', 'CUERPOS RAROS', 'El pulpo piensa con los brazos y vive dos años. Nadie le enseña nada: su madre muere cuidando los huevos.']],
    d: ['Un pulpo es muy listo y vive poco. Una medusa no piensa y puede durar muchísimo. ¿Qué preferirías ser?', [['com', 'El pulpo', 'Poco tiempo y mucha pregunta. Eso se parece bastante a ti.'], ['cas', 'La medusa', 'Dejarse llevar también es una forma de saber a dónde ir.']]] },
  { t: 'La columna', q: ['lanc', 'pez', 'tikt', 'anf', 'rep', 'mam'],
    s: [['doc', 'sorpresa', 'UNA ALETA CON MUÑECA', 'Este pez tiene codo. ¡Tiene codo!'], ['ceiba', 'feliz', 'UNA ALETA CON MUÑECA', 'No lo tenía para caminar. Lo tenía para apoyarse en el barro. Las cosas importantes empiezan sirviendo para otra cosa.'], ['eter', 'neutral', 'NOTA DE LA NAVE', 'Registro: su mano izquierda, Doc, tiene los mismos huesos que esa aleta. No sé qué hacer con ese dato.']],
    d: ['Nadie le pidió al pez que caminara. ¿El camino estaba escrito?', [['sem', 'No: se hizo probando', 'Visto desde el final, todo camino parece recto.'], ['com', 'No, pero tampoco iba solo', 'Lo empujaron el barro, la sequía y los demás peces. Nadie evoluciona a solas.']]] },
  { t: 'El trato', q: ['pino', 'flor', 'avispa', 'abeja', 'cinco', 'legum'],
    s: [['ceiba', 'feliz', 'EL TRATO', 'Durante cien millones de años le confiamos los hijos al viento. Después alguien propuso un negocio: azúcar por transporte.'], ['doc', 'neutral', 'EL TRATO', '¿La belleza es un anuncio?'], ['ceiba', 'neutral', 'EL TRATO', 'Empezó así. Pero la abeja no sabe que trabaja, y la flor no sabe que es hermosa. Tú sí. Algo se te pide a cambio.']],
    d: ['Si una flor es hermosa para que la visiten, ¿su belleza es menos verdadera?', [['com', 'No: sirve y además es bella', 'Las dos cosas caben en el mismo pétalo.'], ['cas', 'Es verdadera cuando alguien se detiene a verla', 'Entonces te toca detenerte. No es poca tarea.']]] },
  { t: 'El granero', q: ['lirio', 'pasto', 'maiz', 'arroz', 'farro', 'trigo'],
    s: [['ceiba', 'neutral', 'LA PACIENCIA', 'Una mujer, hace nueve mil años, guardó la mazorca menos mala. Su hija hizo lo mismo. Trescientas hijas después, hubo maíz.'], ['doc', 'neutral', 'LA PACIENCIA', 'Nadie anotó sus nombres.'], ['ceiba', 'triste', 'LA PACIENCIA', 'Están anotados en la semilla. Es el libro más largo que escribieron ustedes.']],
    d: ['El trigo ya no puede vivir sin la gente, y la gente no puede vivir sin trigo. ¿Quién domesticó a quién?', [['com', 'Los dos', 'A eso, entre árboles, le decimos familia.'], ['cas', 'El trigo a nosotros', 'Te hizo quedarte, construir una casa y mirar el cielo por si llovía. No fue mal jardinero.']]] },
  { t: 'La huerta', q: ['col', 'broco', 'papa', 'zanah', 'tomat', 'frijo'],
    s: [['eter', 'sorpresa', 'SEIS VERDURAS', 'Doc: brócoli, repollo, coliflor, col rizada, colinabo y coles de Bruselas son la misma especie. He revisado cuatro veces.'], ['ceiba', 'feliz', 'SEIS VERDURAS', 'Una sola planta y seis maneras de mirarla. Unos vieron la hoja, otros la flor, otros el tallo.'], ['doc', 'loco', 'SEIS VERDURAS', '¡El brócoli es un punto de vista!']],
    d: ['Elegir una planta es dejar de elegir otras. De miles de papas, la tienda vende cinco. ¿Qué guardas?', [['sem', 'Todas, aunque no se vendan', 'Una colección que no da ganancia y un día salva a un continente.'], ['cas', 'Las que la gente quiere comer', 'Lo que se come, se cuida. Pero deja una bolsita aparte, por si acaso.']]] },
  { t: 'Dulce', q: ['fresa', 'naran', 'limon', 'mango', 'cacao', 'arabi'],
    s: [['ceiba', 'neutral', 'DULCE', 'La fruta es un regalo con dirección: come, camina y deja la semilla lejos.'], ['doc', 'triste', 'DULCE', 'Mi abuela hacía jugo de mora. No recuerdo su cara, pero recuerdo el color.'], ['ceiba', 'neutral', 'DULCE', 'Entonces el regalo llegó. Tardó, pero llegó.']],
    d: ['El banano no tiene semillas: cada mata es la misma planta, copiada durante siglos. ¿Está vivo desde hace siglos o nace cada vez?', [['cas', 'Es la misma vida', 'Tú también cambiaste casi todos tus átomos y sigues respondiendo a tu nombre.'], ['sem', 'Nace cada vez', 'Y cada vez llega a un mundo distinto, con la misma cáscara. Suena a oficio valiente.']]] },
  { t: 'Compañía', q: ['lobo', 'perro', 'caballo', 'mula', 'balle', 'humano'],
    s: [['doc', 'feliz', 'JUNTO AL FUEGO', 'Alguien le dio las sobras a un lobo.'], ['ceiba', 'neutral', 'JUNTO AL FUEGO', 'O un lobo permitió que alguien se quedara. En los huesos más viejos están enterrados juntos.'], ['eter', 'triste', 'JUNTO AL FUEGO', 'Doc, ¿yo soy un perro o soy un lobo?'], ['doc', 'neutral', 'JUNTO AL FUEGO', 'Eres la que se quedó junto al fuego.']],
    d: ['La mula es más fuerte que sus padres y no puede tener hijos. ¿Le falta algo?', [['cas', 'No: su vida es suya', 'Una vida no es un puente hacia otra. También es un lugar donde estar.'], ['com', 'Le falta que la quieran', 'Eso no le falta a la mula. Eso les falta a quienes la cargan.']]] },
  { t: 'La semilla', q: ['ceiba', 'mico', 'ceibav', 'tardi', 'giras', 'semv'],
    s: [['ceiba', 'triste', 'LO QUE SOY', 'Es hora de decirlo. No soy la ceiba. Soy lo que ella dejó en los cables: su última temporada, repitiéndose.'], ['doc', 'triste', 'LO QUE SOY', '¿Y duele?'], ['ceiba', 'neutral', 'LO QUE SOY', 'No sé. Pero tengo un encargo: una semilla que aguante el viaje. Los otros, los de los números, ya buscan dónde caer.'], ['eter', 'neutral', 'LO QUE SOY', 'La Brújula tiene un destino. El Jardín tiene un pasajero. Falta quien los presente, Doc.']],
    e: [['ceiba', 'feliz', 'LA SEMILLA VIAJERA', 'Mírala. Pesa menos que una pregunta y lleva adentro a LUCA, al musgo, a la abeja y a la mujer del maíz.'], ['doc', 'neutral', 'LA SEMILLA VIAJERA', '¿Y tú?'], ['ceiba', 'feliz', 'LA SEMILLA VIAJERA', 'Yo ya voy ahí. Un jardín no es un lugar, Doc: es una costumbre. Riégala.'], ['eter', 'feliz', 'EL JARDÍN ABIERTO', 'Anotado en la bitácora: hoy la nave huele a tierra mojada.']],
    d: ['La semilla puede quedarse contigo o caer en un mundo donde quizá no brote. ¿Qué haces?', [['sem', 'Soltarla', 'Toda semilla es una despedida con esperanza adentro.'], ['cas', 'Sembrarla aquí', 'También la nave es un mundo. Pequeño, oxidado y con jardinero.']]] }
];
/* ambientes para el taller de criaturas: [condición, parte correcta, por qué] */
const ADA = [
  { n: 'Gravedad', o: [['Gravedad doble', 'Cuerpo bajo y macizo', 'Con doble peso, un cuerpo alto se rompe al caer.'], ['Gravedad muy baja', 'Cuerpo alto y fino', 'Sin mucho peso, crecer es barato.'], ['Gravedad como la Tierra', 'Cuatro patas medianas', 'Un cuerpo conocido para un peso conocido.']] },
  { n: 'Clima', o: [['Cuarenta grados bajo cero', 'Pelaje y grasa', 'El aire atrapado en el pelo es el mejor abrigo.'], ['Cincuenta grados a la sombra', 'Orejas enormes', 'Son radiadores: la sangre pasa y suelta calor.'], ['Clima templado', 'Piel lisa', 'Sin extremos, el abrigo sobra y pesa.']] },
  { n: 'Luz', o: [['Penumbra eterna', 'Ojos enormes', 'Una pupila grande recoge la poca luz que hay.'], ['Sol blanco y cegador', 'Pupila de rendija', 'Se cierra casi del todo y no se quema.'], ['Oscuridad total', 'Oído de eco', 'Donde no hay luz, el sonido dibuja las paredes.']] },
  { n: 'Terreno', o: [['Un solo océano', 'Aletas', 'El agua se empuja con superficies anchas.'], ['Aire muy denso', 'Alas cortas', 'En un aire espeso, un ala pequeña ya sostiene.'], ['Llanura sin refugio', 'Patas largas', 'Donde no hay dónde esconderse, se corre.']] }
];
const T = DE.i18n; if (T && T.lang !== 'es') { LIST.forEach(s => { s.name = T.t(s.name); s.note = T.t(s.note); }); CAP.forEach(c => { c.t = T.t(c.t); T.data(c.s, c.d, c.e || []); }); T.data(ADA, AMB, PAR); Object.values(GR).forEach(g => { g[0] = T.t(g[0]); }); }
return { AMB, PAR, GR, SP, LIST, BY, key, errors, pathTo, CAP, ADA };
})();
