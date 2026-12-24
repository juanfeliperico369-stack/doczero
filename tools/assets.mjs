// Genera los PNG de la app (íconos, favicon e imagen para compartir) con el propio dibujo del juego.
// Uso: node tools/build.mjs && node tools/assets.mjs  → assets/*.png (se versionan; el build solo los copia)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto('file://' + root + 'index.html?test=1'); await p.waitForSelector('#cover .btn'); await p.addStyleTag({ content: '#cover .btn.gh{display:none!important}' }); await p.waitForTimeout(1500);
await p.screenshot({ path: root + 'assets/compartir.png' });
/* ícono: Doc (el científico adulto de los retratos, con bata) en viñeta de cómic: rayos, trama de puntos y tinta gruesa */
const icon = (px, pad) => p.evaluate(async ([px, pad]) => {
  const N = 900, svg = DE.CH.doc('feliz', 2, { acc: 'nada' }).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}" `), im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode();
  const cv = f => { const c = document.createElement('canvas'); c.width = c.height = N; const q = c.getContext('2d'); q.drawImage(im, 0, 0, N, N); f(q); return c; }, INK = '#0a0a14';
  const sil = cv(q => { q.globalCompositeOperation = 'source-in'; q.fillStyle = INK; q.fillRect(0, 0, N, N); });
  const doc = cv(q => { q.globalCompositeOperation = 'source-atop'; q.fillStyle = INK; if (px > 100) { q.globalAlpha = .5; for (let y = 0, r = 0; y < N; y += 15, r++) for (let x = r % 2 * 7.5; x < N; x += 15) { const d = Math.max(0, Math.min(5.2, (x - N * .52) / 34 - 1)); if (d > .6) { q.beginPath(); q.arc(x, y, d, 0, 7); q.fill(); } } } });
  const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d'), k = px / 512; x.scale(k, k);
  x.fillStyle = '#ffc93c'; x.fillRect(0, 0, 512, 512); x.translate(256, 256); x.scale(1 - pad, 1 - pad); const dy = pad > .1 ? 46 : 0;
  /* rayos torcidos, como un golpe de viñeta */
  const R = [0, .5, .93, 1.5, 1.92, 2.5, 3, 3.45, 4.02, 4.5, 5.05, 5.6]; x.fillStyle = '#ff9a2e'; R.forEach((a, i) => { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 900, Math.sin(a) * 900); x.lineTo(Math.cos(a + .2 + i % 3 * .05) * 900, Math.sin(a + .2 + i % 3 * .05) * 900); x.fill(); });
  if (px > 100) { x.fillStyle = 'rgba(10,10,20,.22)'; for (let y = 0, r = 0; y < 300; y += 13, r++) for (let a = -300 + r % 2 * 6.5; a < 300; a += 13) { const d = (y - 20) / 60; if (d > .5) { x.beginPath(); x.arc(a, y, Math.min(4.6, d), 0, 7); x.fill(); } } }
  const B = [-268, -262 + dy, 536, 536]; for (let a = 0; a < 6.28; a += .2) { const w = px > 100 ? 10 + Math.sin(a * 5) * 2.5 : 16; x.drawImage(sil, B[0] + Math.cos(a) * w + 3, B[1] + Math.sin(a) * w + 4, B[2], B[3]); } x.drawImage(doc, ...B);
  return c.toDataURL('image/png').split(',')[1];
}, [px, pad]);
const { writeFileSync } = await import('node:fs');
for (const [f, px, pad] of [['icon-512', 512, .02], ['icon-192', 192, .02], ['icon-maskable-512', 512, .2], ['apple-touch-icon', 180, .06], ['favicon', 32, 0]]) writeFileSync(root + 'assets/' + f + '.png', Buffer.from(await icon(px, pad), 'base64'));
await b.close(); console.log('assets listos');
