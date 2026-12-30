// Permite abrir la app sin internet. Con conexión siempre usa la versión publicada más reciente.
const C = 'lcg-informes-1', BASE = ['LCG_INFORMES.html', 'manifest.webmanifest', 'icono.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('lcg-informes-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !BASE.some(b => u.pathname.endsWith('/' + b))) return;
  const llave = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(llave, k)); } return r; }).catch(() => caches.match(llave)));
});
