// v0.19: refresh offline fallback while preserving saved articles.
const CACHE='sizinti-offline-v18';
const root=new URL(self.registration.scope), fallback=new URL('offline.html',root).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(fallback))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;if(r.mode==='navigate'){e.respondWith((async()=>{try{return await fetch(r)}catch{return await caches.match(r,{cacheName:CACHE})||await caches.match(r,{cacheName:'sizinti-offline-v11'})||await caches.match(fallback,{cacheName:CACHE})||Response.error()}})());}else if(['script','style','image','font'].includes(r.destination)){e.respondWith((async()=>{try{return await fetch(r)}catch{return await caches.match(r,{cacheName:CACHE})||await caches.match(r,{cacheName:'sizinti-offline-v11'})||Response.error()}})());}});
