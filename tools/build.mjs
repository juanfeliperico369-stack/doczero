// Compila Doc Element en sus dos ediciones, que comparten el mismo código.
//   node tools/build.mjs              → edición ORIGINAL (la del autor)
//   node tools/build.mjs --edition lab → edición LAB (mejoras propuestas, firma e identificador propios)
// Salidas por edición:
//   original: index.html (HTML único autónomo) y dist/web/        (app web instalable: GitHub Pages /doczero/ y Capacitor)
//   lab:      dist/DocElementLab.html                    y dist/web-lab/ (GitHub Pages /doczero/lab/ y Capacitor)
// Seguridad: cada página lleva una Content-Security-Policy con la huella SHA-256 de cada <script>:
// el navegador solo ejecuta los scripts del juego y bloquea cualquier código inyectado.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
const U = p => new URL('../' + p, import.meta.url);
const r = p => readFileSync(U(p));
const ED = process.argv.includes('--edition') ? process.argv[process.argv.indexOf('--edition') + 1] : 'original';
if (!['original', 'lab'].includes(ED)) throw new Error('Edición desconocida: ' + ED);
const LAB = ED === 'lab';
let data = r('src/data.js').toString();
if (LAB) data = data.replace("ED: 'original'", "ED: 'lab'");
const VERSION = data.match(/VERSION: '([^']+)'/)[1] + (LAB ? '-lab' : ''), URL0 = data.match(/URL: '([^']+)'/)[1] + (LAB ? 'lab/' : '');
const NAME = LAB ? 'Doc Element Lab' : 'Doc Element';
const css = r('src/style.css').toString().replace('__TITULOS__', r('src/fonts/titulos.woff').toString('base64')).replace('__CUERPO__', r('src/fonts/cuerpo.woff2').toString('base64'));
const files = ['vendor/qrcode.min.js', 'vendor/jsQR.min.js', 'data.js', 'season2.js', 'season3.js', 'season4.js', 'season5.js', 'season6.js', 'engine.js', 'chars.js', 'ship.js', 'ui.js', 'online.js', 'genes.js', 'cultivo.js', 'obs.js', 'school.js', 'familia.js', 'lab.js', 'test.js'];
const bodies = files.map(f => '\n' + (f === 'data.js' ? data : r('src/' + f).toString()) + '\n');
const hash = s => "'sha256-" + createHash('sha256').update(s, 'utf8').digest('base64') + "'";
const js = bodies.map(b => `<script>${b}</script>`).join('\n');
const CSP = ["default-src 'none'", 'script-src ' + bodies.map(hash).join(' '), "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:",
  "connect-src 'self'", "media-src 'self' blob:", "worker-src 'self'", "manifest-src 'self'", "base-uri 'none'", "form-action 'none'", "object-src 'none'", "frame-src 'none'"].join('; ');
const desc = LAB ? 'Doc Element Lab: la edición con ayuda adaptativa, accesibilidad, modo aula y repaso. Química real, gratis y sin internet.'
  : 'Doc Element: crea elementos, moléculas y polímeros con química real y resuelve los problemas del universo. Juego educativo gratis, sin internet.';
const pre = LAB ? 'lab-' : '';
const icon = 'data:image/png;base64,' + r('assets/' + pre + 'favicon.png').toString('base64');
const head = web => `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#000000"><meta name="color-scheme" content="dark">
<meta name="description" content="${desc}">
<meta name="application-name" content="${NAME}">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${NAME}"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>${NAME.toUpperCase()}</title>
` + (web ? `<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="favicon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="${NAME}"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="${NAME} · Crea elementos. Resuelve el universo.">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${URL0}">
<meta property="og:image" content="${URL0}compartir.png"><meta property="og:image:secure_url" content="${URL0}compartir.png">
<meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${NAME}: portada con Doc y ÉTER">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${URL0}compartir.png">
<link rel="canonical" href="${URL0}">
` : `<link rel="icon" type="image/png" href="${icon}">
`);
const page = web => `<!DOCTYPE html>
<html lang="es"><head>${head(web)}<style>
${css}
</style></head><body${LAB ? ' class="ed-lab"' : ''}><noscript>${NAME} necesita JavaScript activado.</noscript>
${js}
</body></html>
`;
const OUT = LAB ? 'dist/web-lab' : 'dist/web';
mkdirSync(U('dist'), { recursive: true });
writeFileSync(U(LAB ? 'dist/DocElementLab.html' : 'index.html'), page(false));
rmSync(U(OUT), { recursive: true, force: true }); mkdirSync(U(OUT), { recursive: true });
writeFileSync(U(OUT + '/index.html'), page(true));
const ICONS = ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png', 'compartir.png'];
ICONS.forEach(f => copyFileSync(U('assets/' + pre + f), U(OUT + '/' + f)));
writeFileSync(U(OUT + '/manifest.webmanifest'), JSON.stringify({
  id: './', name: NAME, short_name: NAME, description: desc, lang: 'es', dir: 'ltr',
  start_url: './', scope: './', display: 'standalone', orientation: 'landscape',
  background_color: '#000000', theme_color: '#000000', categories: ['education', 'games'],
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2));
// caché propia por edición: cada service worker solo borra las versiones viejas de su edición
const CP = LAB ? 'doc-element-lab-v' : 'doc-element-v';
writeFileSync(U(OUT + '/sw.js'), `/* ${NAME} · service worker: guarda el juego para abrir sin internet. Solo responde a pedidos GET del mismo origen. */
const CACHE = '${CP}${VERSION}';
const ASSETS = ['./', './index.html', './manifest.webmanifest', ${ICONS.map(f => `'./${f}'`).join(', ')}];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('${CP}') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/descargas/') || !u.pathname.startsWith(new URL(self.registration.scope).pathname)${LAB ? '' : " || u.pathname.startsWith(new URL(self.registration.scope).pathname + 'lab/')"}) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(q, { ignoreSearch: true }).then(hit => {
    const net = fetch(q).then(res => { if (res && res.ok && res.type === 'basic') c.put(q, res.clone()); return res; }).catch(() => hit || (q.mode === 'navigate' ? c.match('./index.html') : Response.error()));
    return hit || net;
  })));
});
`);
writeFileSync(U(OUT + '/.nojekyll'), '');
console.log(NAME + ' · ' + (page(false).length / 1024).toFixed(0) + ' KB · ' + OUT + ' v' + VERSION + ' · CSP con ' + bodies.length + ' huellas');
