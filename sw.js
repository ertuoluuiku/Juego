self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.open('poniente-v1').then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}))))});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('poniente-v1').then(c=>c.addAll(['./','index.html']).catch(()=>{})))});
