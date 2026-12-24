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
/* ícono: Doc asomado a la escotilla de la Ouroboros */
const icon = (px, pad) => p.evaluate(([px, pad]) => {
  const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d'), F = DE.fig, k = px / 512; x.scale(k, k);
  x.fillStyle = '#ffc93c'; x.fillRect(0, 0, 512, 512); x.translate(256, 256); x.scale(1 - pad, 1 - pad);
  x.beginPath(); x.arc(0, 0, 222, 0, 7); x.fillStyle = '#070918'; x.fill();
  x.save(); x.beginPath(); x.arc(0, 0, 196, 0, 7); x.clip(); const g = x.createLinearGradient(0, -200, 0, 200); g.addColorStop(0, '#0f1440'); g.addColorStop(1, '#3a3fa0'); x.fillStyle = g; x.fillRect(-200, -200, 400, 400);
  [[-130, -110, 5], [120, -140, 6], [150, -20, 4], [-150, 20, 4], [60, -165, 3], [-60, -160, 4], [-100, -40, 3]].forEach(([a, d, r]) => { x.beginPath(); x.arc(a, d, r, 0, 7); x.fillStyle = '#fff'; x.fill(); });
  x.translate(0, 268); x.scale(5.1, 5.1); F.person(x, DE.CH.clean({}), 'd', 0, 0, { t: .3 }); x.restore();
  x.beginPath(); x.arc(0, 0, 204, 0, 7); x.lineWidth = 18; x.strokeStyle = '#070918'; x.stroke();
  return c.toDataURL('image/png').split(',')[1];
}, [px, pad]);
const { writeFileSync } = await import('node:fs');
for (const [f, px, pad] of [['icon-512', 512, .02], ['icon-192', 192, .02], ['icon-maskable-512', 512, .2], ['apple-touch-icon', 180, .06], ['favicon', 32, 0]]) writeFileSync(root + 'assets/' + f + '.png', Buffer.from(await icon(px, pad), 'base64'));
await b.close(); console.log('assets listos');
