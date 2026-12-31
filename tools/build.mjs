// Compila Doc Element: una sola edición (desde la 4.0 incluye lo que era la edición Lab) y tres canales.
//   node tools/build.mjs                    → canal web: index.html (HTML único) y dist/web/ (GitHub Pages; todo abierto y gratis)
//   node tools/build.mjs --canal tienda     → dist/web-tienda/  (Play Store y App Store: gratis por niveles, con versión completa)
//   node tools/build.mjs --canal premium    → dist/web-premium/ (Steam, Epic, Microsoft, Amazon: todo abierto y sin anuncios)
//   node tools/build.mjs --canal pc         → dist/web-pc/      (descargas gratis de la página oficial para Windows, Mac y Linux)
// Seguridad: cada página lleva una Content-Security-Policy con la huella SHA-256 de cada <script>:
// el navegador solo ejecuta los scripts del juego y bloquea cualquier código inyectado.
// Con esbuild instalado (npm i esbuild, o DEV_MODULES=carpeta) el código sale minificado: pesa menos, abre antes y no lleva comentarios.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { deflateRawSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const U = p => new URL('../' + p, import.meta.url);
const r = p => readFileSync(U(p));
const CANAL = process.argv.includes('--canal') ? process.argv[process.argv.indexOf('--canal') + 1] : 'web';
if (!['web', 'tienda', 'premium', 'pc'].includes(CANAL)) throw new Error('Canal desconocido: ' + CANAL);
let esb = null; try { esb = createRequire(process.env.DEV_MODULES ? process.env.DEV_MODULES + '/x.js' : import.meta.url)('esbuild'); } catch (e) { } if (process.argv.includes('--legible')) esb = null;
/* ui.js va en partes (src/ui/1-…7-…): se pegan en orden y son un solo script */
const partes = d => readdirSync(U(d)).filter(f => f.endsWith('.js')).sort().map(f => r(d + '/' + f).toString()).join('');
const mini = (s, loader) => esb ? esb.transformSync(s, { loader, minify: true, charset: 'utf8', legalComments: 'none', target: 'es2020' }).code : s;
const data = r('src/data.js').toString().replace("CANAL: 'web'", "CANAL: '" + (CANAL === 'pc' ? 'web' : CANAL) + "'").replace('DLC: true', 'DLC: ' + (CANAL !== 'premium' || process.argv.includes('--dlc'))).replace('DLC2: true', 'DLC2: ' + (CANAL !== 'premium' || process.argv.includes('--dlc2')));
const VERSION = data.match(/VERSION: '([^']+)'/)[1], URL0 = data.match(/URL: '([^']+)'/)[1];
const NAME = 'Doc Element';
const css = mini((r('src/style.css').toString() + r('src/arcade.css').toString() + r('src/tinta.css').toString()).replace(/__(TITULOS|TEXTO500|TEXTO800|SIGNOS)__/g, (_, n) => r('src/fonts/' + n.toLowerCase() + '.woff2').toString('base64')), 'css');
const files = ['vendor/qrcode.min.js', 'vendor/jsQR.min.js', 'elige.js', 'i18n.js', 'data.js', 'season2.js', 'season3.js', 'season4.js', 'season5.js', 'season6.js', 'season7.js', 'season8.js', 'season9.js', 'season10.js', 'sombra.js', 'engine.js', 'audio.js', 'recetas.js', 'chars.js', 'ship.js', 'figuras.js', 'tinta.js', 'luz.js', 'world.js', 'nave.js', 'ajustes.js', 'lector.js', 'ui.js', 'online.js', 'genes.js', 'cultivo.js', 'obs.js', 'retos.js', 'eco.js', 'vida_datos.js', 'vida_arte.js', 'dlc.js', 'vida.js', 'gravedad.js', 'bucle.js', 'dlc_mas.js', 'school.js', 'kids.js', 'lab.js', 'orbita.js', 'mando.js', 'test.js'];
/* idiomas: es.txt son las claves; cada idioma va comprimido, alineado línea por línea con ellas (src/i18n.js los abre) */
const keys = r('src/idiomas/es.txt').toString().split('\n'), z = s => deflateRawSync(Buffer.from(s), { level: 9 }).toString('base64');
const langs = readdirSync(U('src/idiomas')).filter(f => f.endsWith('.json')).map(f => { const d = JSON.parse(r('src/idiomas/' + f)); return [f.slice(0, -5), z(keys.map(k => d[k] || '').join('\n'))]; });
const zk = z(keys.join('\n')), packs = 'window.DE_IDIOMAS=' + JSON.stringify(langs.length ? Object.fromEntries([['es', zk], ...langs]) : {}) + ';';
/* página web: cada idioma en su archivo (idiomas/xx-huella.js, con sus claves), que solo baja quien lo usa. El HTML único y los demás canales los llevan adentro */
const sueltos = langs.map(([l, t]) => { const js = `Object.assign(window.DE_IDIOMAS,${JSON.stringify({ es: zk, [l]: t })});\n`; return { l, js, f: l + '-' + createHash('sha256').update(js).digest('hex').slice(0, 12) + '.js' }; });
const packsWeb = 'window.DE_IDIOMAS=' + JSON.stringify(Object.fromEntries(sueltos.map(q => [q.l, q.f]))) + ';';
/* las pruebas solo viajan en el canal web, donde corren con ?test */
const cuerpos = p => [p, ...files.filter(f => f !== 'test.js' || CANAL === 'web').map(f => f === 'data.js' ? mini(data, 'js') : f.startsWith('vendor/') ? r('src/' + f).toString() : mini(f === 'ui.js' ? partes('src/ui') : r('src/' + f).toString(), 'js'))].map(s => '\n' + s + '\n'), bodies = cuerpos(packs), bodiesWeb = CANAL === 'web' ? cuerpos(packsWeb) : bodies;
const hash = s => "'sha256-" + createHash('sha256').update(s, 'utf8').digest('base64') + "'";
const CSP = web => ["default-src 'none'", 'script-src ' + (web && CANAL === 'web' ? "'self' " : '') + (web ? bodiesWeb : bodies).map(hash).join(' '), "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:",
  "connect-src 'self'", "media-src 'self' blob:", "worker-src 'self'", "manifest-src 'self'", "base-uri 'none'", "form-action 'none'", "object-src 'none'", "frame-src 'none'"].join('; ');
const desc = 'Doc Element: despiertas en una nave a la deriva y aprendes a crear los elementos de la tabla periódica, moléculas y vida. Aventura educativa de química real, gratis y sin internet.';
const pre = '';
const icon = 'data:image/png;base64,' + r('assets/' + pre + 'favicon.png').toString('base64');
const head = web => `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP(web)}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0a0d26"><meta name="color-scheme" content="dark">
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
</style></head><body><noscript>${NAME} necesita JavaScript activado.</noscript>
${(web ? bodiesWeb : bodies).map(b => `<script>${b}</script>`).join('\n')}
</body></html>
`;
const OUT = CANAL === 'web' ? 'dist/web' : 'dist/web-' + CANAL;
mkdirSync(U('dist'), { recursive: true });
if (CANAL === 'web') writeFileSync(U('index.html'), page(false)); if (CANAL === 'pc') writeFileSync(U('dist/DocElement.html'), page(false));
rmSync(U(OUT), { recursive: true, force: true }); mkdirSync(U(OUT), { recursive: true });
writeFileSync(U(OUT + '/index.html'), page(true));
if (CANAL === 'web') { mkdirSync(U(OUT + '/idiomas')); sueltos.forEach(q => writeFileSync(U(OUT + '/idiomas/' + q.f), q.js)); }
const ICONS = ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png', 'compartir.png'];
ICONS.forEach(f => copyFileSync(U('assets/' + pre + f), U(OUT + '/' + f)));
writeFileSync(U(OUT + '/manifest.webmanifest'), JSON.stringify({
  id: './', name: NAME, short_name: NAME, description: desc, lang: 'es', dir: 'ltr',
  start_url: './', scope: './', display: 'standalone', orientation: 'landscape',
  background_color: '#0a0d26', theme_color: '#0a0d26', categories: ['education', 'games'],
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2));
const CP = 'doc-element-v';
writeFileSync(U(OUT + '/sw.js'), `/* ${NAME} · service worker: guarda el juego para abrir sin internet. Solo responde a pedidos GET del mismo origen. */
const CACHE = '${CP}${VERSION}';
const ASSETS = ['./', './index.html', './manifest.webmanifest', ${ICONS.filter(f => f !== 'compartir.png').map(f => `'./${f}'`).join(', ')}];
/* al actualizar, trae la versión nueva de los idiomas que esta persona ya tenía */
const IDIOMAS = ${CANAL === 'web' ? JSON.stringify(sueltos.map(q => q.f)) : '[]'};
const idiomas = async c => { const v = new Set(); for (const k of await caches.keys()) if (k.startsWith('${CP}')) for (const q of await (await caches.open(k)).keys()) { const m = /\\/idiomas\\/([a-z]{2})-/.exec(q.url); if (m) v.add(m[1]); } await Promise.all(IDIOMAS.filter(f => v.has(f.slice(0, 2))).map(f => c.add('./idiomas/' + f).catch(() => {}))); };
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).then(() => idiomas(c))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('${CP}') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/descargas/') || !u.pathname.startsWith(new URL(self.registration.scope).pathname) || u.pathname.startsWith(new URL(self.registration.scope).pathname + 'lab/')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(q, { ignoreSearch: true }).then(hit => {
    const net = fetch(q).then(res => { if (res && res.ok && res.type === 'basic') c.put(q, res.clone()); return res; }).catch(() => hit || (q.mode === 'navigate' ? c.match('./index.html') : Response.error()));
    return hit || net;
  })));
});
`);
writeFileSync(U(OUT + '/.nojekyll'), '');
if (CANAL === 'web') { mkdirSync(U(OUT + '/lab'), { recursive: true });
  /* la antigua edición Lab tenía su propio service worker: este se retira solo y borra su caché */
  writeFileSync(U(OUT + '/lab/sw.js'), `/* La edición Lab ahora es parte del juego: este service worker se da de baja. Solo GET del mismo origen. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('doc-element-lab-v')).map(x => caches.delete(x)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(c => c.forEach(w => w.navigate(new URL('../', self.registration.scope).href)))));
`); writeFileSync(U(OUT + '/lab/index.html'), '<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=../"><title>Doc Element</title><p>La edición Lab ahora es parte del juego. <a href="../">Entrar</a></p></html>'); }
console.log(NAME + ' · canal ' + CANAL + ' · ' + (page(false).length / 1024).toFixed(0) + ' KB · ' + (CANAL === 'web' ? 'página ' + (page(true).length / 1024).toFixed(0) + ' KB + idioma · ' : '') + OUT + ' v' + VERSION + ' · CSP con ' + bodies.length + ' huellas · ' + (esb ? 'minificado' : 'legible') + ' · idiomas: es ' + langs.map(l => l[0]).join(' '));
