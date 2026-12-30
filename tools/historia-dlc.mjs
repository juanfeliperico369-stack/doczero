// Arma docs/historia/HISTORIA-BIOLOGIA-Y-GRAVEDAD.md y HISTORIA-EL-BUCLE.md (para leer) y docs/biblia/CONTENIDO-DLC.md (264 recetas y 36 problemas) con los datos reales del juego.
// Uso: node tools/historia-dlc.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const U = p => new URL('../' + p, import.meta.url), rd = f => readFileSync(U(f), 'utf8');
const nada = new Proxy(function () { }, { get: () => nada, apply: () => nada });
const ctx = { console, document: nada, requestAnimationFrame: nada, DE: { fig: nada, dlc: nada, clamp: Math.min, esc: x => x, mulberry: a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } } }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(rd('src/vida_datos.js') + '\n' + rd('src/gravedad.js') + '\nDE.VOCES={};DE.__m="com";DE.dlc={modo(){},modoDe:()=>DE.__m,M:{g:{},h:{}},st:()=>({}),show(){}};DE.i18n={lang:"es",t:x=>x};\n' + rd('src/bucle.js') + '\nDE.ACTX=DE.ACTX||{};DE.vida={KX:{}};DE.dlc.M.g={stop(){}};\n' + rd('src/dlc_mas.js') + '\nglobalThis.__D=DE;\n;globalThis.__H=DE.bucle;globalThis.__V=DE.VD;globalThis.__G=DE.grav;globalThis.__M=DE.mulberry;', ctx);
const V = ctx.__V, G = ctx.__G, H = ctx.__H, W = { hilo: 'Hilo', doc: 'Doc', eter: 'ÉTER', ceiba: 'La Ceiba', bruj: 'La Brújula' };
const esc = s => s.map((x, i) => (i && s[i - 1][2] === x[2] ? '' : `*${x[2]}*\n\n`) + `**${W[x[0]]}.** ${x[3]}`).join('\n\n');
const cierre = c => { if (!c.e) return ''; if (typeof c.e !== 'function') return `**Cierre**\n\n${esc(c.e)}\n\n`; const L = ['com', 'cas', 'sem'].map(m => { ctx.__D.__m = m; return c.e(); }), k = L[0].findIndex((x, i) => x[3] !== L[1][i][3]); return `**Cierre** (cambia según lo que más elegiste)\n\n${esc(L[0].slice(0, k))}\n\n${['Compañía', 'Casa', 'Sembrar'].map((n, i) => `*Si elegiste sobre todo ${n.toLowerCase()}:* **${W[L[i][k][0]]}.** ${L[i][k][3]}`).join('\n\n')}\n\n${esc(L[0].slice(k + 1))}\n\n`; };
const modo = (n, C) => `# ${n}\n\n` + C.map((c, i) => `## ${i + 1}. ${c.t}\n\n${esc(c.s)}\n\n**La decisión.** ${c.d[0]}\n\n${c.d[1].map(o => `- «${o[1]}» → ${o[2]}`).join('\n')}\n\n${cierre(c)}`).join('');
const intro = rd('docs/historia/SINOPSIS-DLC.md');
writeFileSync(U('docs/historia/HISTORIA-BIOLOGIA-Y-GRAVEDAD.md'), `${intro}\n${modo('El Jardín', V.CAP)}${modo('La Caída', G.CAP)}`);
writeFileSync(U('docs/historia/HISTORIA-EL-BUCLE.md'), `${rd('docs/historia/SINOPSIS-EL-BUCLE.md')}\n${modo('El Bucle', H.CAP)}\n## Final de los tres cuartos\n\nSale una sola vez, cuando los tres modos llegan al capítulo 12.\n\n${esc(ctx.__D.dlcFin3)}\n`);
const N = id => V.SP[id].name, OP = { '>': 'Evolucionar', '!': 'Cultivar', '*': 'Cruzar', x: 'Cruzar', '&': 'Aliar' };
const rec = s => { if (!s.op) return 'Punto de partida'; const b = V.SP[s.b] ? N(s.b) : (V.AMB[s.b] || V.PAR[s.b] || [, s.b])[1]; return `${OP[s.op] || s.op}: ${N(s.a)} + ${b}`; };
let md = `# Anexo de contenido · Biología y Gravedad, y El Bucle\n\n> Generado con \`node tools/historia-dlc.mjs\`. No editar a mano.\n\n## 1. Las ${V.LIST.length} especies y su receta\n\n`;
for (const g in V.GR) { const L = V.LIST.filter(s => s.g === g); md += `### ${V.GR[g][0]} (${L.length})\n\n| Especie | Receta | Nota |\n|---|---|---|\n${L.map(s => `| ${s.name} | ${rec(s)} | ${s.note} |`).join('\n')}\n\n`; }
md += `## 2. Los problemas de La Caída\n\nCada problema cambia sus números en cada partida. Este es un ejemplo de dificultad media.\n\n| Capítulo | Problema | Ejemplo | Idea | Cómo sale |\n|---|---|---|---|---|\n`;
G.CAP.forEach((c, i) => c.g.forEach(id => { const q = G.P[id](ctx.__M(77), 2); md += `| ${i + 1}. ${c.t} | ${q.t} | ${q.q} | ${q.i} | ${q.e} |\n`; }));
md += `\n## 3. Los retos de El Bucle\n\nTambién cambian en cada partida. En los de camino hay que escribir el programa; en los de leer, decir qué muestra.\n\n| Capítulo | Reto | Qué pide | Idea | Cuánto cabe |\n|---|---|---|---|---|\n`;
const FORM = { ruta: 'Escribir', lee: 'Leer', regla: 'Regla', llave: 'Clave', orden: 'Ordenar', maq: 'Estados' };
H.CAP.forEach((c, i) => c.g.forEach(id => { const q = H.P[id](ctx.__M(77), 2); md += `| ${i + 1}. ${c.t} | ${q.t} | ${q.q} | ${q.i} | ${q.lim ? q.lim + ' bloques' : FORM[q.k]} |\n`; }));
writeFileSync(U('docs/biblia/CONTENIDO-DLC.md'), md);
console.log((md.length / 1024).toFixed(0) + ' KB', /undefined|\[object|NaN/.test(md) ? 'OJO: hay huecos' : 'sin huecos', [...new Set(V.LIST.map(s => s.op))].join(' '));
