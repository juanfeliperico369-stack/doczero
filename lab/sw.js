/* La edición Lab ahora es parte del juego: este service worker se da de baja. Solo GET del mismo origen. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('doc-element-lab-v')).map(x => caches.delete(x)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(c => c.forEach(w => w.navigate(new URL('../', self.registration.scope).href)))));
