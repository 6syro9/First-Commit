self.addEventListener('install',e=>{e.waitUntil(caches.open('gre-cards-v1').then(c=>c.addAll(['/','/manifest.json','/gre-vocabulary.json'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))})
