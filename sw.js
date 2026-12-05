// Service worker mínimo: hace la app instalable y muestra la última versión vista si no hay internet.
// Los datos viven en Supabase (otro dominio) y NO se guardan aquí.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open('aromalab-v1').then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req))
  );
});
