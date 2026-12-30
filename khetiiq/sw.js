const C='khetiiq-v1';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','style.css?v=1','script.js?v=1']))));
self.addEventListener('fetch',e=>{if(e.request.url.includes('open-meteo'))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
