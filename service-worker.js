const CACHE_NAME = "little-explorer-v1";
const CORE = ["./","./index.html","./manifest.json","./icons/icon.svg","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install", event => {
  event.waitUntil((async()=>{const c=await caches.open(CACHE_NAME);await c.addAll(CORE);await self.skipWaiting()})());
});
self.addEventListener("activate", event => {
  event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})());
});
self.addEventListener("fetch", event => {
  const req=event.request;
  if(req.method!=="GET" || new URL(req.url).origin!==self.location.origin) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const cached=await cache.match(req);
    if(cached) return cached;
    try { const fresh=await fetch(req); if(fresh.ok) cache.put(req,fresh.clone()); return fresh; }
    catch(e) { if(req.mode==="navigate") return (await cache.match("./index.html")) || Response.error(); throw e; }
  })());
});