const V = "melalf-__BUILD__";
const ASSETS = ["./", "index.html", "style.css", "app.js", "terminal.js", "codelab.js", "update.js", "data/lessons.js", "data/extra.js", "data/more.js", "icon.svg", "manifest.webmanifest"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(ASSETS))));
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("build.json")) return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
