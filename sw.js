// Prima la rete, così gli aggiornamenti si vedono subito; senza rete si usa la copia salvata.
const COPIA='timbratura-0.2';
const FILE=['./','index.html','manifest.webmanifest','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(COPIA).then(c=>c.addAll(FILE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('timbratura-')&&x!==COPIA).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return; // le timbrature non si toccano
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(COPIA).then(x=>x.put(e.request,c)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
