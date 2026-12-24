// Genera los PNG de la app (íconos, favicon e imagen para compartir) con el propio dibujo del juego.
// Uso: node tools/build.mjs && node tools/assets.mjs  → assets/*.png (se versionan; el build solo los copia)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto('file://' + root + 'index.html?test=1'); await p.waitForTimeout(1200);
await p.screenshot({ path: root + 'assets/compartir.png' });
/* ícono: Doc (el científico adulto de los retratos, con bata) asomado a la escotilla de la Ouroboros */
const icon = (px, pad) => p.evaluate(async ([px, pad]) => {
  const svg = DE.CH.doc('neutral', 2, { acc: 'nada' }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" '), im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode();
  /* silueta oscura para el contorno grueso del juego */
  const sil = document.createElement('canvas'); sil.width = sil.height = 900; const q = sil.getContext('2d'); q.drawImage(im, 0, 0, 900, 900); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#070918'; q.fillRect(0, 0, 900, 900);
  const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d'), k = px / 512; x.scale(k, k);
  x.fillStyle = '#ffc93c'; x.fillRect(0, 0, 512, 512); x.translate(256, 256); x.scale(1 - pad, 1 - pad);
  x.beginPath(); x.arc(0, 0, 222, 0, 7); x.fillStyle = '#070918'; x.fill();
  x.save(); x.beginPath(); x.arc(0, 0, 196, 0, 7); x.clip(); const g = x.createLinearGradient(0, -200, 0, 200); g.addColorStop(0, '#0f1440'); g.addColorStop(1, '#3a3fa0'); x.fillStyle = g; x.fillRect(-200, -200, 400, 400);
  [[-130, -110, 5], [120, -140, 6], [150, -20, 4], [-150, 20, 4], [60, -165, 3], [-60, -160, 4], [-100, -40, 3]].forEach(([a, d, r]) => { x.beginPath(); x.arc(a, d, r, 0, 7); x.fillStyle = '#fff'; x.fill(); });
  const B = [-184, -170, 368, 368]; for (let a = 0; a < 6.28; a += .26) x.drawImage(sil, B[0] + Math.cos(a) * 9, B[1] + Math.sin(a) * 9, B[2], B[3]); x.drawImage(im, ...B); x.restore();
  x.beginPath(); x.arc(0, 0, 204, 0, 7); x.lineWidth = 18; x.strokeStyle = '#070918'; x.stroke();
  return c.toDataURL('image/png').split(',')[1];
}, [px, pad]);
const { writeFileSync } = await import('node:fs');
for (const [f, px, pad] of [['icon-512', 512, .02], ['icon-192', 192, .02], ['icon-maskable-512', 512, .2], ['apple-touch-icon', 180, .06], ['favicon', 32, 0]]) writeFileSync(root + 'assets/' + f + '.png', Buffer.from(await icon(px, pad), 'base64'));
await b.close(); console.log('assets listos');
