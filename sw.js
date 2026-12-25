// يفتح البرنامج بدون إنترنت. لا يخزّن أي بيانات: الصفحة والخطوط والشعار فقط
const V='siza-1',F=['./','logo-w.png','logo-b.png','manifest.json','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const put=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c))}return r};
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)))});
