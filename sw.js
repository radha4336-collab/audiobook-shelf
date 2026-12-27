// Keeps a copy of the page on the device, so it opens without internet.
const C='shelf-1',OWN=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(OWN)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!/^https?:$/.test(u.protocol))return;
 const save=r=>{if(r&&(r.ok||r.type==='opaque')){const k=r.clone();caches.open(C).then(c=>c.put(q.mode==='navigate'?'./':q,k))}return r};
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>r.ok?save(r):caches.match('./').then(m=>m||r)).catch(()=>caches.match('./')));
 else if(u.origin===location.origin||/^fonts\.g(oogleapis|static)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(m=>m||fetch(q).then(save)));
});
