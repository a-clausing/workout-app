// Workout app service worker: offline support + update detection.
// BUILD is replaced with a date + commit id by .github/workflows/deploy.yml
// on every push, so any change you push makes phones see an update.
const BUILD = '__BUILD__';
const VERSION = 'garage-log-' + BUILD;
const SHELL = [
  './',
  'index.html',
  'app.js',
  'style.css',
  'vendor/htm-preact.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

// A new version downloads in the background and then WAITS. It takes over the
// next time the app is fully closed and reopened (or when the user taps
// "Restart now"), so nothing changes in the middle of a workout.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf('garage-log-') === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve from cache, refresh in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // App files always come from this version's cache, so the page never mixes
  // old and new code. Updates arrive through a new service worker instead.
  const key = req.mode === 'navigate' ? 'index.html' : req;
  e.respondWith(caches.open(VERSION).then((c) => c.match(key, { ignoreSearch: req.mode === 'navigate' }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok && req.mode !== 'navigate') c.put(req, res.clone());
    return res;
  }).catch(() => c.match('index.html')))));
});
