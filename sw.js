const C='quran-adhkar-v9';
const CORE=['./','index.html','mushaf.html','manifest.json','icon-192.png','icon-512.png','share-card.png','share-qr.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),same=u.origin===location.origin;
  if(r.method!=='GET'||!(same||/api\.quran\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host)))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:same});
    const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x});
    if(hit){if(same)e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
