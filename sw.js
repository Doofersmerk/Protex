/* Hollow Reality service worker. Only the front page is kept (it holds the small loading room), so the app opens in 3D at once even when the line or the server is slow.
   Pictures, models and sounds are kept by the page itself, under the fingerprint in their address (src/boot.js). The game's code always comes from the network: a new version is what players get right away. The kept page is renewed each time it is used. */
var KEEP = 'hr-door-1', FILES = 'hr-files', DOOR = '/index.html';
function renew() { return fetch(DOOR, { cache: 'no-cache' }).then(function (r) { if (!r.ok || r.redirected) throw new Error('door'); var c = r.clone(); return caches.open(KEEP).then(function (k) { return k.put(DOOR, c); }).then(function () { return r; }); }); }
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(renew().catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (l) { return Promise.all(l.filter(function (k) { return k !== KEEP && k !== FILES; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return; var p = new URL(e.request.url).pathname; if (p !== '/' && p !== DOOR) return;
  e.respondWith(caches.open(KEEP).then(function (k) { return k.match(DOOR); }).then(function (hit) { var fresh = renew(); if (hit) { e.waitUntil(fresh.catch(function () {})); return hit; } return fresh.catch(function () { return fetch(e.request); }); }));
});
