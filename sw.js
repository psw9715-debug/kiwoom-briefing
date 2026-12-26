// 아침 브리핑 — 네트워크 먼저(항상 최신), 안 되면 마지막으로 받은 것
const C='brief-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(!r.ok)return r;const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;})
    .catch(()=>caches.match(e.request)));
});
