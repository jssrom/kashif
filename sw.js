// Kashif service worker: works offline after the first visit, and receives
// shared messages WITHOUT sending them over the network.
const CACHE = "kashif-v0.18.0";
const SHARE_CACHE = "kashif-share";
// Named after the OCR library version (Tesseract.js 7): it changes only when the library does
const OCR_CACHE = "kashif-ocr-tesseract-7.0.0";
const FILES = ["./", "index.html", "app.js", "src/engine/text.js", "src/engine/rules.js", "src/engine/links.js", "src/engine/advice.js", "src/engine/phones.js", "src/engine/chat.js", "src/engine/model.js", "src/engine.js", "src/i18n.js", "src/guides-map.js", "src/alerts.js", "src/ocr-prep.js", "src/tokens.css", "fonts/fonts.css", "manifest.webmanifest",
               "icons/icon-192.png", "icons/icon-512.png", "icons/icon-mono.png", "icons/logo.svg", "icons/apple-touch-icon.png",
               "icons/icon-maskable.png", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE && k !== SHARE_CACHE && k !== OCR_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// The app page, from the cache first (no network), then the network
function appPage() {
  return caches.match("./").then((r) => r || caches.match("index.html")).then((r) => r || fetch("./"));
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Android "Share → Kashif": the message arrives as a POST. It is kept on the
  // device in a cache and the page reads it from there. It never reaches a server.
  if (e.request.method === "POST" && url.pathname.endsWith("/share-target")) {
    e.respondWith((async () => {
      const form = await e.request.formData();
      const text = ["title", "text", "url"].map((k) => form.get(k)).filter((v) => typeof v === "string" && v).join("\n").trim();
      const c = await caches.open(SHARE_CACHE);
      // A shared screenshot (from WhatsApp, the gallery...) is kept the same way and read on the device
      const image = form.get("image");
      if (image && typeof image !== "string" && /^image\//.test(image.type) && image.size < 20 * 1024 * 1024)
        await c.put("shared-image", new Response(image, { headers: { "Content-Type": image.type } }));
      else await c.delete("shared-image");      // a picture left from an earlier share must not replace this message
      await c.put("shared", new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } }));
      return Response.redirect("./#shared", 303);
    })());
    return;
  }
  if (e.request.method !== "GET") return;

  // Old links that put the message in the address (?text=): answer from the cache
  // so the message is not sent to the server.
  if (e.request.mode === "navigate" && (url.searchParams.has("text") || url.searchParams.has("title"))) {
    e.respondWith(appPage());
    return;
  }

  // Only complete, successful answers from Kashif's own site are saved for offline use
  const keep = (res) => res && res.ok && res.type === "basic" && res.status !== 206;

  // The OCR engine and language files (~15 MB) never change for a given version of the library:
  // keep them in their own cache, so updating Kashif does not download them again.
  if (url.pathname.includes("/vendor/tesseract/")) {
    e.respondWith(caches.open(OCR_CACHE).then((c) => c.match(e.request).then((hit) => hit ||
      fetch(e.request).then((res) => { if (keep(res)) c.put(e.request, res.clone()); return res; }))));
    return;
  }

  // Network first so updates arrive quickly; cache when offline.
  e.respondWith(
    fetch(e.request).then((res) => {
      if (keep(res)) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) =>
      r || (e.request.mode === "navigate" ? caches.match("./") : Response.error())))
  );
});
