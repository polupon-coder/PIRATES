// Service worker mínimo para poder instalar el juego como app. No guarda nada en caché:
// el juego siempre se carga de la red, así que cada actualización llega sola.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="background:#111;color:#eee;font:18px system-ui;display:grid;place-items:center;height:100vh;margin:0">⚠ Sin conexión · Offline</body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
