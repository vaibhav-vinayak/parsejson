const CACHE_NAME = "parse-json-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/favicon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/privacy.html",
  "/robots.txt",
  "/sitemap.xml",
  "/terms.html",
];

// Install Event: Cache core assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Fetch Event: Serve from cache, then network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => {
        return (
          response ||
          fetch(event.request).then((fetchRes) => {
            return caches.open(CACHE_NAME).then((cache) => {
              // Optimization: Cache new requests on the fly
              cache.put(event.request.url, fetchRes.clone());
              return fetchRes;
            });
          })
        );
      })
      .catch(() => {
        // Fallback if both fail (offline and not in cache)
        if (event.request.mode === "navigate") {
          return caches.match("/index.html");
        }
      })
  );
});
