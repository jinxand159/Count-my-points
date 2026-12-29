const V='marcador-1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','barlow-condensed-latin-600-normal.woff2','barlow-condensed-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('marcador-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Primero la red, para recibir cambios; sin conexión, la copia guardada
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
