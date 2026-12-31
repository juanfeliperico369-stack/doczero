/* Doc Element · service worker: guarda el juego para abrir sin internet. Solo responde a pedidos GET del mismo origen. */
const CACHE = 'doc-element-v7.2.0';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png'];
/* al actualizar, trae la versión nueva de los idiomas que esta persona ya tenía */
const IDIOMAS = ["de-b295d8f2288a.js","en-0f8a912d87a2.js","fr-ed6230f3884c.js","hi-f13a3a127727.js","it-e478c996e369.js","ja-425c02ddb991.js","pt-da53a6a3d495.js","ru-2f853c0e9cfc.js","zh-69d8caa1b60e.js"];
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
