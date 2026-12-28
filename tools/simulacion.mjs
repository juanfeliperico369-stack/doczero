// Simulación Monte Carlo del negocio de Doc Element (24 meses desde Google Play, 20 000 escenarios por plan).
// NO es un pronóstico: combina supuestos con rangos para comparar planes y ver riesgos.
// Uso: node tools/simulacion.mjs  → docs/estrategia/simulacion.{json,md} y gráficas SVG
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../docs/estrategia/', import.meta.url); mkdirSync(OUT, { recursive: true });
let seed = 20261224; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tri = ([a, m, b]) => { const u = rnd(), c = (m - a) / (b - a); return u < c ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m)); };
const ltri = r => Math.exp(tri(r.map(Math.log))), norm = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
const MESES = 24, N = 20000;
/* supuestos: [mínimo, más probable, máximo], qué son y de dónde salen */
const A = {
  playMes: [[30, 250, 2500], 'Instalaciones al mes en Google Play', 'Supuesto propio: sin publicidad fuerte'],
  playCae: [[.93, .97, 1], 'Cuánto queda de esas instalaciones de un mes al siguiente', 'Supuesto propio'],
  niveles: [[1, 4, 20], 'Niveles que termina cada jugador (un anuncio por nivel)', 'Supuesto propio; la retención mediana a 30 días es cerca de 0,7 %'],
  ecpm: [[1, 2, 4], 'USD por mil anuncios en América Latina', 'Playio y Playwire, 2026'],
  llenado: [[.5, .75, .95], 'Parte de los anuncios que sí se muestra', 'Supuesto propio'],
  compra: [[.002, .007, .02], 'Jugadores de Play que compran todo (5 USD)', 'Supuesto propio; un poco menos que a 3 USD'],
  objetos: [[.002, .006, .02], 'Jugadores de Play que compran un objeto (cerca de 0,99 USD)', 'Supuesto propio'],
  otrasPC: [[.03, .1, .25], 'Epic, GOG, Microsoft Store e itch.io, como parte de lo que venda Steam', 'Supuesto propio'],
  dlc: [[.04, .1, .18], 'Compradores de PC que también compran la expansión (3 USD)', 'Entre 6 y 15 % según desarrolladores que lo cuentan ellos mismos (Steam Page Analyzer)'],
  donaMes: [[1, 8, 60], 'Donaciones de la página, USD al mes', 'Supuesto propio'],
  colegios: [[0, .3, 2], 'Colegios nuevos por trimestre, desde el mes 7', 'Valor prudente de la auditoría; sin fuente. Exige visitas del autor'],
  licencia: [[50, 150, 400], 'USD al año por colegio', 'Valor prudente de la auditoría'],
  beca: [[2000, 6000, 15000], 'USD de una convocatoria ganada', 'Supuesto propio'],
  publicidad: [[0, 40, 150], 'Gasto al mes en publicidad', 'Lo decide el autor'],
  revision: [[150, 600, 2000], 'Revisión de traducciones por personas, una vez', 'Valor prudente de la auditoría; pide dos cotizaciones'],
  empresa: [[200, 600, 1500], 'Constituir empresa (solo plan D: las convocatorias la exigen)', 'Sin fuente; confirmar en la Cámara de Comercio']
};
const FIJO = { steamMediana: 600, steamSigma: 1.6, pBeca: .05, renueva: .75, netoPlay: .85, netoSteam: .7 * .9, netoOtras: .88 * .9 };
const COSTO = { play: 25, steam: 100, dominio: 15, apple: 99, marca: 505, telefonos: 150 };
const PLAN = { 'A · Solo Google Play': {}, 'B · Play + Steam y PC': { pc: 1 }, 'C · B + colegios': { pc: 1, col: 1 }, 'D · C + convocatorias': { pc: 1, col: 1, beca: 1 } };
const pct = (a, p) => { const s = Float64Array.from(a).sort(); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; }, P3 = a => [pct(a, .1), pct(a, .5), pct(a, .9)], med = a => a.reduce((s, x) => s + x, 0) / a.length;
const res = {}, fuentes = { 'Anuncios en Play': [], 'Compras en Play': [], 'Steam': [], 'Otras tiendas de PC': [], 'Expansión en PC': [], 'Donaciones': [], 'Colegios': [], 'Convocatorias': [] };
for (const [nom, E] of Object.entries(PLAN)) {
  const ing = [], a1 = [], a2 = [], neto = [], inst = [], cost = [];
  for (let n = 0; n < N; n++) {
    let pl = ltri(A.playMes[0]), I = 0; const cae = tri(A.playCae[0]), niv = ltri(A.niveles[0]), ep = tri(A.ecpm[0]), ll = tri(A.llenado[0]), co = tri(A.compra[0]), ob = tri(A.objetos[0]), Y = [0, 0], f = [0, 0, 0, 0, 0, 0, 0, 0];
    const add = (k, m, v) => { f[k] += v; Y[m < 12 ? 0 : 1] += v; };
    for (let m = 0; m < MESES; m++) { I += pl; add(0, m, pl * niv * ll * ep / 1000); add(1, m, pl * (co * 5 + ob * .99) * FIJO.netoPlay); pl *= cae; }
    const don = ltri(A.donaMes[0]); for (let m = 0; m < MESES; m++) add(5, m, don);
    if (E.pc) { const bruto = FIJO.steamMediana * Math.exp(FIJO.steamSigma * norm()), o = tri(A.otrasPC[0]), dx = tri(A.dlc[0]); [[4, .7], [14, .3]].forEach(([m, q]) => { add(2, m, bruto * q * FIJO.netoSteam); add(3, m, bruto * q * o * FIJO.netoOtras); add(4, m, bruto * q * (1 + o) * dx * .6 * FIJO.netoSteam); }); }
    if (E.col) { let c = 0; const li = tri(A.licencia[0]); for (let m = 6; m < MESES; m += 3) { const q = tri(A.colegios[0]), nv = Math.floor(q) + (rnd() < q % 1 ? 1 : 0); add(6, m, nv * li); if (m < 12) c += nv; } add(6, 20, c * FIJO.renueva * li); }
    if (E.beca) [8, 20].forEach(m => { if (rnd() < FIJO.pBeca) add(7, m, tri(A.beca[0])); });
    const G = COSTO.play + COSTO.dominio * 2 + COSTO.marca + COSTO.telefonos + tri(A.publicidad[0]) * MESES + (E.pc ? COSTO.steam + tri(A.revision[0]) : 0) + (E.beca ? tri(A.empresa[0]) : 0), T = Y[0] + Y[1];
    ing.push(T); a1.push(Y[0]); a2.push(Y[1]); neto.push(T - G); inst.push(I); cost.push(G); if (nom[0] === 'D') Object.keys(fuentes).forEach((k, i) => fuentes[k].push(f[i]));
  }
  res[nom] = { ingresos24: P3(ing), ano1: P3(a1), ano2: P3(a2), neto24: P3(neto), costos: P3(cost), instalaciones24: P3(inst), pRecupera: neto.filter(x => x > 0).length / N, pMas5k: ing.filter(x => x > 5000).length / N, pMas20k: ing.filter(x => x > 20000).length / N };
}
const F = Object.fromEntries(Object.entries(fuentes).map(([k, v]) => [k, { mediana: pct(v, .5), media: med(v), p90: pct(v, .9) }]));
writeFileSync(new URL('simulacion.json', OUT), JSON.stringify({ supuestos: A, fijos: FIJO, costos: COSTO, N, MESES, resultados: res, fuentesPlanD: F }, null, 1));
const R = x => (Math.abs(x) >= 100 ? Math.round(x / 10) * 10 : Math.round(x)).toLocaleString('es-CO').replace(/^(-?)(\d)(\d{3})$/, '$1$2.$3');
/* gráfica: rango 10–90 % (barra) y mediana (punto) de cada plan · una sola serie, etiquetas directas */
const svg = (h, t, sub, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 ${h}" font-family="system-ui,sans-serif" font-size="14"><rect width="900" height="${h}" fill="#fcfcfb"/><text x="20" y="28" fill="#0b0b0b" font-size="18" font-weight="700">${t}</text><text x="20" y="50" fill="#52514e">${sub}</text>${body}</svg>`;
{ const L = 230, W = 610, noms = Object.keys(res), max = Math.max(...noms.map(n => res[n].ingresos24[2])) * 1.05, X = v => L + W * v / max; let b = ''; for (let k = 0, st = max > 12000 ? 5000 : 2500; k * st <= max; k++) b += `<line x1="${X(k * st)}" x2="${X(k * st)}" y1="68" y2="${76 + noms.length * 58}" stroke="#e1e0d9"/><text x="${X(k * st)}" y="${96 + noms.length * 58}" fill="#898781" text-anchor="middle">${R(k * st)}</text>`;
  noms.forEach((n, j) => { const r = res[n].ingresos24, y = 104 + j * 58; b += `<text x="20" y="${y + 5}" fill="#0b0b0b">${n}</text><rect x="${X(r[0])}" y="${y - 7}" width="${X(r[2]) - X(r[0])}" height="14" rx="4" fill="#9ec5f4"/><circle cx="${X(r[1])}" cy="${y}" r="7" fill="#2a78d6" stroke="#fcfcfb" stroke-width="2"/><text x="${Math.max(X(r[1]), X(r[0]) + 14)}" y="${y - 14}" fill="#0b0b0b" text-anchor="middle" font-weight="700">${R(r[1])}</text>`; });
  writeFileSync(new URL('ingresos.svg', OUT), svg(112 + noms.length * 58, 'Ingresos en 24 meses por plan (USD)', 'Punto: caso del medio. Barra: 8 de cada 10 escenarios caen ahí. Ya sin comisiones; sin restar gastos.', b)); }
{ const L = 230, W = 560, E = Object.entries(F).sort((a, b) => b[1].media - a[1].media), max = E[0][1].media; let b = '';
  E.forEach(([n, r], j) => { const y = 72 + j * 34, w = Math.max(2, W * r.media / max); b += `<text x="20" y="${y + 15}" fill="#0b0b0b">${n}</text><rect x="${L}" y="${y}" width="${w}" height="20" rx="4" fill="#2a78d6"/><text x="${L + w + 8}" y="${y + 15}" fill="#0b0b0b">${R(r.media)}</text>`; });
  writeFileSync(new URL('fuentes.svg', OUT), svg(82 + E.length * 34, 'De dónde sale el dinero en el plan D (USD, 24 meses)', 'Promedio de todos los escenarios. El promedio es mayor que el caso del medio: pocos escenarios ganan mucho.', b)); }
const t3 = r => r.map(R).join(' · ');
let md = `# Simulación de ganancias\n\n> Generada con \`node tools/simulacion.mjs\`: ${N.toLocaleString('es-CO')} escenarios por plan, ${MESES} meses desde la salida en Google Play. **No es un pronóstico.** Los tres números son: caso malo (1 de cada 10 es peor) · caso del medio · caso bueno (1 de cada 10 es mejor). Todo en USD y ya sin comisiones de tienda ni devoluciones; faltan los impuestos del autor.\n\n`;
md += `| Plan | Ingresos en 24 meses | Primer año | Segundo año | Gastos | Queda (ingresos − gastos) | Recupera lo gastado | Pasa de 5.000 |\n|---|---|---|---|---|---|---|---|\n`;
for (const [n, r] of Object.entries(res)) md += `| ${n} | ${t3(r.ingresos24)} | ${t3(r.ano1)} | ${t3(r.ano2)} | ${R(r.costos[1])} | ${t3(r.neto24)} | ${Math.round(r.pRecupera * 100)} % | ${Math.round(r.pMas5k * 100)} % |\n`;
md += `\n![Ingresos por plan](ingresos.svg)\n\n![Fuentes](fuentes.svg)\n\n| Fuente (plan D, 24 meses) | Caso del medio | Promedio | Caso bueno |\n|---|---|---|---|\n` + Object.entries(F).map(([k, v]) => `| ${k} | ${R(v.mediana)} | ${R(v.media)} | ${R(v.p90)} |`).join('\n');
md += `\n\n## Supuestos\n\n| Supuesto | Mínimo · más probable · máximo | De dónde sale |\n|---|---|---|\n` + Object.values(A).map(v => `| ${v[1]} | ${v[0].map(x => x.toLocaleString('es-CO')).join(' · ')} | ${v[2]} |`).join('\n') + `\n| Ventas brutas en Steam en 24 meses | Mediana ${FIJO.steamMediana}; casi 2 de cada 3 escenarios quedan por debajo de 1.000 | Ajustado a los datos públicos de 2025 y 2026 |\n| Probabilidad de ganar una convocatoria | ${FIJO.pBeca * 100} % al año | Crea Digital 2026 eligió 18 de 258 (7 %); exige empresa |\n| Colegios que renuevan | ${FIJO.renueva * 100} % | Supuesto propio |\n| Gastos fijos | Play ${COSTO.play}, Steam ${COSTO.steam}, dominio ${COSTO.dominio} al año, marca ${COSTO.marca}, teléfonos de prueba ${COSTO.telefonos} | Tarifas públicas y estimación |\n`;
writeFileSync(new URL('simulacion.md', OUT), md); console.log(md.split('\n').slice(4, 24).join('\n'));
