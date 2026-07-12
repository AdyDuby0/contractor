/* Service worker — makes the app usable offline once it has loaded once.
 * All core libraries are bundled in vendor/, so the app works offline with no
 * external dependencies. Bump CACHE when you change any app file so phones pick
 * up the new version. */
const CACHE = "sword-scanner-v3";

const APP_SHELL = [
  "./",
  "./index.html",
  "./products.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./vendor/tailwind.css",
  "./vendor/react.production.min.js",
  "./vendor/react-dom.production.min.js",
  "./vendor/babel.min.js",
  "./vendor/tesseract.min.js",
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      // Cache best-effort: don't fail the whole install if one CDN asset is unreachable.
      Promise.allSettled(APP_SHELL.map((u) => c.add(u)))
    )
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // Only manage same-origin requests. Cross-origin calls (e.g. the live
  // exchange-rate API, Tesseract language files) pass straight through so
  // they always hit the network and are never served stale.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  // Cache-first, fall back to network, then update the cache. Keeps the app
  // instant and working offline.
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.status === 200 && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
