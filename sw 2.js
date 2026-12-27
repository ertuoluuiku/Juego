self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.open('poniente-v2').then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}))))});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('poniente-v2').then(c=>c.addAll(['./','index.html']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('poniente-')&&n!=='poniente-v2').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
