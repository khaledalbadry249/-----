const C='quran-adhkar-v11';
const CORE=['./','index.html','opening.js','mushaf.html','manifest.json','qa-192.png','qa-512.png','share-card.png','share-qr.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('quran-adhkar-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),same=u.origin===location.origin;
  if(r.method!=='GET'||!(same||/api\.quran\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host)))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:same});
    if(hit)return hit;
    const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x});
    return net;
  }));
});
