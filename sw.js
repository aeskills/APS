/* ==========================================================================
   sw.js : Lightweight PWA Service Worker for APS X Adobe Express Portal
   Network-first for HTML & config.js (so config updates go live immediately),
   stale-while-revalidate for local CSS, JS, and images.
   ========================================================================== */
var CACHE_NAME = 'aps-express-v8';
var PRECACHE = [
  './',
  './index.html',
  './config.js',
  './docs/educator-signup-guide.html',
  './css/theme.css',
  './css/styles.css',
  './js/core.js',
  './js/art.js',
  './js/components.js',
  './js/certificate.js',
  './js/views.js',
  './js/app.js',
  './manifest.webmanifest',
  './assets/img/emblem.svg',
  './assets/img/backdrop-pattern.svg',
  './assets/img/cpd-training-thumb.jpg',
  './assets/icons/favicon.svg',
  './assets/qr/android-qr.svg',
  './assets/qr/ios-qr.svg',
  './assets/banners/hero-fallback.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache or intercept the confidential credentials page or its JSON datasets
  if (/\/(getcredentials|data\/aps-credentials)(\/|$)/i.test(url.pathname)) return;

  var isFresh = req.mode === 'navigate' || /\/(index\.html|config\.js)$/i.test(url.pathname);
  if (isFresh) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
