// Simple cache-first service worker for offline use
const CACHE = 'img-editor-v1';
const ASSETS = [
  './',
  './index.html',
];
self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', (e)=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e)=>{
  const req = e.request;
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res=>{
      const resClone=res.clone();
      caches.open(CACHE).then(c=>{ c.put(req, resClone); });
      return res;
    }).catch(()=> caches.match('./index.html')))
  );
});
