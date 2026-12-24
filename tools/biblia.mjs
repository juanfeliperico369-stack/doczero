// Genera el anexo de contenido de la Biblia (docs/biblia/CONTENIDO.md) leyendo los datos reales del juego.
// Uso: node tools/biblia.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';
const U = p => new URL('../' + p, import.meta.url);
const src = ['data', 'season2', 'season3', 'season4', 'season5', 'season6', 'season7', 'season8', 'season9', 'season10', 'engine', 'recetas', 'sombra'].map(f => readFileSync(U('src/' + f + '.js'), 'utf8')).join('\n');
const ctx = { console, URLSearchParams, location: { search: '' } }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(src + '\n;globalThis.__D={LEVELS,COMPOUNDS,POLYMERS,REACTIONS,TAGS,STORY,DIFF,CFG,ELEMENTS:DE.ELEMENTS};', ctx);
const { LEVELS, COMPOUNDS, POLYMERS, REACTIONS, TAGS, STORY, CFG } = ctx.__D;
const KIND = { m: 'Síntesis', p: 'Polímero', f: 'Forja', b: 'Batalla', r: 'Reacción', s: 'Destilación', g: 'Genética', o: 'Cultivo/Clasificar', e: 'Observatorio', d: 'Puente', v: 'Vuelo', n: 'Defensa' };
const MODE = { quiz: 'Pregunta', sim: 'Señales', dil: 'Decisión' };
const SEASONS = ['Núcleo', 'Fármacos', 'Genes', 'Organismos', 'Tesis', 'Génesis', 'Tabla', 'Isla', 'Contacto', 'Disolución'];
const tg = t => String(t || '').split(',').filter(Boolean).map(x => { const k = x.replace(/\d+$/, ''), n = x.replace(/^\D+/, ''); return TAGS[k] ? TAGS[k][1] + ' ' + TAGS[k][0] + (n ? ' ' + n : '') : x; }).join(' · ');
const AX = { sem: 'sembrar', com: 'compañía', cas: 'casa' }, CREWN = ['Vega', 'Ibarra', 'Nakamura', 'Adeyemi', 'Ríos', 'Quispe', 'Duarte'], tv = v => v && typeof v === 'object' ? Object.entries(v).map(([k, t]) => `[${AX[k]}] ${t}`).join(' / ') : v;
let md = `# Anexo de contenido de Doc Element (v${CFG.VERSION})\n\n> Generado automáticamente por \`node tools/biblia.mjs\` desde los datos del juego. No editar a mano.\n\n`;
md += `**Totales:** ${LEVELS.length} niveles · ${LEVELS.reduce((a, l) => a + l.P.length, 0)} problemas · ${COMPOUNDS.length} compuestos · ${POLYMERS.length} polímeros · ${REACTIONS.length} reacciones · ${Object.keys(TAGS).length} propiedades (etiquetas).\n\n`;
md += `## 1. Niveles\n\n| Nivel | Temporada | Título | Subtítulo | Tipos de problema | Jefe final |\n|---|---|---|---|---|---|\n`;
LEVELS.forEach(l => { const c = {}; l.P.forEach(p => { const k = (MODE[p.mode] || KIND[p.k]) || p.k; c[k] = (c[k] || 0) + 1; }); const boss = l.P.filter(p => p.boss).map(p => p.t).join(', ');
  md += `| ${l.n} | ${SEASONS[Math.floor((l.n - 1) / 10)]} | ${l.t} | ${l.s} | ${Object.entries(c).map(([k, v]) => k + ' ' + v).join(', ')} | ${boss} |\n`; });
md += `\n## 2. Problemas por nivel\n\n`;
LEVELS.forEach(l => { md += `### ${l.n}. ${l.t}\n\n${l.P.map((p, i) => `${i + 1}. **${p.t}** (${(MODE[p.mode] || KIND[p.k]) || p.k}${p.boss ? ', jefe' : ''}) — ${p.d}`).join('\n')}\n\n`; });
md += `## 3. Compuestos (${COMPOUNDS.length})\n\n| Id | Fórmula | Nombre | Propiedades | Descripción |\n|---|---|---|---|---|\n` + COMPOUNDS.map(c => `| ${c[0]} | ${c[1]} | ${c[2]} | ${tg(c[4])} | ${String(c[5]).replace(/\|/g, '/')} |`).join('\n') + '\n\n';
md += `## 4. Polímeros (${POLYMERS.length})\n\n| Id | Monómeros | Nombre | Propiedades | Descripción |\n|---|---|---|---|---|\n` + POLYMERS.map(p => `| ${p[0]} | ${p[1]} | ${p[2]} | ${tg(p[3])} | ${p[4]} |`).join('\n') + '\n\n';
md += `## 5. Reacciones (${REACTIONS.length})\n\n| Id | Nombre | Ecuación | ΔH (kJ) | Descripción |\n|---|---|---|---|---|\n` + REACTIONS.map(r => `| ${r[0]} | ${r[1]} | ${r[2].replace(/@/g, '')} | ${r[3]} | ${r[4]} |`).join('\n') + '\n\n';
md += `## 6. Propiedades (etiquetas de batalla)\n\n` + Object.entries(TAGS).map(([k, v]) => `- ${v[1]} **${v[0]}** (\`${k}\`)`).join('\n') + '\n\n';
md += `## 7. Guion de la historia\n\n` + Object.entries(STORY).map(([k, sl]) => `### ${k}\n\n` + sl.map(s => s[0] === 'dec' ? `- **Decisión** · *${s[2]}* — ${s[3]}\n${s[4].map(o => `  - «${o[1]}» (${AX[o[0]]}): ${o[2]}`).join('\n')}` : `- **${s[0] === 'doc' ? 'Doc' : /^c\d/.test(s[0]) ? CREWN[+s[0][1]] : 'ÉTER'}** (${s[1]}) · *${tv(s[2])}* — ${tv(s[3])}`).join('\n')).join('\n\n') + '\n';
mkdirSync(U('docs/biblia'), { recursive: true }); writeFileSync(U('docs/biblia/CONTENIDO.md'), md);
console.log('docs/biblia/CONTENIDO.md', (md.length / 1024).toFixed(0) + ' KB');
