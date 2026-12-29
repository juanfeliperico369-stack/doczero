/* Doc Element · service worker: guarda el juego para abrir sin internet. Solo responde a pedidos GET del mismo origen. */
const CACHE = 'doc-element-v7.0.0';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png'];
/* al actualizar, trae la versión nueva de los idiomas que esta persona ya tenía */
const IDIOMAS = ["de-1bd71238f22e.js","en-2e6806c992f7.js","fr-c699b5b21fe7.js","hi-9d0abab516d0.js","it-d01a3dc82ad5.js","ja-2aafb0c67d7e.js","pt-7c31db1f8a28.js","ru-a8a2b7fa1abe.js","zh-19980bb04881.js"];
const idiomas = async c => { const v = new Set(); for (const k of await caches.keys()) if (k.startsWith('doc-element-v')) for (const q of await (await caches.open(k)).keys()) { const m = /\/idiomas\/([a-z]{2})-/.exec(q.url); if (m) v.add(m[1]); } await Promise.all(IDIOMAS.filter(f => v.has(f.slice(0, 2))).map(f => c.add('./idiomas/' + f).catch(() => {}))); };
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).then(() => idiomas(c))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('doc-element-v') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/descargas/') || !u.pathname.startsWith(new URL(self.registration.scope).pathname) || u.pathname.startsWith(new URL(self.registration.scope).pathname + 'lab/')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(q, { ignoreSearch: true }).then(hit => {
    const net = fetch(q).then(res => { if (res && res.ok && res.type === 'basic') c.put(q, res.clone()); return res; }).catch(() => hit || (q.mode === 'navigate' ? c.match('./index.html') : Response.error()));
    return hit || net;
  })));
});
