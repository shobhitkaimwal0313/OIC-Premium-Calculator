// Offline support for the OICL Premium Calculator.
// Change VERSION whenever you upload a new index.html, so phones pick it up.
const VERSION = "v26-2026-12-22-icon";
const CACHE = "oicl-premium-" + VERSION;
const SHELL = ["./", "index.html", "rates.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon.png", "jspdf.umd.min.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("oicl-premium-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Rates and the page itself: newest from the internet, the saved copy when offline.
  const fresh = url.pathname.endsWith("rates.json") || e.request.mode === "navigate" || url.pathname.endsWith("index.html");
  if (fresh) {
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
    return;
  }
  // Icons and other files: the saved copy first.
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
