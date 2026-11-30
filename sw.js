const C='sf-v22',A=['./','index.html','logo.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
e.respondWith(fetch(q).then(r=>{if(r.ok&&r.status==200){const c=r.clone();caches.open(C).then(x=>x.put(q,c)).catch(()=>{})}return r})
.catch(()=>caches.match(q).then(r=>r||(q.mode=='navigate'?caches.match('index.html'):null)).then(r=>r||Response.error())))});
