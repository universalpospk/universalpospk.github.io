const REDIRECT_TARGET = "https://pos-23w.pages.dev/";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.mode === "navigate") {
    const incoming = new URL(request.url);
    const target = new URL(REDIRECT_TARGET);
    target.search = incoming.search;
    target.hash = incoming.hash;
    event.respondWith(Response.redirect(target.href, 302));
  }
});
