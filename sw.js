// Guarda la app para que abra sin conexión. Siempre intenta la red primero.
const C="gastos-v10";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET") return;
  const propio=u.origin===location.origin, fb=u.hostname==="www.gstatic.com";
  if(!propio && !fb) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(C).then(x=>x.put(e.request,c)); } return r; })
    .catch(()=>caches.match(e.request).then(r=>r||caches.match("./"))));
});
