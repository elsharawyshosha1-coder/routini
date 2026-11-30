const CACHE_NAME = "routine-shell-v16";
const APP_SHELL = ["./", "./styles.css", "./app.js", "./manifest.json", "./app-icon.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET" || requestUrl.origin !== self.location.origin || requestUrl.pathname.startsWith("/api/")) return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok) void caches.open(CACHE_NAME).then(cache => cache.put("./", response.clone()));
      return response;
    }).catch(() => caches.match("./")));
    return;
  }
  event.respondWith(caches.match(event.request, { ignoreSearch: true }).then(cached => {
    const network = fetch(event.request).then(response => {
      if (response.ok) void caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone()));
      return response;
    }).catch(error => {
      if (cached) return cached;
      throw error;
    });
    return cached || network;
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clients => {
    const app = clients.find(client => new URL(client.url).origin === self.location.origin);
    return app ? app.focus() : self.clients.openWindow("/");
  }));
});
