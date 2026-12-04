const CACHE_NAME = "little-explorer-v5";
const CORE = [
  "./", "./index.html", "./manifest.json",
  "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png",
  "./apps/archaeology/index.html",
  "./apps/english/index.html",
  "./apps/english/book1/index.html",
  "./apps/english/book2/index.html",
  "./apps/english2/index.html",
  "./apps/qianziwen/index.html"
];
self.addEventListener("install", event => {
  event.waitUntil((async()=>{
    const c=await caches.open(CACHE_NAME);
    await c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const req=event.request;
  if(req.method!=="GET") return;
  const requestUrl=new URL(req.url);
  const isTailwindCdn=requestUrl.origin==="https://cdn.tailwindcss.com";
  if(requestUrl.origin!==self.location.origin && !isTailwindCdn) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const cached=await cache.match(req);
    if(cached) return cached;
    try {
      const fresh=await fetch(req);
      if(fresh.ok || fresh.type==="opaque") await cache.put(req,fresh.clone());
      return fresh;
    } catch(e) {
      if(req.mode==="navigate") return (await cache.match("./index.html")) || Response.error();
      throw e;
    }
  })());
});
