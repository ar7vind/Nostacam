// Keeps the app on the phone so it opens without a network.
const CACHE = "nostacam-v49";
const FILES = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "fonts/DSEG7.woff2",
  "fonts/DSEG14.woff2",
  "fonts/VT323.woff2",
  "fonts/Silkscreen.woff2",
  "fonts/Orbitron.woff2",
  "fonts/PressStart2P.woff2",
  "fonts/ShareTechMono.woff2",
  "fonts/MajorMonoDisplay.woff2",
  "fonts/Lora.woff2",
  "stock.jpg",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-180.png",
  "icon-512-maskable.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("index.html")))
  );
});