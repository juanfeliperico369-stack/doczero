// Arma docs/historia/HISTORIA-COMPLETA.md: todo lo que el jugador lee de la historia, en orden y sacado de los datos reales del juego.
// Uso: node tools/historia.mjs   (la sinopsis se escribe a mano en docs/historia/SINOPSIS.md)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
const U = p => new URL('../' + p, import.meta.url), rd = f => readFileSync(U(f), 'utf8');
const ctx = { console, URLSearchParams, location: { search: '' } }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(['data', 'season2', 'season3', 'season4', 'season5', 'season6', 'season7', 'season8', 'season9', 'season10', 'engine', 'recetas', 'sombra'].map(f => rd('src/' + f + '.js')).join('\n') + '\n;globalThis.__D={LEVELS,STORY,DIALOG,CFG,C:Object.fromEntries(COMPOUNDS.map(c=>[c[0],{name:c[2]}])),M:DE.sombra.M};', ctx);
const { LEVELS, STORY, DIALOG, CFG, C, M } = ctx.__D;
const lit = (f, a, b) => { const s = rd(f), i = s.indexOf(a); return vm.runInNewContext('(' + s.slice(i + a.length, s.indexOf(b, i) + b.length - 1) + ')'); };
const CREW = lit('src/ui/6-nave-gente.js', 'const CREW = ', '\n];'), THINK = lit('src/nave.js', 'const THINK = ', '\n];');
const SN = ['Núcleo', 'Fármacos', 'Genes', 'Organismos', 'Tesis', 'Génesis', 'Tabla', 'Isla', 'Contacto', 'Disolución'];
const AX = { sem: 'si más ha sembrado', com: 'si más ha buscado compañía', cas: 'si más ha buscado su casa' }, AXC = { sem: 'sembrar', com: 'compañía', cas: 'casa' };
const EMO = { feliz: 'feliz', triste: 'triste', enojado: 'molesto', sorpresa: 'sorprendido', loco: 'eufórico' };
const who = k => k === 'doc' ? 'Doc' : k === 'eter' ? 'ÉTER' : /^c\d$/.test(k) ? CREW[+k[1]].n : k;
const say = (k, m, v) => { const w = `**${who(k)}**${EMO[m] ? ` *(${EMO[m]})*` : ''}`; return v && typeof v === 'object' ? `${w}, según lo elegido:\n\n` + Object.entries(v).map(([a, t]) => `- *${AX[a]}:* ${t}`).join('\n') : `${w}: ${v}`; };
const ttl = t => typeof t === 'object' ? Object.values(t).join(' / ') : t;
const slides = l => l.map(q => q[0] === 'dec' ? dec(q[2], q[3], q[4]) : `#### ${ttl(q[2])}\n\n${say(q[0], q[1], q[3])}`).join('\n\n');
const dec = (t, d, o) => `> **DECISIÓN · ${t}.** ${d}\n>\n` + o.map(x => `> - **${x[1]}** *(${AXC[x[0]] || x[0]})* → ${x[2]}`).join('\n');
let md = `# Doc Element · La historia completa\n\n**Una novela gráfica que se juega** · versión ${CFG.VERSION} · One Zero por Infinite Tree\n\n`;
if (existsSync(U('docs/historia/SINOPSIS.md'))) md += rd('docs/historia/SINOPSIS.md').trim() + '\n\n';
md += `## Prólogo\n\n${slides(STORY.intro)}\n\n`;
for (let s = 1; s <= 10; s++) {
  md += `## Temporada ${s} · ${SN[s - 1]}\n\n`; if (STORY[`s${s}i`]) md += `### Apertura\n\n${slides(STORY[`s${s}i`])}\n\n`;
  LEVELS.filter(l => Math.ceil(l.n / 10) === s).forEach(l => {
    md += `### ${l.n}. ${l.t}\n\n*${l.s}*\n\n` + l.talk.map(t => say(...t)).join('\n\n') + '\n\n';
    const b = l.P.filter(p => p.k === 'b' || p.k === 'n'); if (b.length) md += `**Lo que pasa en la nave.** ` + b.map(p => `*${p.t}:* ${String(p.d || '').trim()}${p.ph2 ? ' Luego: ' + String(p.ph2.d).replace(/^[A-ZÁÉÍÓÚ](?=[a-záéíóúñ ])/, c => c.toLowerCase()).replace(/[.\s]*$/, '') + '.' : ''}`).join(' ') + '\n\n';
    l.P.filter(p => p.mode === 'dil').forEach(p => { md += dec(p.t, p.d, p.o) + '\n\n'; });
    if (l.tx && l.tx.fic) md += `**Diario de Doc.** ${ttl(l.tx.fic)}\n\n`;
  });
  const e = STORY[s === 1 ? 'ending' : `s${s}e`]; if (e) md += `### Cierre\n\n${slides(e)}\n\n`;
}
md += `## Anexo A · El Espejo\n\nEn la nave se puede crear todo, también lo que hizo daño. Al crearlo por primera vez aparece una escena. El juego nunca dice cómo se fabrica de verdad. En el modo educativo no aparece.\n\n**ÉTER** abre siempre igual: La nave no prohíbe nada, Doc. Pero lo que creas te mira de vuelta.\n\n`;
Object.entries(M).forEach(([id, [a, q, l]]) => { md += `### ${C[id].name}\n\n**Lo que pasó.** ${a}\n\n**La pregunta.** *${q}*\n\n**La luz.** ${l}\n\n`; });
md += `En cada escena se elige:\n\n- **Deshacerla en átomos** → Los átomos no guardan rencor: vuelven a la bandeja, listos para ser otra cosa.\n- **Guardarla sellada y estudiarla** → Para reparar algo hay que conocerlo. Queda en la bodega, con tu nombre en la etiqueta.\n\n`;
md += `## Anexo B · La tripulación\n\nCada uno despierta al terminar una temporada y da consejos.\n\n` + CREW.map(c => `### ${c.n}\n\nDespierta al terminar la temporada ${c.s}.\n\n` + c.tips.map(t => `- «${t}»`).join('\n')).join('\n\n') + '\n\n';
md += `## Anexo C · Lo que piensa ÉTER\n\nFrases que dice la nave mientras Doc camina. Cambian con cada temporada.\n\n` + THINK.map((q, i) => `**Temporada ${i + 1}.** ` + q.map(t => `«${t}»`).join(' ')).join('\n\n') + '\n\n';
const DN = { first: 'Primera molécula', hybrid: 'Molécula inventada', unstable: 'Molécula inestable', win: 'Al ganar', lose: 'Al perder', element: 'Elemento nuevo', react: 'Reacción lograda', unbal: 'Receta mal balanceada', sort: 'Mezcla separada', level: 'Nivel completo' };
md += `## Anexo D · Frases sueltas\n\n` + Object.entries(DIALOG).map(([k, l]) => `### ${DN[k] || k}\n\n` + l.map(t => say(...t)).join('\n\n')).join('\n\n') + '\n';
writeFileSync(U('docs/historia/HISTORIA-COMPLETA.md'), md); console.log('docs/historia/HISTORIA-COMPLETA.md', (md.length / 1024).toFixed(0) + ' KB', md.split(/\s+/).length + ' palabras', /undefined|\[object/.test(md) ? 'OJO: hay huecos' : 'sin huecos');
