const C='hanta-pf-d16bfa55';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // cache first: opens instantly with no internet / weak signal at the site.
  // A fresh copy is fetched in the background when online and used on the next open.
  const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;});
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    if(hit){net.catch(()=>{});return hit;}
    return net.catch(()=>caches.match('index.html'));
  }));
});
