const C='lay-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','logo.png','icon-180.png','manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// rede primeiro (para receber atualizações), cópia local quando não há internet; o banco nunca passa pelo cache
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r.ok||r.type==='opaque'?r:caches.match(e.request).then(c=>c||r)}).catch(()=>caches.match(e.request)))});
