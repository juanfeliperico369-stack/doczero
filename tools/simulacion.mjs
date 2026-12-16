// Simulación Monte Carlo del futuro comercial de Doc Element (24 meses, 10 000 escenarios por estrategia).
// NO es una predicción: combina supuestos razonables (con rangos) para comparar estrategias y ver riesgos.
// Uso: node tools/simulacion.mjs  → docs/estrategia/simulacion.json, docs/estrategia/simulacion.md y gráficas SVG
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../docs/estrategia/', import.meta.url); mkdirSync(OUT, { recursive: true });
let seed = 20261215; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tri = (a, m, b) => { const u = rnd(), c = (m - a) / (b - a); return u < c ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m)); };
const chance = p => rnd() < p;
const COP = 4000; // supuesto de tasa de cambio COP por USD para comparar costos locales
const MESES = 24, N = 10000;
/* supuestos (mín, más probable, máx) — documentados en la tabla de salida */
const A = {
  webInicial: [300, 1200, 4000],        // instalaciones/visitas activas el mes 1 por WhatsApp, docentes y redes
  tiendaMes: [150, 600, 2500],          // instalaciones orgánicas mensuales en Google Play tras publicar (mes 3)
  viral: [0.05, 0.18, 0.45],            // nuevas instalaciones por cada jugador activo del mes anterior (boca a boca)
  retMes1: [0.10, 0.18, 0.30],          // fracción de una cohorte que sigue activa al mes siguiente
  retLarga: [0.55, 0.68, 0.80],         // decaimiento mensual de la cohorte después del primer mes
  pDestacado: 0.15,                     // probabilidad por año de ser destacado (Teacher Approved / prensa): ×2,5 de tienda 3 meses
  donacion: [0.002, 0.005, 0.012],      // fracción de jugadores activos que dona al mes
  donProm: [2, 3, 6],                   // USD por donación
  proConv: [0.008, 0.02, 0.045],        // fracción de nuevas instalaciones que compra el pase de apoyo/pro único
  proPrecio: [1.99, 2.99, 4.99],        // USD
  colegiosTrim: [0, 2, 7],              // colegios nuevos por trimestre con licencia de aula (a partir del mes 6)
  licencia: [120, 300, 800],            // USD por colegio al año
  churnColegio: 0.2,                    // fracción de colegios que no renueva al año
  alumnosColegio: [60, 180, 500],       // jugadores activos que aporta cada colegio
  pBeca: 0.3, beca: [3000, 8000, 20000],// probabilidad por año de ganar una convocatoria o premio y su monto en USD
  costosFijosAno: 25 + 15 + 99,         // Google Play (una vez, prorrateado aquí), dominio y Apple (opcional)
  marca: 1347500 / COP + 673500 / COP,  // registro de marca en 2 clases (9 y 41) según tarifa en línea citada
  marketingMes: [0, 60, 250]            // USD al mes en anuncios para adultos, ferias y material para docentes
};
const ESTR = {
  'A · Gratis + donaciones': { don: true },
  'B · Gratis + pase de apoyo (sin anuncios)': { don: true, pro: true },
  'C · B + licencias para colegios (Edición Lab/Aula)': { don: true, pro: true, cole: true },
  'D · C + convocatorias y premios': { don: true, pro: true, cole: true, beca: true }
};
const pct = (arr, p) => { const s = arr.slice().sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const res = {}, curvas = {};
for (const [nom, E] of Object.entries(ESTR)) {
  const ing = [], mau = [], inst = [], equilibrio = [], mauMes = Array.from({ length: MESES }, () => []);
  for (let n = 0; n < N; n++) {
    const p = {}; for (const k in A) p[k] = Array.isArray(A[k]) ? tri(...A[k]) : A[k];
    let cohortes = [], colegios = 0, total = 0, instal = 0, acumulado = -p.marca, mesEq = null, destacado = 0;
    for (let m = 0; m < MESES; m++) {
      if (m % 12 === 0 && chance(p.pDestacado)) destacado = 3;
      const activosPrev = cohortes.reduce((s, c) => s + c.vivos, 0);
      let nuevos = (m === 0 ? p.webInicial : 0) + (m >= 2 ? p.tiendaMes * (destacado > 0 ? 2.5 : 1) * Math.min(1, (m - 1) / 6 + .4) : 0) + activosPrev * p.viral * (m === 0 ? 0 : 1);
      if (destacado > 0) destacado--;
      if (E.cole && m >= 6 && m % 3 === 0) { const nc = Math.round(tri(...A.colegiosTrim)); colegios += nc; nuevos += nc * p.alumnosColegio; }
      if (E.cole && m % 12 === 11) colegios = Math.round(colegios * (1 - p.churnColegio));
      cohortes.forEach(c => { c.vivos *= c.edad === 0 ? p.retMes1 : p.retLarga; c.edad++; });
      cohortes.push({ vivos: nuevos, edad: 0 }); instal += nuevos;
      const activos = cohortes.reduce((s, c) => s + c.vivos, 0) + (E.cole ? colegios * p.alumnosColegio * .6 : 0);
      let ingMes = 0;
      if (E.don) ingMes += activos * p.donacion * p.donProm;
      if (E.pro) ingMes += nuevos * p.proConv * p.proPrecio * .85; // 15 % de comisión de tienda
      if (E.cole && m % 12 === 0 && m > 0) ingMes += colegios * p.licencia;
      if (E.beca && m % 12 === 6 && chance(p.pBeca)) ingMes += p.beca;
      const costo = p.marketingMes + (m % 12 === 0 ? A.costosFijosAno : 0);
      total += ingMes; acumulado += ingMes - costo; if (mesEq === null && acumulado > 0 && m > 0) mesEq = m + 1;
      mauMes[m].push(activos);
    }
    ing.push(total); mau.push(mauMes[MESES - 1][mauMes[MESES - 1].length - 1]); inst.push(instal); equilibrio.push(mesEq || 99);
  }
  res[nom] = { ingresos24: [pct(ing, .1), pct(ing, .5), pct(ing, .9)], activosMes24: [pct(mau, .1), pct(mau, .5), pct(mau, .9)], instalaciones24: [pct(inst, .1), pct(inst, .5), pct(inst, .9)], equilibrioMediana: pct(equilibrio, .5), pEquilibrio: equilibrio.filter(x => x < 99).length / N };
  curvas[nom] = mauMes.map(a => [pct(a, .1), pct(a, .5), pct(a, .9)]);
}
writeFileSync(new URL('simulacion.json', OUT), JSON.stringify({ supuestos: A, N, MESES, resultados: res }, null, 1));
/* gráficas SVG sin librerías */
const fmt = x => x >= 1e6 ? (x / 1e6).toFixed(1) + ' M' : x >= 1e3 ? (x / 1e3).toFixed(1) + ' k' : Math.round(x) + '';
const COL = ['#39c8ff', '#2dffb3', '#ffc23a', '#ff2fb3'];
{ const W = 900, H = 420, L = 70, B = 50, noms = Object.keys(curvas), max = Math.max(...noms.flatMap(n => curvas[n].map(v => v[2])));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif" font-size="12"><rect width="${W}" height="${H}" fill="#05010b"/><text x="${L}" y="24" fill="#e9f6ff" font-size="16">Jugadores activos al mes (mediana y banda 10–90 %)</text>`;
  for (let k = 0; k <= 4; k++) { const y = H - B - (H - B - 40) * k / 4; s += `<line x1="${L}" x2="${W - 20}" y1="${y}" y2="${y}" stroke="#2a1050"/><text x="${L - 8}" y="${y + 4}" fill="#8fb3ff" text-anchor="end">${fmt(max * k / 4)}</text>`; }
  const X = m => L + (W - 20 - L) * m / (MESES - 1), Y = v => H - B - (H - B - 40) * v / max;
  noms.forEach((n, j) => { const c = curvas[n]; s += `<path d="M${c.map((v, m) => X(m) + ' ' + Y(v[2])).join(' L')} L${c.map((v, m) => X(m) + ' ' + Y(v[0])).reverse().join(' L')}Z" fill="${COL[j]}" opacity=".12"/><path d="M${c.map((v, m) => X(m) + ' ' + Y(v[1])).join(' L')}" stroke="${COL[j]}" stroke-width="2.5" fill="none"/><text x="${L + 10}" y="${50 + j * 18}" fill="${COL[j]}">${n}</text>`; });
  for (let m = 0; m < MESES; m += 3) s += `<text x="${X(m)}" y="${H - B + 18}" fill="#8fb3ff" text-anchor="middle">mes ${m + 1}</text>`;
  writeFileSync(new URL('activos.svg', OUT), s + '</svg>'); }
{ const W = 900, H = 360, L = 330, noms = Object.keys(res), max = Math.max(...noms.map(n => res[n].ingresos24[2]));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif" font-size="12"><rect width="${W}" height="${H}" fill="#05010b"/><text x="20" y="26" fill="#e9f6ff" font-size="16">Ingresos acumulados en 24 meses (USD) · barra = mediana, línea = 10–90 %</text>`;
  noms.forEach((n, j) => { const y = 60 + j * 70, r = res[n].ingresos24, X = v => L + (W - L - 40) * v / max;
    s += `<text x="20" y="${y + 22}" fill="#e9f6ff">${n}</text><rect x="${L}" y="${y + 6}" width="${X(r[1]) - L}" height="26" fill="${COL[j]}" opacity=".85"/><line x1="${X(r[0])}" x2="${X(r[2])}" y1="${y + 19}" y2="${y + 19}" stroke="#fff" stroke-width="2"/><text x="${X(r[2]) + 6}" y="${y + 23}" fill="#e9f6ff">${fmt(r[1])} (${fmt(r[0])}–${fmt(r[2])})</text>`; });
  writeFileSync(new URL('ingresos.svg', OUT), s + '</svg>'); }
/* tabla en markdown */
let md = `# Simulación de escenarios (${N.toLocaleString('es')} corridas por estrategia, ${MESES} meses)\n\n> Generado por \`node tools/simulacion.mjs\`. No es una predicción: sirve para comparar estrategias con los mismos supuestos. Cambia los supuestos en el archivo y vuelve a correrlo.\n\n| Estrategia | Ingresos 24 m (USD) P10 · P50 · P90 | Activos al mes 24 P10 · P50 · P90 | Instalaciones 24 m (P50) | Prob. de recuperar costos | Mes de equilibrio (mediana) |\n|---|---|---|---|---|---|\n`;
for (const [n, r] of Object.entries(res)) md += `| ${n} | ${r.ingresos24.map(fmt).join(' · ')} | ${r.activosMes24.map(fmt).join(' · ')} | ${fmt(r.instalaciones24[1])} | ${Math.round(r.pEquilibrio * 100)} % | ${r.equilibrioMediana >= 99 ? 'no llega' : 'mes ' + r.equilibrioMediana} |\n`;
md += `\n![Jugadores activos](activos.svg)\n\n![Ingresos](ingresos.svg)\n\n## Supuestos\n\n| Supuesto | Valor (mín · más probable · máx) |\n|---|---|\n` + Object.entries(A).map(([k, v]) => `| ${k} | ${Array.isArray(v) ? v.join(' · ') : typeof v === 'number' ? (+v.toFixed(3)) : v} |`).join('\n') + '\n';
writeFileSync(new URL('simulacion.md', OUT), md);
console.log(md.split('\n').slice(4, 10).join('\n'));
