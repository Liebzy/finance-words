const CACHE='studyhub-v2';
const OLD=['finance-study-v1'];
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./data/ds.js','./data/jl.js','./data/vocab.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin) return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const fresh=await fetch(req,{cache:'no-cache'});
      if(fresh&&fresh.ok) cache.put(req,fresh.clone());
      return fresh;
    }catch(err){
      const hit=await cache.match(req);
      if(hit) return hit;
      throw err;
    }
  })());
});
