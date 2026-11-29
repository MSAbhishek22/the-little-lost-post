'use strict';
/*
 * The Little Lost Post — offline worker.
 *
 * The base path is derived from this worker's own location, so the same
 * file works at a domain root or under a project sub-path (e.g. /<repo>/)
 * with no edits. The 404 document is precached through its own real URL
 * (<base>404.html), which the host serves with a 200 — the Cache API
 * rejects non-2xx responses, so the missing-path URL itself must never
 * be passed to cache.add().
 */
var CACHE = 'little-lost-post-v1';
var BASE = new URL('./', self.location.href);
var FALLBACK = new URL('404.html', BASE).href;

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.add(FALLBACK); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) {
          return k === CACHE ? null : caches.delete(k);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.mode === 'navigate') {
    /* Network first: online, the host's real HTTP 404 (status + this page)
       is untouched. Offline, the cached page answers instead of the
       browser's offline error. */
    e.respondWith(
      fetch(req).catch(function () { return caches.match(FALLBACK); })
    );
    return;
  }
  if (req.url === FALLBACK) {
    /* Cache-first for the 404 document itself. */
    e.respondWith(
      caches.match(req).then(function (hit) { return hit || fetch(req); })
    );
  }
});
